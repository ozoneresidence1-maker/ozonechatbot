// Chatbot Configuration - PRODUCTION READY
// This file is configured for ozoneresidence.ro

const CHATBOT_CONFIG = {
    // Development server URL (for local testing)
    development: {
        serverUrl: 'http://localhost:3001'
    },
    
    // Production server URL (ozoneresidence.ro)
    production: {
        serverUrl: 'https://ozoneresidence.ro'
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
        bookViewing: '/api/book-viewing',
        availableSlots: '/api/available-slots',
        executeFunction: '/api/execute-function'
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
