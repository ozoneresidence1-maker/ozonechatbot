# Ozone Residence - Chatbot cu Google Calendar

## 🚀 Pornire Server

1. **Instalează dependințele:**
   ```bash
   npm install
   ```

2. **Pornește serverul:**
   ```bash
   npm start
   ```

3. **Serverul rulează pe:** http://localhost:3001

## 📱 Chatbot

- Chatbot-ul este integrat pe toate paginile HTML
- Funcționalitate completă de programare vizionări
- Integrare Google Calendar funcțională
- Fallback la storage local dacă Google Calendar nu funcționează

## 🌐 Pagini

- `index.html` - Pagina principală
- `about.html` - Despre noi
- `projects.html` - Proiecte
- `galery.html` - Galerie foto
- `blog.html` - Blog
- `blog-details.html` - Detalii blog
- `contact.html` - Contact

## 🔧 Endpoint-uri API

- `GET /ping` - Test server
- `POST /execute-function` - Executare funcții chatbot
- `GET /available-slots/:date` - Slot-uri disponibile
- `GET /bookings` - Lista programări

## 📅 Google Calendar

- Integrare automată cu Google Calendar
- Programările se sincronizează automat
- Token OAuth2 configurat și funcțional
