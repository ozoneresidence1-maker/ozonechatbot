#!/bin/bash

echo "🚀 Installing Ozone Residence Chatbot on server..."

# Check if running as root
if [ "$EUID" -ne 0 ]; then
    echo "❌ Please run as root (use sudo)"
    exit 1
fi

# Update system
echo "📦 Updating system packages..."
apt update && apt upgrade -y

# Install Node.js if not present
if ! command -v node &> /dev/null; then
    echo "📦 Installing Node.js..."
    curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
    apt-get install -y nodejs
else
    echo "✅ Node.js already installed"
fi

# Install PM2 globally
echo "📦 Installing PM2..."
npm install -g pm2

# Create application directory
echo "📁 Creating application directory..."
mkdir -p /var/www/ozone-chatbot
cp -r * /var/www/ozone-chatbot/
cd /var/www/ozone-chatbot

# Set permissions
echo "🔐 Setting permissions..."
chown -R www-data:www-data /var/www/ozone-chatbot
chmod +x start-production.sh

# Install dependencies
echo "📦 Installing Node.js dependencies..."
npm install --production

# Install systemd service
echo "🔧 Installing systemd service..."
cp ozone-chatbot.service /etc/systemd/system/
systemctl daemon-reload
systemctl enable ozone-chatbot
systemctl start ozone-chatbot

# Check service status
echo "📊 Checking service status..."
systemctl status ozone-chatbot --no-pager

echo ""
echo "✅ Installation completed!"
echo "🚀 Chatbot server is running on port 3001"
echo "📖 Check logs with: journalctl -u ozone-chatbot -f"
echo "🔄 Restart with: systemctl restart ozone-chatbot"
echo ""
echo "🔧 Next: Add the Nginx configuration to your website config"
echo "📁 Copy nginx-chatbot.conf content to your Nginx server block"
