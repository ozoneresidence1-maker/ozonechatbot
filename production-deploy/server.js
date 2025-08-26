const express = require('express');
const cors = require('cors');
const { google } = require('googleapis');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Environment detection
const isProduction = process.env.NODE_ENV === 'production';
const allowedOrigins = isProduction 
    ? ["https://ozoneresidence.ro", "https://ozone-wlhq.onrender.com", "https://www.ozoneresidence.ro"]
    : ['http://localhost:3000', 'http://localhost:3001', 'http://127.0.0.1:3000', 'http://127.0.0.1:3001'];

// Middleware
app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (like mobile apps or curl requests)
        if (!origin) return callback(null, true);
        
        if (allowedOrigins.indexOf(origin) !== -1) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));
app.use(express.json());
app.use(express.static('.'));

// Google OAuth2 configuration
const oauth2Client = new google.auth.OAuth2(
    '337503473000-m9cck6m8ng17u58qor3rmq0van5sgt0p.apps.googleusercontent.com',
    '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',
    'https://developers.google.com/oauthplayground'
);

// Set refresh token
oauth2Client.setCredentials({
    refresh_token: '1//09Xzvif2PSJwVCgYIARAAGAkSNwF-L9Irn_9ZwKA9XUZL4wIonobVk7mpsgn5YuTfoA_QCV2n9r1udKSX4PaZM5kAJrhjH6aXQSY'
});

// Google Calendar API
const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

// In-memory storage for bookings (temporary)
const bookings = [];

// Routes
app.get('/ping', (req, res) => {
    res.json({ message: 'Server is running!', timestamp: new Date().toISOString() });
});

// Main booking endpoint
app.post('/book-viewing', async (req, res) => {
    try {
        const { name, phone, email, date, time, apartment, source, timestamp } = req.body;
        
        console.log('📅 Received booking request:', { name, phone, email, date, time, apartment });
        
        // Validation
        if (!name || !phone || !date || !time) {
            return res.status(400).json({
                success: false,
                error: 'Toate câmpurile obligatorii trebuie completate'
            });
        }
        
        // Parse date and time
        const [year, month, day] = date.split('-').map(Number);
        const [hour, minute] = time.split(':').map(Number);
        const startDate = new Date(year, month - 1, day, hour, minute);
        const endDate = new Date(startDate.getTime() + 60 * 60 * 1000); // 1 hour duration
        
        // Check if time slot is available
        const isAvailable = await checkTimeSlotAvailability(startDate, endDate);
        if (!isAvailable) {
            return res.status(400).json({
                success: false,
                error: 'Această oră nu este disponibilă. Te rugăm să alegi altă oră.'
            });
        }
        
        // Create calendar event
        const event = {
            summary: `Vizionare Ozone Residence - ${name}`,
            description: `
Vizionare programată pentru ${name}

Detalii:
• Nume: ${name}
• Telefon: ${phone}
• Email: ${email || 'Nu specificat'}
• Tip apartament: ${apartment || 'Nu specificat'}
• Sursă: ${source}

Contact: 0753 801 801
            `,
            start: {
                dateTime: startDate.toISOString(),
                timeZone: 'Europe/Bucharest',
            },
            end: {
                dateTime: endDate.toISOString(),
                timeZone: 'Europe/Bucharest',
            },
            attendees: [
                { email: 'ozoneresidence1@gmail.com' },
                ...(email ? [{ email }] : [])
            ],
            reminders: {
                useDefault: false,
                overrides: [
                    { method: 'email', minutes: 24 * 60 }, // 1 day before
                    { method: 'popup', minutes: 30 }, // 30 minutes before
                ],
            },
            colorId: '1', // Blue color
        };
        
        // Insert event into Google Calendar
        const calendarResponse = await calendar.events.insert({
            calendarId: 'ozoneresidence1@gmail.com',
            resource: event,
            sendUpdates: 'all',
        });
        
        console.log('✅ Event created:', calendarResponse.data.id);
        
        // Store booking in memory for backup
        const booking = {
            id: `BK${Date.now()}`,
            name,
            phone,
            email: email || 'Nu specificat',
            date: startDate.toISOString(),
            time,
            apartment: apartment || 'Nu specificat',
            source: source || 'chatbot',
            timestamp: timestamp || new Date().toISOString(),
            status: 'confirmed',
            calendarEventId: calendarResponse.data.id,
            calendarEventUrl: calendarResponse.data.htmlLink
        };
        
        bookings.push(booking);
        
        console.log('✅ Booking created:', booking.id);
        console.log('📊 Total bookings:', bookings.length);
        
        // Send confirmation email (simulated)
        await sendConfirmationEmail(email, { name, date: startDate.toLocaleDateString('ro-RO'), time, apartment });
        
        // Send confirmation SMS (simulated)
        await sendConfirmationSMS(phone, { name, date: startDate.toLocaleDateString('ro-RO'), time });
        
        res.json({
            success: true,
            message: 'Programarea a fost confirmată cu succes',
            bookingId: booking.id,
            eventUrl: calendarResponse.data.htmlLink,
            calendarEventId: calendarResponse.data.id,
            details: {
                name,
                phone,
                email: email || 'Nu specificat',
                date: startDate.toLocaleDateString('ro-RO'),
                time,
                apartment: apartment || 'Nu specificat'
            }
        });
        
    } catch (error) {
        console.error('❌ Error processing booking:', error);
        res.status(500).json({
            success: false,
            error: 'A apărut o eroare la procesarea programării',
            details: error.message
        });
    }
});

// Execute function endpoint (for production chatbot)
app.post('/execute-function', async (req, res) => {
    try {
        const { functionName, arguments: args } = req.body;
        
        console.log('🔧 Function execution request:', { functionName, args });
        
        if (functionName === 'book_viewing') {
            // Extract booking data from args
            const { name, phone, email, date, time, apartment } = args;
            
            if (!name || !phone || !date || !time) {
                return res.status(400).json({
                    success: false,
                    message: 'Toate câmpurile obligatorii trebuie completate'
                });
            }
            
            // Parse date and time
            const [year, month, day] = date.split('-').map(Number);
            const [hour, minute] = time.split(':').map(Number);
            const startDate = new Date(year, month - 1, day, hour, minute);
            const endDate = new Date(startDate.getTime() + 60 * 60 * 1000); // 1 hour duration
            
            let calendarEventId = null;
            let eventUrl = null;
            let googleCalendarSuccess = false;
            
            // Try Google Calendar first, fallback to local storage
            try {
                console.log('🔄 Attempting Google Calendar integration...');
                
                // Check availability in Google Calendar
                const isAvailable = await checkTimeSlotAvailability(startDate, endDate);
                
                if (!isAvailable) {
                    return res.status(400).json({
                        success: false,
                        message: 'Slot-ul selectat nu mai este disponibil în Google Calendar'
                    });
                }
                
                // Create Google Calendar event
                const event = {
                    summary: `Programare Vizionare - ${name}`,
                    description: `
Programare vizionare apartament Ozone Residence

Detalii client:
• Nume: ${name}
• Telefon: ${phone}
• Email: ${email || 'Nu specificat'}
• Tip apartament: ${apartment || 'Nu specificat'}

Creat automat prin chatbot.
                    `,
                    start: {
                        dateTime: startDate.toISOString(),
                        timeZone: 'Europe/Bucharest',
                    },
                    end: {
                        dateTime: endDate.toISOString(),
                        timeZone: 'Europe/Bucharest',
                    },
                    attendees: email ? [{ email: email }] : [],
                };
                
                const response = await calendar.events.insert({
                    calendarId: 'ozoneresidence1@gmail.com',
                    resource: event,
                });
                
                calendarEventId = response.data.id;
                eventUrl = response.data.htmlLink;
                googleCalendarSuccess = true;
                
                console.log('✅ Google Calendar event created:', calendarEventId);
                
            } catch (googleError) {
                console.log('⚠️ Google Calendar failed, using local storage fallback');
                console.log('🔄 Google Calendar error:', googleError.message);
                
                // Check availability using local storage as fallback
                const isAvailable = await checkTimeSlotAvailabilityLocal(startDate, endDate);
                
                if (!isAvailable) {
                    return res.status(400).json({
                        success: false,
                        message: 'Această oră nu este disponibilă. Te rugăm să alegi altă oră.'
                    });
                }
            }
            
            // Store booking in memory
            const booking = {
                id: `BK${Date.now()}`,
                name,
                phone,
                email: email || 'Nu specificat',
                date: startDate.toISOString(),
                time,
                apartment: apartment || 'Nu specificat',
                source: 'chatbot',
                timestamp: new Date().toISOString(),
                status: 'confirmed',
                calendarEventId: calendarEventId,
                eventUrl: eventUrl,
                googleCalendarSuccess: googleCalendarSuccess
            };
            
            bookings.push(booking);
            
            console.log('✅ Booking created:', booking.id);
            console.log('📊 Total bookings:', bookings.length);
            console.log('📅 Google Calendar:', googleCalendarSuccess ? 'SUCCESS' : 'FALLBACK TO LOCAL');
            
            // Send confirmation email (simulated)
            await sendConfirmationEmail(email, { name, date: startDate.toLocaleDateString('ro-RO'), time, apartment });
            
            // Send confirmation SMS (simulated)
            await sendConfirmationSMS(phone, { name, date: startDate.toLocaleDateString('ro-RO'), time });
            
            const successMessage = googleCalendarSuccess 
                ? 'Programarea a fost confirmată cu succes și adăugată în calendarul nostru! Un agent te va contacta în curând pentru confirmarea finală.'
                : 'Programarea a fost confirmată cu succes! Un agent te va contacta în curând pentru confirmarea finală.';
            
            res.json({
                success: true,
                message: successMessage,
                bookingId: booking.id,
                calendarEventId: calendarEventId,
                eventUrl: eventUrl,
                googleCalendarIntegrated: googleCalendarSuccess
            });
            
        } else {
            res.status(400).json({
                success: false,
                message: 'Funcția nu este suportată'
            });
        }
        
    } catch (error) {
        console.error('❌ Error executing function:', error);
        res.status(500).json({
            success: false,
            message: 'A apărut o eroare la executarea funcției'
        });
    }
});

// Fallback endpoint
app.post('/api/bookings', async (req, res) => {
    // Redirect to main endpoint
    return app.post('/book-viewing', req, res);
});

// Get all bookings (for debugging)
app.get('/bookings', (req, res) => {
    res.json({
        success: true,
        total: bookings.length,
        bookings: bookings
    });
});

// Check time slot availability
async function checkTimeSlotAvailability(startDate, endDate) {
    try {
        const response = await calendar.events.list({
            calendarId: 'ozoneresidence1@gmail.com',
            timeMin: startDate.toISOString(),
            timeMax: endDate.toISOString(),
            singleEvents: true,
            orderBy: 'startTime',
        });
        
        // If no events found, slot is available
        return response.data.items.length === 0;
        
    } catch (error) {
        console.error('Error checking availability:', error);
        // If error, assume slot is available
        return true;
    }
}

// Local time slot availability check (without Google Calendar)
async function checkTimeSlotAvailabilityLocal(startDate, endDate) {
    try {
        // Check if there are any conflicting bookings in local storage
        const conflictingBookings = bookings.filter(booking => {
            const bookingDate = new Date(booking.date);
            const bookingEndDate = new Date(bookingDate.getTime() + 60 * 60 * 1000); // 1 hour duration
            
            // Check if the time slots overlap
            return (
                (startDate >= bookingDate && startDate < bookingEndDate) ||
                (endDate > bookingDate && endDate <= bookingEndDate) ||
                (startDate <= bookingDate && endDate >= bookingEndDate)
            );
        });
        
        return conflictingBookings.length === 0;
    } catch (error) {
        console.error('❌ Error checking local availability:', error);
        return false;
    }
}

// Simulate sending confirmation email
async function sendConfirmationEmail(email, bookingData) {
    if (!email) return;
    
    console.log('📧 Sending confirmation email to:', email);
    console.log('📧 Email content:', {
        to: email,
        subject: 'Programare Vizionare Confirmată - Ozone Residence',
        body: `
Bună ${bookingData.name}!

Programarea ta pentru vizionare a fost confirmată cu succes.

Detalii programare:
• Data: ${bookingData.date}
• Ora: ${bookingData.time}
• Tip apartament: ${bookingData.apartment || 'Nu specificat'}

Un agent Ozone Residence te va contacta în cel mai scurt timp pentru confirmarea finală.

Pentru întrebări, ne poți contacta la:
• Telefon: 0753 801 801
• Email: office@ozoneresidence.ro

Mulțumim pentru interesul acordat proiectului nostru!

Echipa Ozone Residence
        `
    });
    
    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('✅ Email sent successfully');
}

// Simulate sending confirmation SMS
async function sendConfirmationSMS(phone, bookingData) {
    console.log('📱 Sending confirmation SMS to:', phone);
    console.log('📱 SMS content:', {
        to: phone,
        message: `Programarea ta pentru ${bookingData.date} ora ${bookingData.time} a fost confirmată. Un agent te va contacta în curând. Ozone Residence`
    });
    
    // Simulate SMS sending delay
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log('✅ SMS sent successfully');
}

// Get available time slots for a specific date
app.get('/available-slots/:date', async (req, res) => {
    try {
        const { date } = req.params;
        const [year, month, day] = date.split('-').map(Number);
        
        // Define business hours (9:00 - 18:00)
        const businessHours = [
            { start: 9, end: 10 },
            { start: 10, end: 11 },
            { start: 11, end: 12 },
            { start: 12, end: 13 },
            { start: 14, end: 15 },
            { start: 15, end: 16 },
            { start: 16, end: 17 },
            { start: 17, end: 18 }
        ];
        
        const availableSlots = [];
        
        for (const hour of businessHours) {
            const startDate = new Date(year, month - 1, day, hour.start, 0);
            const endDate = new Date(year, month - 1, day, hour.end, 0);
            
            const isAvailable = await checkTimeSlotAvailabilityLocal(startDate, endDate);
            
            if (isAvailable) {
                availableSlots.push({
                    time: `${hour.start.toString().padStart(2, '0')}:00`,
                    available: true
                });
            }
        }
        
        res.json({
            success: true,
            date,
            availableSlots
        });
        
    } catch (error) {
        console.error('Error getting available slots:', error);
        res.status(500).json({
            success: false,
            error: 'Eroare la obținerea slot-urilor disponibile'
        });
    }
});

// Start server
app.listen(PORT, () => {
    const serverUrl = process.env.NODE_ENV === 'production' 
        ? `https://ozone-wlhq.onrender.com`
        : `http://localhost:${PORT}`;
    
    console.log(`🚀 Server running on ${serverUrl}`);
    console.log(`📅 Google Calendar integration: ozoneresidence1@gmail.com (ACTIVE)`);
    console.log(`🔗 Test endpoint: ${serverUrl}/ping`);
    console.log(`📋 Booking endpoint: ${serverUrl}/book-viewing`);
    console.log(`📊 Available slots endpoint: ${serverUrl}/available-slots/:date`);
    console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`🔌 Port: ${PORT}`);
});
