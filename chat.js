// Chat Data
const contacts = [
    { id: 1, name: 'Support Team', avatar: 'S', lastMessage: 'How can we help you?', online: true },
    { id: 2, name: 'John Smith (Teacher)', avatar: 'JS', lastMessage: 'Assignment grades posted', online: true },
    { id: 3, name: 'Sarah Johnson (Admin)', avatar: 'SJ', lastMessage: 'Your enrollment is confirmed', online: false },
    { id: 4, name: 'Parent Group', avatar: 'PG', lastMessage: 'Meeting scheduled for tomorrow', online: true },
    { id: 5, name: 'Tech Support', avatar: 'TS', lastMessage: 'Issue resolved', online: true }
];

let messages = [
    { id: 1, sender: 'Support Team', text: 'Hello! Welcome to AI Smart School. How can I assist you today?', time: '10:00 AM', sent: false },
    { id: 2, sender: 'You', text: 'Hi! I need help with submitting my assignment.', time: '10:02 AM', sent: true },
    { id: 3, sender: 'Support Team', text: 'I\'d be happy to help! Could you tell me which assignment you\'re having trouble with?', time: '10:03 AM', sent: false },
    { id: 4, sender: 'You', text: 'The AI Fundamentals assignment for Grade 9.', time: '10:04 AM', sent: true },
    { id: 5, sender: 'Support Team', text: 'Great! You can submit your assignment by going to the Assignments page and clicking "Submit Assignment" button. Would you like me to guide you through the process?', time: '10:05 AM', sent: false }
];

let currentContact = contacts[0];
let typingTimeout;

// Render Contacts
function renderContacts() {
    const container = document.getElementById('contactsList');
    
    container.innerHTML = contacts.map(contact => `
        <div class="contact-item ${contact.id === currentContact.id ? 'active' : ''}" onclick="selectContact(${contact.id})">
            <div class="contact-avatar">${contact.avatar}</div>
            <div class="contact-info">
                <div class="contact-name">${contact.name}</div>
                <div class="contact-last-message">${contact.lastMessage}</div>
            </div>
            ${contact.online ? '<span class="online-status" style="position: absolute; right: 1rem;"></span>' : ''}
        </div>
    `).join('');
}

// Render Messages
function renderMessages() {
    const container = document.getElementById('messagesContainer');
    
    container.innerHTML = messages.map(message => `
        <div class="message ${message.sent ? 'sent' : 'received'}">
            <div class="message-content">
                <div>${message.text}</div>
                <div class="message-time">${message.time}</div>
            </div>
        </div>
    `).join('');
    
    // Scroll to bottom
    container.scrollTop = container.scrollHeight;
}

// Select Contact
function selectContact(contactId) {
    currentContact = contacts.find(c => c.id === contactId);
    
    // Update header
    document.getElementById('currentChatName').textContent = currentContact.name;
    document.getElementById('currentChatAvatar').textContent = currentContact.avatar;
    
    // Load messages for this contact (in real app, would fetch from server)
    renderContacts();
    renderMessages();
}

// Send Message
function sendMessage() {
    const input = document.getElementById('messageInput');
    const text = input.value.trim();
    
    if (!text) return;
    
    // Add user message
    const now = new Date();
    const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    
    messages.push({
        id: messages.length + 1,
        sender: 'You',
        text: text,
        time: time,
        sent: true
    });
    
    renderMessages();
    input.value = '';
    
    // Simulate typing indicator
    showTypingIndicator();
    
    // Simulate response after 2 seconds
    setTimeout(() => {
        hideTypingIndicator();
        
        const responses = [
            'Thank you for your message! I\'m here to help.',
            'That\'s a great question. Let me provide you with more information.',
            'I understand. Let me look into that for you.',
            'Absolutely! I can help you with that.',
            'Thanks for sharing that. Here\'s what I can do to assist you.'
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        
        messages.push({
            id: messages.length + 1,
            sender: currentContact.name,
            text: randomResponse,
            time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
            sent: false
        });
        
        renderMessages();
    }, 2000);
}

// Handle Enter Key
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// Typing Indicator
function showTypingIndicator() {
    document.getElementById('typingIndicator').style.display = 'flex';
}

function hideTypingIndicator() {
    document.getElementById('typingIndicator').style.display = 'none';
}

// Handle File Upload
function handleFileUpload(event) {
    const files = event.target.files;
    
    if (files.length === 0) return;
    
    // Display uploaded files as messages
    Array.from(files).forEach(file => {
        const now = new Date();
        const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        
        messages.push({
            id: messages.length + 1,
            sender: 'You',
            text: `📎 Uploaded file: ${file.name} (${formatFileSize(file.size)})`,
            time: time,
            sent: true
        });
    });
    
    renderMessages();
    
    // Show confirmation
    showNotification('File(s) uploaded successfully! 📤', 'success');
    
    // Simulate response
    setTimeout(() => {
        messages.push({
            id: messages.length + 1,
            sender: currentContact.name,
            text: 'I\'ve received your file(s). Thank you for sharing!',
            time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
            sent: false
        });
        renderMessages();
    }, 1500);
    
    // Reset file input
    event.target.value = '';
}

function formatFileSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Request Notification Permission
function requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                showNotification('Notifications enabled! You\'ll receive updates.', 'success');
            }
        });
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderContacts();
    renderMessages();
    requestNotificationPermission();
    
    console.log('Chat initialized');
});

// Simulate incoming messages periodically
setInterval(() => {
    if (Math.random() > 0.95) { // 5% chance every 10 seconds
        const incomingMessages = [
            'New assignment has been posted!',
            'Don\'t forget about the upcoming meeting.',
            'Your attendance has been marked.',
            'Grade updated for your recent submission.'
        ];
        
        const randomMessage = incomingMessages[Math.floor(Math.random() * incomingMessages.length)];
        
        // Show browser notification if permitted
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('AI Smart School', {
                body: randomMessage,
                icon: '/icon-192.png'
            });
        }
        
        // Add to messages
        messages.push({
            id: messages.length + 1,
            sender: 'Support Team',
            text: randomMessage,
            time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
            sent: false
        });
        
        renderMessages();
    }
}, 10000); // Check every 10 seconds
