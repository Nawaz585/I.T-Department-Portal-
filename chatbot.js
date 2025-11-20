// AI Chatbot using Gemini API
// This chatbot uses Google's Gemini API to provide intelligent responses

let chatHistory = [];

// Site information for context
const siteInfo = {
  department: "Department of Information Technology at GC University Hyderabad",
  portal: "Attendance Tracking Portal",
  address: "GC University Hyderabad, Sindh, Pakistan",
  phone: "+92 304 3616914",
  email: "info@gcuh.edu.pk",
  courses: ["Web Technologies", "Artificial Intelligence", "Database Systems", "Computer Networks", "Operating System", "Statistics", "Discrete Structure"],
  faculty: [
    { name: "Prof Dr. Sheeba Memon", role: "Chairperson" },
    { name: "Dr. Allah Rakhyo Junejo", role: "Professor" },
    { name: "Mr. Hakim Ali Junejo", role: "Lecturer" },
    { name: "Muhammad Waseem", role: "Lecturer" },
    { name: "Iqra Kanwal Lakho", role: "Lecturer" },
    { name: "Toufique Ahmed Nizamani", role: "Lecturer" }
  ],
  vision: "To create a digitally empowered society where innovation, connectivity, and efficiency drive progress across all sectors.",
  mission: "To design, develop, and implement reliable and secure digital systems that improve the quality of life, focusing on accessible and sustainable tech-based solutions."
};

// Initialize chatbot
function initChatbot() {
  const messagesContainer = document.getElementById('chatbot-messages');
  if (!messagesContainer) return;

  // Add welcome message
  addBotMessage("Hello! I'm your AI assistant for the Attendance Tracking Portal. I can help you with information about the department, courses, faculty, attendance, and more. How can I assist you today?");
}

// Toggle chatbot window
function toggleChatbot() {
  const window = document.getElementById('chatbot-window');
  if (window) {
    window.classList.toggle('active');
    if (window.classList.contains('active')) {
      const input = document.getElementById('chatbot-input');
      if (input) input.focus();
    }
  }
}

// Handle Enter key press
function handleChatbotKeyPress(event) {
  if (event.key === 'Enter') {
    sendChatbotMessage();
  }
}

// Send message
async function sendChatbotMessage() {
  const input = document.getElementById('chatbot-input');
  const message = input.value.trim();
  
  if (!message) return;

  // Add user message
  addUserMessage(message);
  input.value = '';

  // Show thinking indicator
  const thinkingId = addBotMessage("Thinking...", true);

  try {
    // Get response from Gemini API
    const response = await getGeminiResponse(message);
    
    // Remove thinking message and add actual response
    removeMessage(thinkingId);
    addBotMessage(response);
  } catch (error) {
    console.error('Chatbot error:', error);
    removeMessage(thinkingId);
    addBotMessage("I apologize, but I'm having trouble connecting right now. Please try again later or contact the department directly at " + siteInfo.email);
  }
}

// Add user message
function addUserMessage(text) {
  const messagesContainer = document.getElementById('chatbot-messages');
  if (!messagesContainer) return;

  const messageDiv = document.createElement('div');
  messageDiv.className = 'chatbot-message user';
  messageDiv.textContent = text;
  messagesContainer.appendChild(messageDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;

  chatHistory.push({ role: 'user', content: text });
}

// Add bot message
function addBotMessage(text, isThinking = false) {
  const messagesContainer = document.getElementById('chatbot-messages');
  if (!messagesContainer) return null;

  const messageDiv = document.createElement('div');
  messageDiv.className = `chatbot-message bot${isThinking ? ' thinking' : ''}`;
  messageDiv.textContent = text;
  messagesContainer.appendChild(messageDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;

  if (!isThinking) {
    chatHistory.push({ role: 'assistant', content: text });
  }

  return messageDiv;
}

// Remove message
function removeMessage(messageElement) {
  if (messageElement && messageElement.parentNode) {
    messageElement.parentNode.removeChild(messageElement);
  }
}

// Get response from Gemini API
async function getGeminiResponse(userMessage) {
  // IMPORTANT: Replace 'YOUR_GEMINI_API_KEY' with your actual Gemini API key
  // Get your API key from: https://makersuite.google.com/app/apikey
  const API_KEY = 'YOUR_GEMINI_API_KEY'; // TODO: Replace with actual API key
  
  // If no API key is set, use fallback responses
  if (API_KEY === 'YOUR_GEMINI_API_KEY') {
    return getFallbackResponse(userMessage);
  }

  try {
    const contextPrompt = `You are an AI assistant for the ${siteInfo.portal} at ${siteInfo.department}. 
    
Here is information about the portal:
- Department: ${siteInfo.department}
- Address: ${siteInfo.address}
- Phone: ${siteInfo.phone}
- Email: ${siteInfo.email}
- Courses: ${siteInfo.courses.join(', ')}
- Vision: ${siteInfo.vision}
- Mission: ${siteInfo.mission}
- Faculty includes: ${siteInfo.faculty.map(f => f.name + ' (' + f.role + ')').join(', ')}

Provide helpful, accurate, and friendly responses about the department, courses, faculty, attendance tracking, and portal features. Keep responses concise and informative.`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: contextPrompt + '\n\nUser: ' + userMessage + '\n\nAssistant:'
          }]
        }]
      })
    });

    if (!response.ok) {
      throw new Error('API request failed');
    }

    const data = await response.json();
    const generatedText = data.candidates[0].content.parts[0].text;
    return generatedText.trim();
  } catch (error) {
    console.error('Gemini API error:', error);
    return getFallbackResponse(userMessage);
  }
}

// Fallback response when API is not available
function getFallbackResponse(userMessage) {
  const lowerMessage = userMessage.toLowerCase();

  // Course information
  if (lowerMessage.includes('course') || lowerMessage.includes('subject')) {
    return `Our department offers several courses including: ${siteInfo.courses.join(', ')}. You can find detailed course information and course codes on the Courses page.`;
  }

  // Faculty information
  if (lowerMessage.includes('faculty') || lowerMessage.includes('teacher') || lowerMessage.includes('professor')) {
    return `Our faculty includes ${siteInfo.faculty.map(f => f.name + ' (' + f.role + ')').join(', ')}. Visit the Faculty page to learn more about all our faculty members.`;
  }

  // Contact information
  if (lowerMessage.includes('contact') || lowerMessage.includes('phone') || lowerMessage.includes('email') || lowerMessage.includes('address')) {
    return `You can contact us at:\nPhone: ${siteInfo.phone}\nEmail: ${siteInfo.email}\nAddress: ${siteInfo.address}\nVisit the Contact page for more details.`;
  }

  // Attendance
  if (lowerMessage.includes('attendance') || lowerMessage.includes('track')) {
    return `This is the Attendance Tracking Portal. Students can log in to view their attendance records, class performance, and academic progress. Please log in to access your dashboard.`;
  }

  // Department info
  if (lowerMessage.includes('department') || lowerMessage.includes('vision') || lowerMessage.includes('mission')) {
    return `Welcome to ${siteInfo.department}! Our vision is: ${siteInfo.vision}\n\nOur mission is: ${siteInfo.mission}`;
  }

  // Login/Signup
  if (lowerMessage.includes('login') || lowerMessage.includes('sign up') || lowerMessage.includes('register')) {
    return `To access your attendance dashboard, please log in or sign up using the Login/Sign Up buttons in the sidebar. New students can create an account, and existing students can log in with their credentials.`;
  }

  // Default response
  return `I'm here to help you with information about the ${siteInfo.portal}. You can ask me about courses, faculty, contact information, attendance tracking, or anything else related to the department. How else can I assist you?`;
}

// Initialize on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initChatbot);
} else {
  initChatbot();
}

