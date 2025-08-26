#!/bin/bash

# 🚀 PRODUCTION DEPLOYMENT SCRIPT
# Ozone Residence Chatbot

echo "🚀 Starting production deployment..."

# Check if we're in the right directory
if [ ! -f "server.js" ]; then
    echo "❌ Error: server.js not found. Please run this script from the project root."
    exit 1
fi

# Create production build directory
echo "📁 Creating production build..."
mkdir -p production-build
cp server.js production-build/
cp package.json production-build/
cp -r assets/js/ production-build/assets/

# Create production config
echo "⚙️ Creating production configuration..."
cat > production-build/ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'ozone-chatbot',
    script: 'server.js',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'development'
    },
    env_production: {
      NODE_ENV: 'production',
      PORT: 3001
    }
  }]
};
EOF

# Create production start script
echo "📝 Creating production start script..."
cat > production-build/start-production.sh << 'EOF'
#!/bin/bash
export NODE_ENV=production
export PORT=3001
npm install --production
node server.js
EOF

chmod +x production-build/start-production.sh

# Create .env file template
echo "🔐 Creating environment file template..."
cat > production-build/.env.example << 'EOF'
# Production Environment Variables
NODE_ENV=production
PORT=3001

# Google API Credentials (update these with your production credentials)
GOOGLE_CLIENT_ID=your_client_id_here
GOOGLE_CLIENT_SECRET=your_client_secret_here
GOOGLE_REDIRECT_URI=https://developers.google.com/oauthplayground
GOOGLE_REFRESH_TOKEN=your_refresh_token_here
GOOGLE_CALENDAR_ID=ozoneresidence1@gmail.com
EOF

# Create README for production
echo "📖 Creating production README..."
cat > production-build/README-PRODUCTION.md << 'EOF'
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
EOF

echo "✅ Production build created successfully!"
echo ""
echo "📁 Files ready for deployment:"
echo "   - server.js"
echo "   - package.json"
echo "   - assets/js/ (chatbot files)"
echo "   - ecosystem.config.js (PM2 config)"
echo "   - start-production.sh (start script)"
echo "   - .env.example (environment template)"
echo "   - README-PRODUCTION.md (deployment guide)"
echo ""
echo "🚀 Next steps:"
echo "   1. Transfer 'production-build/' folder to your server"
echo "   2. Follow the setup guide in production-setup.md"
echo "   3. Configure Nginx/Apache reverse proxy"
echo "   4. Start the chatbot server"
echo ""
echo "📖 See production-setup.md for detailed instructions!"
