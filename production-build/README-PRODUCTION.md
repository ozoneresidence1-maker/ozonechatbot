# 🚀 Ozone Residence Chatbot - Production

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install --production
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   # Edit .env with your production credentials
   ```

3. **Start server:**
   ```bash
   ./start-production.sh
   ```

## Production Features

- ✅ Environment detection
- ✅ CORS security for ozoneresidence.ro
- ✅ Google Calendar integration
- ✅ Booking management
- ✅ Error handling
- ✅ Production logging

## API Endpoints

- `POST /api/book-viewing` - Book a viewing
- `GET /api/available-slots/:date` - Get available time slots
- `POST /api/execute-function` - Execute chatbot functions

## Monitoring

- Server runs on port 3001
- Check logs for any errors
- Monitor Google Calendar integration
