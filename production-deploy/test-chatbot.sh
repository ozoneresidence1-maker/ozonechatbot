#!/bin/bash

echo "🧪 Testing chatbot server..."

# Test if server is running
if curl -s http://localhost:3001/ping > /dev/null; then
    echo "✅ Server is running and responding"
    
    # Test API endpoints
    echo "🔍 Testing API endpoints..."
    
    # Test ping
    response=$(curl -s http://localhost:3001/ping)
    echo "Ping response: $response"
    
    # Test available slots
    response=$(curl -s "http://localhost:3001/available-slots/2025-01-20")
    echo "Available slots response: $response"
    
else
    echo "❌ Server is not responding"
    echo "Check if service is running: systemctl status ozone-chatbot"
fi
