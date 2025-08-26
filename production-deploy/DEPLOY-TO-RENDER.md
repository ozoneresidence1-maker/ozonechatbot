# 🚀 Deploy Chatbot pe Render.com

## ✅ Modificări făcute:

### 1. Server.js corectat:
- ✅ Serverul nu mai afișează `localhost` în loguri
- ✅ CORS configurat pentru Render
- ✅ URL-uri corecte pentru producție

### 2. Chatbot config corectat:
- ✅ Server URL: `https://ozone-wlhq.onrender.com`
- ✅ Endpoint-uri fără `/api` prefix
- ✅ Configurație pentru producție

## 📋 Pașii de deploy pe Render:

### Pasul 1: Urcă codul actualizat
1. **Commit și push** modificările pe GitHub
2. **Render va face automat redeploy**

### Pasul 2: Environment Variables în Render
În Render → Environment → Add Environment Variable:

```
NODE_ENV=production
PORT=3000
GOOGLE_CLIENT_ID=337503473000-m9cck6m8ng17u58qor3rmq0van5sgt0p.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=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
GOOGLE_REDIRECT_URI=https://ozone-wlhq.onrender.com/auth/google/callback
GOOGLE_REFRESH_TOKEN=1//09Xzvif2PSJwVCgYIARAAGAkSNwF-L9Irn_9ZwKA9XUZL4wIonobVk7mpsgn5YuTfoA_QCV2n9r1udKSX4PaZM5kAJrhjH6aXQSY
ALLOWED_ORIGINS=https://ozoneresidence.ro,https://www.ozoneresidence.ro,https://ozone-wlhq.onrender.com
ADMIN_EMAIL=ozoneresidence1@gmail.com
```

### Pasul 3: Testează
1. **Ping endpoint**: `https://ozone-wlhq.onrender.com/ping`
2. **Chatbot pe site**: Apasă "Contactează-ne"
3. **Programare**: Completează o programare de test

## 🔧 Configurația actuală:

- **Server URL**: `https://ozone-wlhq.onrender.com`
- **Build Command**: `npm install`
- **Start Command**: `node server.js`
- **Instance Type**: Free

## 📝 Note importante:

- Serverul va afișa acum URL-ul corect în loguri
- CORS este configurat pentru Render
- Chatbot-ul va folosi endpoint-urile corecte
- Google Calendar integration va funcționa pe Render

## 🚨 Dacă tot nu merge:

1. **Verifică logs** în Render
2. **Confirmă Environment Variables**
3. **Testează endpoint-ul `/ping`**
4. **Verifică CORS în browser console**
