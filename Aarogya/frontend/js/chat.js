// Chat.js - Chat functionality with AI simulation

let recognition = null;
let isListening = false;

// Initialize speech recognition if available
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript;
        document.getElementById('chatInput').value = transcript;
        sendMessage();
    };

    recognition.onerror = function(event) {
        console.error('Speech recognition error:', event.error);
        stopVoiceRecognition();
        addBotMessage('Sorry, I had trouble understanding your voice. Please try typing your message.');
    };

    recognition.onend = function() {
        stopVoiceRecognition();
    };
}

function toggleVoiceRecognition() {
    if (!recognition) {
        alert('Voice recognition is not supported in your browser. Please use Chrome or Edge.');
        return;
    }

    if (isListening) {
        stopVoiceRecognition();
    } else {
        startVoiceRecognition();
    }
}

function startVoiceRecognition() {
    if (recognition && !isListening) {
        try {
            recognition.start();
            isListening = true;
            const voiceBtn = document.getElementById('voiceBtn');
            voiceBtn.classList.add('recording');
            voiceBtn.textContent = '🔴';
            addBotMessage('🎤 Listening... Please speak now.');
        } catch (error) {
            console.error('Error starting recognition:', error);
        }
    }
}

function stopVoiceRecognition() {
    if (recognition && isListening) {
        recognition.stop();
        isListening = false;
        const voiceBtn = document.getElementById('voiceBtn');
        voiceBtn.classList.remove('recording');
        voiceBtn.textContent = '🎤';
    }
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();

    if (!message) return;

    // Add user message
    addUserMessage(message);
    input.value = '';

    // Simulate bot thinking
    setTimeout(() => {
        const botResponse = generateBotResponse(message);
        addBotMessage(botResponse);
        
        // Optional: Text-to-speech for bot response
        if ('speechSynthesis' in window) {
            speakText(botResponse);
        }
    }, 1000);
}

function addUserMessage(text) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user';
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

function addBotMessage(text) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot';
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

function scrollToBottom() {
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateBotResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    // Simple keyword-based responses (in a real app, this would be AI-powered)
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
        return 'Hello! 👋 How can I help you with your health today?';
    }
    
    if (message.includes('fever') || message.includes('temperature')) {
        return 'Fever can be a sign of various conditions. Make sure to:\n• Rest and stay hydrated\n• Take paracetamol if needed\n• Monitor your temperature\n\nIf fever persists for more than 3 days or is above 103°F, please consult a doctor.';
    }
    
    if (message.includes('headache')) {
        return 'For headaches, try:\n• Rest in a quiet, dark room\n• Apply a cold compress\n• Stay hydrated\n• Consider over-the-counter pain relief\n\nIf headaches are severe, frequent, or accompanied by other symptoms, see a doctor.';
    }
    
    if (message.includes('cough') || message.includes('cold')) {
        return 'For cough and cold:\n• Drink plenty of fluids\n• Get adequate rest\n• Use a humidifier\n• Gargle with warm salt water\n• Consider honey for cough\n\nIf symptoms persist for more than a week or worsen, consult a healthcare provider.';
    }
    
    if (message.includes('pain')) {
        return 'Pain management depends on the type and location. General advice:\n• Rest the affected area\n• Apply ice or heat as appropriate\n• Take over-the-counter pain relievers if needed\n• Avoid activities that worsen the pain\n\nFor severe or persistent pain, please see a doctor.';
    }
    
    if (message.includes('stomach') || message.includes('stomachache') || message.includes('nausea')) {
        return 'For stomach issues:\n• Stay hydrated with clear fluids\n• Avoid spicy or heavy foods\n• Eat small, frequent meals\n• Consider probiotics\n\nIf you experience severe pain, vomiting, or symptoms persist, seek medical attention.';
    }
    
    if (message.includes('doctor') || message.includes('hospital')) {
        return 'You can find nearby hospitals using the "Nearby Hospitals" feature in the app. For emergencies, please call your local emergency number immediately.';
    }
    
    if (message.includes('scheme') || message.includes('government')) {
        return 'Check out the "Government Schemes" section in the app to learn about health benefit schemes like Aarogyasri, Ayushman Bharat, and more!';
    }
    
    if (message.includes('thank')) {
        return "You're welcome! 😊 Feel free to ask if you need any more help with your health.";
    }
    
    // Default response
    const responses = [
        "I understand you're concerned about your health. Could you provide more details about your symptoms?",
        "That's an important health concern. I recommend consulting with a healthcare professional for personalized advice.",
        "I'm here to help! For specific medical advice, it's best to consult with a qualified healthcare provider.",
        "Thank you for sharing. Remember, this is general information. For serious symptoms, please see a doctor."
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

function speakText(text) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 0.9;
        speechSynthesis.speak(utterance);
    }
}

