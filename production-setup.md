# 🚀 PRODUCTION SETUP - Ozone Residence Chatbot

## 📋 Ce trebuie să faci pentru a face chatbot-ul production ready:

### 1. 🌐 **Hosting Server**
- **Unde:** Pe serverul unde rulează `ozoneresidence.ro`
- **Ce:** Node.js server cu chatbot-ul
- **Port:** Orice port disponibil (3001, 8080, etc.)

### 2. 📁 **Fișiere de transferat pe server:**
```
server.js
package.json
assets/js/chatbot-config.js
assets/js/chatbot-improved.js
```

### 3. ⚙️ **Configurare pe server:**

#### A. Instalează Node.js (dacă nu există):
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### B. Creează directorul pentru chatbot:
```bash
mkdir -p /var/www/ozone-chatbot
cd /var/www/ozone-chatbot
```

#### C. Transferă fișierele:
```bash
# Transferă server.js, package.json și alte fișiere necesare
```

#### D. Instalează dependințele:
```bash
npm install
```

#### E. Configurează environment variables:
```bash
export NODE_ENV=production
export PORT=3001  # sau alt port disponibil
```

#### F. Pornește serverul:
```bash
npm run production
```

### 4. 🔧 **Configurare Reverse Proxy (Nginx/Apache):**

#### Pentru Nginx:
```nginx
server {
    listen 80;
    server_name ozoneresidence.ro www.ozoneresidence.ro;
    
    # Redirect la HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name ozoneresidence.ro www.ozoneresidence.ro;
    
    # SSL configuration
    ssl_certificate /path/to/ssl/certificate.crt;
    ssl_certificate_key /path/to/ssl/private.key;
    
    # Main website
    location / {
        root /var/www/ozoneresidence.ro;
        index index.html;
        try_files $uri $uri/ /index.html;
    }
    
    # Chatbot API endpoints
    location /api/ {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 5. 🚀 **Pornește serviciile:**
```bash
# Pornește chatbot server
cd /var/www/ozone-chatbot
npm run production

# Restart Nginx
sudo systemctl restart nginx
```

### 6. ✅ **Testează:**
- Deschide `https://ozoneresidence.ro`
- Verifică că chatbot-ul se încarcă
- Testează funcționalitatea de booking
- Verifică că programările se trimit în Google Calendar

## 🔒 **Securitate Production:**
- ✅ CORS configurat doar pentru `ozoneresidence.ro`
- ✅ Environment variables pentru configurare
- ✅ Logging minimal în production
- ✅ Rate limiting (poți adăuga)
- ✅ SSL/HTTPS obligatoriu

## 📞 **Suport:**
Dacă ai probleme cu configurarea, contactează-mă pentru asistență!
