// Improved Chatbot Widget with Ozone Residence Design
class ImprovedChatWidget {
    constructor() {
        console.log('🔧 Improved Chatbot: Constructor called');
        this.serverUrl = 'http://localhost:3001';
        this.isOpen = false;
        this.init();
    }

    init() {
        console.log('🔧 Improved Chatbot: Initializing...');
        this.createWidget();
        console.log('✅ Improved Chatbot: Initialized');
    }

    createWidget() {
        console.log('🔧 Improved Chatbot: Creating widget...');
        
        // Create HTML with Ozone Residence design
        const html = `
            <div id="improved-chat-button" style="
                position: fixed !important;
                bottom: 80px !important;
                right: 40px !important;
                width: 80px !important;
                height: 80px !important;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
                color: white !important;
                border-radius: 50% !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                cursor: pointer !important;
                z-index: 999999 !important;
                font-size: 32px !important;
                border: 4px solid white !important;
                box-shadow: 0 6px 20px rgba(0,0,0,0.4) !important;
                transition: all 0.3s ease !important;
            ">
                <i class="fas fa-comments" style="font-size: 28px;"></i>
            </div>
            
            <div id="improved-chat-window" style="
                position: fixed !important;
                bottom: 180px !important;
                right: 40px !important;
                width: 350px !important;
                height: 500px !important;
                background: white !important;
                border: none !important;
                border-radius: 15px !important;
                display: none !important;
                z-index: 999999 !important;
                box-shadow: 0 8px 32px rgba(0,0,0,0.2) !important;
                font-family: 'Poppins', sans-serif !important;
            ">
                <div style="
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
                    color: white !important;
                    padding: 20px !important;
                    border-radius: 15px 15px 0 0 !important;
                    font-weight: 600 !important;
                    font-size: 16px !important;
                    display: flex !important;
                    align-items: center !important;
                    justify-content: space-between !important;
                ">
                    <div>
                        <i class="fas fa-comments" style="margin-right: 8px;"></i>
                        Ozone Residence
                    </div>
                    <button id="improved-chat-close" style="
                        background: none !important;
                        border: none !important;
                        color: white !important;
                        font-size: 18px !important;
                        cursor: pointer !important;
                        padding: 0 !important;
                    ">×</button>
                </div>
                
                <div id="improved-chat-messages" style="
                    height: 350px !important;
                    overflow-y: auto !important;
                    padding: 20px !important;
                    background: #f8f9fa !important;
                "></div>
                
                <div style="
                    padding: 20px !important;
                    border-top: 1px solid #e9ecef !important;
                    background: white !important;
                    border-radius: 0 0 15px 15px !important;
                ">
                    <div style="display: flex !important; gap: 10px !important;">
                        <input type="text" id="improved-chat-input" placeholder="Scrie un mesaj..." style="
                            flex: 1 !important;
                            padding: 12px 15px !important;
                            border: 1px solid #e9ecef !important;
                            border-radius: 25px !important;
                            outline: none !important;
                            font-size: 14px !important;
                        ">
                        <button id="improved-chat-send" style="
                            padding: 12px 20px !important;
                            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
                            color: white !important;
                            border: none !important;
                            border-radius: 25px !important;
                            cursor: pointer !important;
                            font-weight: 600 !important;
                            font-size: 14px !important;
                        ">Trimite</button>
                    </div>
                </div>
            </div>
        `;
        
        // Add to body
        document.body.insertAdjacentHTML('beforeend', html);
        console.log('✅ Improved Chatbot: Widget HTML added');
        
        // Add event listeners
        this.bindEvents();
        
        // Add welcome message
        this.addWelcomeMessage();
    }

    bindEvents() {
        const button = document.getElementById('improved-chat-button');
        const window = document.getElementById('improved-chat-window');
        const input = document.getElementById('improved-chat-input');
        const sendButton = document.getElementById('improved-chat-send');
        const closeButton = document.getElementById('improved-chat-close');
        
        if (button) {
            button.addEventListener('click', () => {
                console.log('🔧 Improved Chatbot: Button clicked');
                this.toggleChat();
            });
            
            // Hover effects
            button.addEventListener('mouseenter', () => {
                button.style.transform = 'scale(1.1)';
            });
            
            button.addEventListener('mouseleave', () => {
                button.style.transform = 'scale(1)';
            });
        }
        
        if (closeButton) {
            closeButton.addEventListener('click', () => {
                this.toggleChat();
            });
        }
        
        if (sendButton) {
            sendButton.addEventListener('click', () => {
                this.sendMessage();
            });
        }
        
        if (input) {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendMessage();
                }
            });
        }
        
        console.log('✅ Improved Chatbot: Events bound');
    }

    addWelcomeMessage() {
        const messages = document.getElementById('improved-chat-messages');
        if (messages) {
            const welcomeMessage = `
                <div style="
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
                    color: white !important;
                    padding: 15px !important;
                    border-radius: 15px !important;
                    margin-bottom: 15px !important;
                    font-size: 14px !important;
                    line-height: 1.4 !important;
                ">
                    <div style="font-weight: 600; margin-bottom: 8px;">
                        <i class="fas fa-hand-wave" style="margin-right: 5px;"></i>
                        Bună! Sunt asistentul virtual Ozone Residence
                    </div>
                    <div style="margin-bottom: 10px;">
                        Cu ce vă pot ajuta astăzi?
                    </div>
                    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                        <button onclick="window.improvedChatWidget.sendQuickMessage('Vreau o vizionare')" style="
                            background: rgba(255,255,255,0.2) !important;
                            border: 1px solid rgba(255,255,255,0.3) !important;
                            color: white !important;
                            padding: 6px 12px !important;
                            border-radius: 15px !important;
                            font-size: 12px !important;
                            cursor: pointer !important;
                        ">🏠 Vizionare</button>
                        <button onclick="window.improvedChatWidget.showInfoMenu()" style="
                            background: rgba(255,255,255,0.2) !important;
                            border: 1px solid rgba(255,255,255,0.3) !important;
                            color: white !important;
                            padding: 6px 12px !important;
                            border-radius: 15px !important;
                            font-size: 12px !important;
                            cursor: pointer !important;
                        ">ℹ️ Informații</button>
                    </div>
                </div>
            `;
            messages.innerHTML = welcomeMessage;
        }
    }

    sendQuickMessage(message) {
        if (message === 'Vreau o vizionare') {
            this.showBookingForm();
        } else if (message === 'Informații' || message === 'Informații despre ansamblu') {
            this.showInfoMenu();
        } else {
            const input = document.getElementById('improved-chat-input');
            if (input) {
                input.value = message;
                this.sendMessage();
            }
        }
    }

    showBookingForm() {
        const messages = document.getElementById('improved-chat-messages');
        
        // Add form message
        messages.innerHTML += `
            <div style="margin: 15px 0;">
                <span style="
                    background: white !important;
                    color: #333 !important;
                    padding: 12px 16px !important;
                    border-radius: 18px !important;
                    display: inline-block !important;
                    max-width: 80% !important;
                    font-size: 14px !important;
                    border: 1px solid #e9ecef !important;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1) !important;
                ">
                    <div style="margin-bottom: 15px; font-weight: bold; color: #667eea;">📋 Formular Programare Vizionare</div>
                    
                    <form id="booking-form" style="display: flex; flex-direction: column; gap: 10px;">
                        <div>
                            <label style="display: block; margin-bottom: 5px; font-size: 12px; color: #666;">Numele complet *</label>
                            <input type="text" id="booking-name" required style="
                                width: 100% !important;
                                padding: 8px 12px !important;
                                border: 1px solid #ddd !important;
                                border-radius: 8px !important;
                                font-size: 14px !important;
                                box-sizing: border-box !important;
                            " placeholder="Ex: Maria Popescu">
                        </div>
                        
                        <div>
                            <label style="display: block; margin-bottom: 5px; font-size: 12px; color: #666;">Numărul de telefon *</label>
                            <input type="tel" id="booking-phone" required style="
                                width: 100% !important;
                                padding: 8px 12px !important;
                                border: 1px solid #ddd !important;
                                border-radius: 8px !important;
                                font-size: 14px !important;
                                box-sizing: border-box !important;
                            " placeholder="Ex: 0722123456">
                        </div>
                        
                        <div>
                            <label style="display: block; margin-bottom: 5px; font-size: 12px; color: #666;">Adresa de email</label>
                            <input type="email" id="booking-email" style="
                                width: 100% !important;
                                padding: 8px 12px !important;
                                border: 1px solid #ddd !important;
                                border-radius: 8px !important;
                                font-size: 14px !important;
                                box-sizing: border-box !important;
                            " placeholder="Ex: maria.popescu@email.com">
                        </div>
                        
                        <div>
                            <label style="display: block; margin-bottom: 5px; font-size: 12px; color: #666;">Data vizionare *</label>
                            <select id="booking-date" required style="
                                width: 100% !important;
                                padding: 8px 12px !important;
                                border: 1px solid #ddd !important;
                                border-radius: 8px !important;
                                font-size: 14px !important;
                                box-sizing: border-box !important;
                            ">
                                <option value="">Selectează data</option>
                            </select>
                        </div>
                        
                        <div>
                            <label style="display: block; margin-bottom: 5px; font-size: 12px; color: #666;">Ora vizionare *</label>
                            <select id="booking-time" required style="
                                width: 100% !important;
                                padding: 8px 12px !important;
                                border: 1px solid #ddd !important;
                                border-radius: 8px !important;
                                font-size: 14px !important;
                                box-sizing: border-box !important;
                            ">
                                <option value="">Selectează ora</option>
                                <option value="09:00">09:00</option>
                                <option value="10:00">10:00</option>
                                <option value="11:00">11:00</option>
                                <option value="12:00">12:00</option>
                                <option value="14:00">14:00</option>
                                <option value="15:00">15:00</option>
                                <option value="16:00">16:00</option>
                                <option value="17:00">17:00</option>
                            </select>
                        </div>
                        
                        <div>
                            <label style="display: block; margin-bottom: 5px; font-size: 12px; color: #666;">Tip apartament</label>
                            <select id="booking-apartment" style="
                                width: 100% !important;
                                padding: 8px 12px !important;
                                border: 1px solid #ddd !important;
                                border-radius: 8px !important;
                                font-size: 14px !important;
                                box-sizing: border-box !important;
                            ">
                                <option value="">Selectează tipul</option>
                                <option value="2 camere">2 camere</option>
                                <option value="3 camere">3 camere</option>
                            </select>
                        </div>
                        
                        <div style="display: flex; gap: 10px; margin-top: 10px;">
                            <button type="submit" style="
                                flex: 1 !important;
                                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
                                color: white !important;
                                border: none !important;
                                padding: 10px 16px !important;
                                border-radius: 8px !important;
                                font-size: 14px !important;
                                cursor: pointer !important;
                                font-weight: bold !important;
                            ">📅 Programează Vizionarea</button>
                            
                            <button type="button" onclick="window.improvedChatWidget.cancelBooking()" style="
                                flex: 1 !important;
                                background: #f8f9fa !important;
                                color: #666 !important;
                                border: 1px solid #ddd !important;
                                padding: 10px 16px !important;
                                border-radius: 8px !important;
                                font-size: 14px !important;
                                cursor: pointer !important;
                            ">❌ Anulează</button>
                        </div>
                    </form>
                </span>
            </div>
        `;
        
        messages.scrollTop = messages.scrollHeight;
        
        // Generate next 10 working days
        this.generateWorkingDays();
        
        // Set minimum date to tomorrow
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const tomorrowStr = tomorrow.toISOString().split('T')[0];
        document.getElementById('booking-date').min = tomorrowStr;
        
        // Handle form submission
        document.getElementById('booking-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.submitBookingForm();
        });
    }

    cancelBooking() {
        const messages = document.getElementById('improved-chat-messages');
        const formMessage = messages.querySelector('span:last-child');
        if (formMessage && formMessage.innerHTML.includes('Formular Programare')) {
            formMessage.parentElement.remove();
        }
    }

    submitBookingForm() {
        const name = document.getElementById('booking-name').value;
        const phone = document.getElementById('booking-phone').value;
        const email = document.getElementById('booking-email').value;
        const date = document.getElementById('booking-date').value;
        const time = document.getElementById('booking-time').value;
        const apartment = document.getElementById('booking-apartment').value;
        
        if (!name || !phone || !date || !time) {
            alert('Vă rugăm să completați toate câmpurile obligatorii!');
            return;
        }
        
        // Format date for display
        const dateObj = new Date(date);
        const formattedDate = dateObj.toLocaleDateString('ro-RO', { 
            day: 'numeric', 
            month: 'long', 
            year: 'numeric' 
        });
        
        // Create booking data
        const bookingData = {
            name: name,
            phone: phone,
            email: email || 'Nu specificat',
            date: date, // Use the original date value (YYYY-MM-DD)
            time: time,
            apartment: apartment || 'Nu specificat'
        };
        
        // Remove form
        this.cancelBooking();
        
        // Show confirmation message
        const messages = document.getElementById('improved-chat-messages');
        messages.innerHTML += `
            <div style="margin: 15px 0; text-align: right;">
                <span style="
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
                    color: white !important;
                    padding: 12px 16px !important;
                    border-radius: 18px !important;
                    display: inline-block !important;
                    max-width: 80% !important;
                    font-size: 14px !important;
                ">📋 Programare vizionare:
                
Nume: ${name}
Telefon: ${phone}
Email: ${email || 'Nu specificat'}
Data: ${formattedDate} ora ${time}
Apartament: ${apartment || 'Nu specificat'}</span>
            </div>
        `;
        
        // Execute booking
        this.executeBookViewing(bookingData);
    }

    toggleChat() {
        const window = document.getElementById('improved-chat-window');
        const button = document.getElementById('improved-chat-button');
        
        if (window && button) {
            if (this.isOpen) {
                window.style.display = 'none';
                button.style.display = 'flex';
                this.isOpen = false;
            } else {
                window.style.display = 'block';
                button.style.display = 'none';
                this.isOpen = true;
                document.getElementById('improved-chat-input').focus();
            }
        }
    }

    sendMessage() {
        const input = document.getElementById('improved-chat-input');
        const messages = document.getElementById('improved-chat-messages');
        const message = input.value.trim();
        
        if (!message) return;
        
        // Add user message
        messages.innerHTML += `
            <div style="margin: 15px 0; text-align: right;">
                <span style="
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
                    color: white !important;
                    padding: 12px 16px !important;
                    border-radius: 18px !important;
                    display: inline-block !important;
                    max-width: 80% !important;
                    font-size: 14px !important;
                ">${message}</span>
            </div>
        `;
        
        // Clear input
        input.value = '';
        
        // 1) Dacă este cerere de vizionare, deschide formularul
        if (this.isViewingRequest(message)) {
            this.showBookingForm();
            return;
        }
        
        // 2) Întrebări de informare – răspuns local (fără API)
        if (this.handleInfoQuery(message)) {
            return;
        }
        
        // 3) Întrebări despre disponibilitate – răspuns local
        if (this.isAvailabilityQuestion(message)) {
            this.showAvailabilityInfo();
            return;
        }
        
        // 4) Fallback: afișează meniul de informații
        this.showInfoMenu('Nu am înțeles întrebarea. Alege una dintre opțiunile de mai jos:');
    }

    // Verifică dacă mesajul este despre programarea unei vizionări
    isViewingRequest(message) {
        const viewingKeywords = [
            'vizionare', 'programare', 'vizită', 'programati', 'programează', 'programeaza',
            'vreau să văd', 'vreau sa vad', 'doresc să văd', 'doresc sa vad',
            'văd apartamentul', 'vad apartamentul', 'vreau o vizionare', 'doresc o vizionare'
        ];
        const lower = message.toLowerCase();
        return viewingKeywords.some(k => lower.includes(k));
    }

    // Afișează un mini-meniu cu categorii de informații
    showInfoMenu(leadText) {
        const messages = document.getElementById('improved-chat-messages');
        const intro = leadText ? `<div style=\"margin-bottom:10px;\">${leadText}</div>` : '';
        messages.innerHTML += `
            <div style="margin: 15px 0;">
                <span style="
                    background: white !important;
                    color: #333 !important;
                    padding: 12px 16px !important;
                    border-radius: 18px !important;
                    display: inline-block !important;
                    max-width: 100% !important;
                    font-size: 14px !important;
                    border: 1px solid #e9ecef !important;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1) !important;
                ">
                    ${intro}
                    <div style="display:flex; gap:8px; flex-wrap:wrap;">
                        <button onclick="window.improvedChatWidget.answerTopic('descriere')" class="mini-btn">Descriere</button>
                        <button onclick="window.improvedChatWidget.answerTopic('locatie')" class="mini-btn">Locație</button>
                        <button onclick="window.improvedChatWidget.answerTopic('detalii')" class="mini-btn">Detalii proiect</button>
                        <button onclick="window.improvedChatWidget.answerTopic('tipuri')" class="mini-btn">Tipuri apartamente</button>
                        <button onclick="window.improvedChatWidget.answerTopic('studio')" class="mini-btn">Studio</button>
                        <button onclick="window.improvedChatWidget.answerTopic('2-camere')" class="mini-btn">2 camere</button>
                        <button onclick="window.improvedChatWidget.answerTopic('3-camere')" class="mini-btn">3 camere</button>
                        <button onclick="window.improvedChatWidget.answerTopic('4-camere')" class="mini-btn">4 camere</button>
                        <button onclick="window.improvedChatWidget.answerTopic('facilitati')" class="mini-btn">Facilități</button>
                        <button onclick="window.improvedChatWidget.answerTopic('disponibilitate')" class="mini-btn">Disponibilitate</button>
                        <button onclick="window.improvedChatWidget.answerTopic('program')" class="mini-btn">Program vizionări</button>
                        <button onclick="window.improvedChatWidget.answerTopic('contact')" class="mini-btn">Contact</button>
                    </div>
                </span>
            </div>
        `;
        
        // Stil pentru butoane mici
        const style = document.createElement('style');
        style.textContent = `.mini-btn{background:#f1f3f5;border:1px solid #e9ecef;padding:6px 10px;border-radius:12px;font-size:12px;cursor:pointer} .mini-btn:hover{background:#e9ecef}`;
        document.head.appendChild(style);
        
        messages.scrollTop = messages.scrollHeight;
    }

    // Răspunde pentru un topic selectat
    answerTopic(topic) {
        const content = this.getTopicContent(topic);
        this.addBotMessage(content);
    }

    // Procesează întrebările de informare pe bază de cuvinte cheie
    handleInfoQuery(message) {
        const m = message.toLowerCase();
        const map = [
            {keys:['descriere','ansamblu','proiect','ozone residence'], topic:'descriere'},
            {keys:['locatie','adres','unde','cartier','harta'], topic:'locatie'},
            {keys:['detalii proiect','regim','blocuri','apartamente','parcare','lift','videointerfon'], topic:'detalii'},
            {keys:['tipuri','apartamente','studio','2 camere','3 camere','4 camere'], topic:'tipuri'},
            {keys:['studio'], topic:'studio'},
            {keys:['2 camere','doua camere'], topic:'2-camere'},
            {keys:['3 camere','trei camere'], topic:'3-camere'},
            {keys:['4 camere','patru camere'], topic:'4-camere'},
            {keys:['facilitati','avantaje','beneficii'], topic:'facilitati'},
            {keys:['disponibil','disponibilitate','mai sunt','ce mai aveti'], topic:'disponibilitate'},
            {keys:['program vizion','orar','cand pot','durata vizion'], topic:'program'},
            {keys:['contact','telefon','email'], topic:'contact'}
        ];
        const hit = map.find(entry => entry.keys.some(k => m.includes(k)));
        if (hit) {
            this.addBotMessage(this.getTopicContent(hit.topic));
            return true;
        }
        return false;
    }

    // Conținut static pentru fiecare topic (bazat pe brieful furnizat)
    getTopicContent(topic) {
        switch (topic) {
            case 'descriere':
                return `🏡 <b>Ozone Residence – Descriere</b><br><br>
Ozone Residence este un complex rezidențial modern din Brașov, pe Str. Ioan Popasu nr. 42 (cartier Tractoru), la câteva minute de Coresi Shopping Resort. Apartamente noi, finisaje personalizate, facilități premium și o comunitate prietenoasă.`;
            case 'locatie':
                return `📍 <b>Locație</b><br>
Adresă: Str. Ioan Popasu nr. 42, Brașov (Tractoru)<br>Puncte de interes: Coresi Shopping Resort, centrul Brașovului<br>Acces rapid către zonele cheie ale orașului.`;
            case 'detalii':
                return `🏗️ <b>Detalii proiect</b><br>
Regim: P+4 • Blocuri: 3 • Apartamente: 145<br>
Parcări: 161 (supraterane + subterane) • Lift în fiecare bloc<br>
Iluminat cu senzori • Videointerfon • Spații verzi și locuri de joacă<br>
Pistă biciclete/alergare • 2 spații comerciale (203 mp și 180 mp)<br>
Finisaje personalizabile.`;
            case 'tipuri':
                return `🏢 <b>Tipuri de apartamente</b><br>
• Studio (~49 mp)<br>• 2 camere (de la 65 mp)<br>• 3 camere (79 mp utili totali)<br>• 4 camere (3 dormitoare, 2 băi, bucătărie separată).`;
            case 'studio':
                return `🟪 <b>Studio (~49 mp)</b><br>
Hol 3.78 mp • Baie 5.29 mp • Dormitor 12.89 mp • Living + Bucătărie 27 mp<br>
Beneficii: bucătărie open-space, finisaje moderne, balcon generos, lift & parcare.`;
            case '2-camere':
                return `🟦 <b>Apartament 2 camere (de la 65 mp)</b><br>
Dormitor separat • Bucătărie open-space sau închisă • Balcon spațios • Lift & interfon video.`;
            case '3-camere':
                return `🟩 <b>Apartament 3 camere (79 mp utili)</b><br>
Hol 12.52 • Baie 1: 5.04 • Baie 2: 3.05 • Dormitor 1: 12.03 • Dormitor 2: 12.02 • Living 21.64 • Bucătărie 12.70 • Balcon cu acces direct.`;
            case '4-camere':
                return `🟥 <b>Apartament 4 camere</b><br>
3 dormitoare + living • 2 băi • Bucătărie închisă sau open-space • Balcon spațios și lumină naturală.`;
            case 'facilitati':
                return `✨ <b>Facilități & Avantaje</b><br>
Lifturi • Videointerfon • Iluminat cu senzori • Parcare supraterană/subterană<br>
Amplasare avantajoasă lângă centre comerciale • Spații comerciale în incintă<br>
Locuri de joacă • Pistă biciclete/alergare • Finisaje personalizate • Calitate în construcție.`;
            case 'disponibilitate':
                return `📊 <b>Disponibilitate (august 2025)</b><br>
Toate apartamentele din primele faze – vândute.<br>Disponibile acum: 1 x Apartament 3 camere (79 mp) și 2 x Studio (48.96 mp).`;
            case 'program':
                return `🗓️ <b>Program vizionări</b><br>
Luni–Vineri: 10:00–16:00 • Durata: 30 min • Doar cu programare. <br><br>
Vrei să te programez? Apasă butonul „Vizionare”.`;
            case 'contact':
                return `☎️ <b>Contact</b><br>
Telefon: 0753 801 801<br>Email: office@ozoneresidence.ro / natalia@ozoneresidence.ro<br>Adresă: Str. Ioan Popasu nr. 42, Brașov • Website: ozoneresidence.ro`;
            default:
                return 'Alege una dintre opțiunile din meniu pentru mai multe detalii.';
        }
    }

    addBotMessage(messageHtml) {
        const messages = document.getElementById('improved-chat-messages');
        messages.innerHTML += `
            <div style="margin: 15px 0;">
                <span style="
                    background: white !important;
                    color: #333 !important;
                    padding: 12px 16px !important;
                    border-radius: 18px !important;
                    display: inline-block !important;
                    max-width: 80% !important;
                    font-size: 14px !important;
                    border: 1px solid #e9ecef !important;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1) !important;
                ">${messageHtml}</span>
            </div>
        `;
        messages.scrollTop = messages.scrollHeight;
    }

    showTypingIndicator() {
        const messages = document.getElementById('improved-chat-messages');
        if (messages) {
            messages.innerHTML += `
                <div style="margin: 15px 0;">
                    <span style="
                        background: white !important;
                        color: #666 !important;
                        padding: 12px 16px !important;
                        border-radius: 18px !important;
                        display: inline-block !important;
                        font-size: 14px !important;
                        border: 1px solid #e9ecef !important;
                    ">
                        <i class="fas fa-ellipsis-h"></i> Scrie...
                    </span>
                </div>
            `;
            messages.scrollTop = messages.scrollHeight;
        }
    }

    hideTypingIndicator() {
        const messages = document.getElementById('improved-chat-messages');
        if (messages) {
            // Find and remove all typing indicators
            const typingIndicators = messages.querySelectorAll('span');
            typingIndicators.forEach(indicator => {
                if (indicator.innerHTML.includes('Scrie...')) {
                    indicator.parentElement.remove();
                }
            });
        }
    }

    executeBookViewing(args) {
        const messages = document.getElementById('improved-chat-messages');
        
        // Show processing message
        messages.innerHTML += `
            <div style="margin: 15px 0;">
                <span style="
                    background: #e3f2fd !important;
                    color: #1976d2 !important;
                    padding: 12px 16px !important;
                    border-radius: 18px !important;
                    display: inline-block !important;
                    max-width: 80% !important;
                    font-size: 14px !important;
                    border: 1px solid #bbdefb !important;
                ">🔄 Programez vizionarea...</span>
            </div>
        `;
        messages.scrollTop = messages.scrollHeight;

        // Call the function execution endpoint
        fetch(`${this.serverUrl}/execute-function`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ 
                functionName: 'book_viewing',
                arguments: args
            })
        })
        .then(response => response.json())
        .then(data => {
            // Remove processing message
            const processingMessage = messages.querySelector('span:last-child');
            if (processingMessage && processingMessage.innerHTML.includes('Programez vizionarea...')) {
                processingMessage.parentElement.remove();
            }

            // Show success message
            messages.innerHTML += `
                <div style="margin: 15px 0;">
                    <span style="
                        background: #e8f5e8 !important;
                        color: #2e7d32 !important;
                        padding: 12px 16px !important;
                        border-radius: 18px !important;
                        display: inline-block !important;
                        max-width: 80% !important;
                        font-size: 14px !important;
                        border: 1px solid #c8e6c9 !important;
                    ">✅ ${data.message}
                    
                    ${data.eventLink ? `<br><br><a href="${data.eventLink}" target="_blank" style="color: #1976d2; text-decoration: underline;">📅 Vezi evenimentul în Google Calendar</a>` : ''}</span>
                </div>
            `;
            messages.scrollTop = messages.scrollHeight;
        })
        .catch(error => {
            // Production error handling
            
            // Remove processing message
            const processingMessage = messages.querySelector('span:last-child');
            if (processingMessage && processingMessage.innerHTML.includes('Programez vizionarea...')) {
                processingMessage.parentElement.remove();
            }

            // Show error message with more details
            let errorMessage = 'Ne pare rău, am întâmpinat o problemă la programarea vizionării.';
            
            if (error.message && error.message.includes('Failed to fetch')) {
                errorMessage = 'Problema de conexiune cu serverul. Vă rugăm să încercați din nou.';
            } else if (error.message && error.message.includes('Google Calendar')) {
                errorMessage = 'Problema cu Google Calendar. Vă rugăm să contactați administratorul.';
            }

            messages.innerHTML += `
                <div style="margin: 15px 0;">
                    <span style="
                        background: #ffebee !important;
                        color: #c62828 !important;
                        padding: 12px 16px !important;
                        border-radius: 18px !important;
                        display: inline-block !important;
                        max-width: 80% !important;
                        font-size: 14px !important;
                        border: 1px solid #ffcdd2 !important;
                    ">❌ ${errorMessage}</span>
                </div>
            `;
            messages.scrollTop = messages.scrollHeight;
        });
    }

    cleanMessage(message) {
        // Remove source references like 【4:0†source】【4:1†source】
        return message.replace(/【\d+:\d+†source】/g, '');
    }

    isAvailabilityQuestion(message) {
        const availabilityKeywords = [
            'disponibil', 'disponibilitate', 'apartamente disponibile', 
            'ce apartamente', 'ce mai este', 'ce am', 'ce exista',
            'ce pot', 'ce am la', 'ce am in', 'ce am pe'
        ];
        
        const lowerMessage = message.toLowerCase();
        return availabilityKeywords.some(keyword => lowerMessage.includes(keyword));
    }

    showAvailabilityInfo() {
        const messages = document.getElementById('improved-chat-messages');
        
        const availabilityMessage = `
🏠 **Disponibilitate Apartamente Ozone Residence**

📋 **Apartamente Disponibile:**

**1. Apartament cu 3 camere**
   • Suprafață: ~85-95 m²
   • Etaj: 2-4
   • Finisaje: De lux
   • Preț: La cerere

**2. Studio (2 unități)**
   • Suprafață: ~35-40 m²
   • Etaj: 1-3
   • Finisaje: Standard
   • Preț: La cerere

📞 **Pentru detalii și vizionare:**
   • Contactează-ne la: 0770 279 935
   • Sau folosește formularul de vizionare

💡 **Recomandare:** Programează o vizionare pentru a vedea personal apartamentele!
        `;
        
        messages.innerHTML += `
            <div style="margin: 15px 0;">
                <span style="
                    background: white !important;
                    color: #333 !important;
                    padding: 12px 16px !important;
                    border-radius: 18px !important;
                    display: inline-block !important;
                    max-width: 80% !important;
                    font-size: 14px !important;
                    border: 1px solid #e9ecef !important;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1) !important;
                ">${availabilityMessage}</span>
        </div>
        `;
        messages.scrollTop = messages.scrollHeight;
    }

    generateWorkingDays() {
        const dateInput = document.getElementById('booking-date');
        if (!dateInput) return;
        
        // Clear existing options
        dateInput.innerHTML = '';
        
        // Get tomorrow as starting date
        const startDate = new Date();
        startDate.setDate(startDate.getDate() + 1);
        
        let workingDaysCount = 0;
        let currentDate = new Date(startDate);
        
        // Generate next 10 working days (excluding weekends)
        while (workingDaysCount < 10) {
            const dayOfWeek = currentDate.getDay();
            
            // Skip weekends (0 = Sunday, 6 = Saturday)
            if (dayOfWeek !== 0 && dayOfWeek !== 6) {
                const dateStr = currentDate.toISOString().split('T')[0];
                const formattedDate = currentDate.toLocaleDateString('ro-RO', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                });
                
                const option = document.createElement('option');
                option.value = dateStr;
                option.textContent = formattedDate;
                dateInput.appendChild(option);
                
                workingDaysCount++;
            }
            
            currentDate.setDate(currentDate.getDate() + 1);
        }
    }

    handleListSlots(args) {
        const messages = document.getElementById('improved-chat-messages');
        
        // Show processing message
        messages.innerHTML += `
            <div style="margin: 15px 0;">
                <span style="
                    background: #e3f2fd !important;
                    color: #1976d2 !important;
                    padding: 12px 16px !important;
                    border-radius: 18px !important;
                    display: inline-block !important;
                    max-width: 80% !important;
                    font-size: 14px !important;
                    border: 1px solid #bbdefb !important;
                ">🔄 Verific disponibilitatea...</span>
            </div>
        `;
        messages.scrollTop = messages.scrollHeight;

        // Simulate available slots (in a real app, this would call a calendar API)
        setTimeout(() => {
            // Remove processing message
            const processingMessage = messages.querySelector('span:last-child');
            if (processingMessage && processingMessage.innerHTML.includes('Verific disponibilitatea...')) {
                processingMessage.parentElement.remove();
            }

            // Show available slots
            messages.innerHTML += `
                <div style="margin: 15px 0;">
                    <span style="
                        background: #e8f5e8 !important;
                        color: #2e7d32 !important;
                        padding: 12px 16px !important;
                        border-radius: 18px !important;
                        display: inline-block !important;
                        max-width: 80% !important;
                        font-size: 14px !important;
                        border: 1px solid #c8e6c9 !important;
                    ">✅ Sloturi disponibile pentru 15 august:\n\n• 09:00 - 09:30\n• 10:00 - 10:30\n• 11:00 - 11:30\n• 12:00 - 12:30\n• 14:00 - 14:30\n• 15:00 - 15:30\n• 16:00 - 16:30\n\nCare oră vă convine?</span>
                </div>
            `;
            messages.scrollTop = messages.scrollHeight;
        }, 2000);
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.improvedChatWidget = new ImprovedChatWidget();
    });
} else {
    window.improvedChatWidget = new ImprovedChatWidget();
}
