// Chatbot Configuration - PRODUCTION READY
// This file is configured for ozoneresidence.ro

const CHATBOT_CONFIG = {
    // Development server URL (for local testing)
    development: {
        serverUrl: 'http://localhost:3001'
    },
    
    // Production server URL (Render.com)
    production: {
        serverUrl: 'https://ozone-wlhq.onrender.com'
    },
    
    // Auto-detect environment
    getServerUrl: function() {
        // Check if we're on localhost or production
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            return this.development.serverUrl;
        } else {
            return this.production.serverUrl;
        }
    },
    
    // API endpoints
    apiEndpoints: {
        bookViewing: '/book-viewing',
        availableSlots: '/available-slots',
        executeFunction: '/execute-function'
    }
};

// Export for use in chatbot.js
window.CHATBOT_CONFIG = CHATBOT_CONFIG;

// Production logging (minimal)
if (window.location.hostname !== 'localhost') {
    console.log('🚀 Chatbot: Production mode active');
} else {
    console.log('🔧 Chatbot: Development mode active');
    console.log('🔧 Chatbot Config: Development URL:', CHATBOT_CONFIG.development.serverUrl);
    console.log('🔧 Chatbot Config: Production URL:', CHATBOT_CONFIG.production.serverUrl);
}
