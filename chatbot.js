// Chatbot functionality - shared across all pages
const liveChatBtn = document.getElementById('liveChatBtn');
const chatbotContainer = document.getElementById('chatbotContainer');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotMessages = document.getElementById('chatbotMessages');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotSend = document.getElementById('chatbotSend');

liveChatBtn.addEventListener('click', () => {
    chatbotContainer.classList.add('active');
});

chatbotClose.addEventListener('click', () => {
    chatbotContainer.classList.remove('active');
});

function addUserMessage(message) {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'user-message';
    msgDiv.innerHTML = `<p>${message}</p>`;
    chatbotMessages.appendChild(msgDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function addBotMessage(message) {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'bot-message';
    msgDiv.innerHTML = `<p>${message}</p>`;
    chatbotMessages.appendChild(msgDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function getBotResponse(query) {
    const responses = {
        pricing: "Our packages range from $800 for the Budget Explorer (5 days) to $2,200 for the Grand Bhutan Experience (10 days). All packages include accommodation, meals, licensed guides, and ground transportation. Visit our booking page for detailed itineraries!",
        destinations: "We cover four amazing destinations: Paro (home to Tiger's Nest Monastery), Thimphu (the capital city), Punakha (with its stunning dzong), and Wangdue Phodrang (Black-Necked Crane Valley). Each location offers unique cultural and natural experiences!",
        weather: "Bhutan has a temperate climate. Best time to visit is March-May and September-November with pleasant weather (15-25°C). Check our weather pages for real-time updates for each destination!",
        booking: "Booking is easy! Just visit our Booking page, choose your preferred package, fill in your details, and we'll contact you to finalize your trip. We handle visas, permits, and all arrangements. No payment needed at booking - we'll discuss payment after confirmation!",
        hello: "Hello! I'm here to help you plan your perfect Bhutan adventure. What would you like to know about?",
        thanks: "You're welcome! Feel free to ask if you have any other questions about your Bhutan trip.",
        help: "I can help you with: Package pricing, Destination information, Weather updates, Booking process, Travel tips, and general inquiries. What would you like to know?"
    };

    query = query.toLowerCase();
    
    if (query.includes('price') || query.includes('cost') || query.includes('package')) {
        return responses.pricing;
    } else if (query.includes('destination') || query.includes('place') || query.includes('where')) {
        return responses.destinations;
    } else if (query.includes('weather') || query.includes('climate') || query.includes('temperature')) {
        return responses.weather;
    } else if (query.includes('book') || query.includes('reserve') || query.includes('trip')) {
        return responses.booking;
    } else if (query.includes('hello') || query.includes('hi') || query.includes('hey')) {
        return responses.hello;
    } else if (query.includes('thank') || query.includes('thanks')) {
        return responses.thanks;
    } else if (query.includes('help')) {
        return responses.help;
    } else {
        return "I'm here to help! You can ask me about our packages, destinations, weather, booking process, or any other travel questions. What would you like to know?";
    }
}

chatbotSend.addEventListener('click', () => {
    const message = chatbotInput.value.trim();
    if (message) {
        addUserMessage(message);
        chatbotInput.value = '';
        
        setTimeout(() => {
            const response = getBotResponse(message);
            addBotMessage(response);
        }, 500);
    }
});

chatbotInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        chatbotSend.click();
    }
});

document.addEventListener('click', (e) => {
    if (e.target.classList.contains('quick-option')) {
        const query = e.target.dataset.query;
        addUserMessage(e.target.textContent);
        setTimeout(() => {
            const response = getBotResponse(query);
            addBotMessage(response);
        }, 500);
    }
});
