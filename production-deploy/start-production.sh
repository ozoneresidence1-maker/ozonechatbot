#!/bin/bash
export NODE_ENV=production
export PORT=3001

echo "🚀 Starting Ozone Residence Chatbot Server..."
echo "Environment: $NODE_ENV"
echo "Port: $PORT"

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install --production
fi

# Start the server
echo "🔥 Starting server..."
node server.js
