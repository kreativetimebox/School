// Real-time Dashboard Updates
const activityData = [
    { icon: '👨‍🎓', message: 'New student enrolled: Emma Watson', time: '2 minutes ago', type: 'student' },
    { icon: '📝', message: 'Assignment submitted by Noah Patel', time: '5 minutes ago', type: 'assignment' },
    { icon: '🎓', message: 'Certificate generated for Sophia Lee', time: '10 minutes ago', type: 'certificate' },
    { icon: '💰', message: 'Payment received: $2,500', time: '15 minutes ago', type: 'finance' },
    { icon: '📊', message: 'Grade 9 performance report generated', time: '20 minutes ago', type: 'report' },
    { icon: '🔔', message: 'Notification sent to all parents', time: '25 minutes ago', type: 'notification' },
    { icon: '👨‍🏫', message: 'New faculty member added: Dr. Smith', time: '30 minutes ago', type: 'faculty' },
    { icon: '📅', message: 'Attendance marked for all classes', time: '35 minutes ago', type: 'attendance' }
];

// Populate Activity Feed
function populateActivityFeed() {
    const feed = document.getElementById('activityFeed');
    if (!feed) return;
    
    feed.innerHTML = activityData.map(activity => `
        <div class="activity-item">
            <div class="activity-icon">${activity.icon}</div>
            <div class="activity-content">
                <div>${activity.message}</div>
                <div class="activity-time">${activity.time}</div>
            </div>
        </div>
    `).join('');
}

// Real-time Updates Simulation
function simulateRealTimeUpdates() {
    setInterval(() => {
        // Update metrics with random variations
        const students = document.getElementById('totalStudents');
        if (students) {
            const currentValue = parseInt(students.textContent.replace(',', ''));
            const newValue = currentValue + Math.floor(Math.random() * 3);
            students.textContent = newValue.toLocaleString();
        }
        
        const messages = document.getElementById('messages');
        if (messages) {
            const currentValue = parseInt(messages.textContent);
            messages.textContent = Math.max(0, currentValue + (Math.random() > 0.5 ? 1 : -1));
        }
        
        // Add new activity
        const newActivities = [
            { icon: '👨‍🎓', message: 'Student profile updated', time: 'Just now', type: 'student' },
            { icon: '📝', message: 'New assignment created', time: 'Just now', type: 'assignment' },
            { icon: '💬', message: 'New message received', time: 'Just now', type: 'chat' },
            { icon: '📊', message: 'Report generated', time: 'Just now', type: 'report' }
        ];
        
        const randomActivity = newActivities[Math.floor(Math.random() * newActivities.length)];
        activityData.unshift(randomActivity);
        if (activityData.length > 8) activityData.pop();
        populateActivityFeed();
        
    }, 30000); // Update every 30 seconds
}

// Initialize Charts
function initializeCharts() {
    // Performance Trends Chart
    const perfCtx = document.getElementById('performanceChart');
    if (perfCtx) {
        new Chart(perfCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Average Score',
                    data: [75, 78, 80, 82, 84, 85, 86, 87, 87.5, 88, 87, 87.5],
                    borderColor: '#2563eb',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 70,
                        max: 100
                    }
                }
            }
        });
    }
    
    // Enrollment Chart
    const enrollCtx = document.getElementById('enrollmentChart');
    if (enrollCtx) {
        new Chart(enrollCtx, {
            type: 'bar',
            data: {
                labels: ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'],
                datasets: [{
                    label: 'Students',
                    data: [95, 102, 98, 110, 105, 108, 112, 98, 115, 120, 95, 92],
                    backgroundColor: 'rgba(124, 58, 237, 0.8)',
                    borderColor: '#7c3aed',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
    
    // Revenue Chart
    const revCtx = document.getElementById('revenueChart');
    if (revCtx) {
        new Chart(revCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Revenue',
                    data: [150, 155, 160, 165, 170, 175, 178, 180, 182, 185, 185, 185],
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4,
                    fill: true
                }, {
                    label: 'Expenses',
                    data: [120, 125, 128, 130, 135, 138, 140, 142, 142, 142, 145, 142],
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
}

// Quick Action Functions
function generateQRCode() {
    // Open QR Code modal
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 500px;">
            <div class="modal-header">
                <h3>Generate Student QR Code</h3>
                <button class="close-btn" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <div class="modal-body" style="text-align: center;">
                <div style="margin: 2rem 0;">
                    <label style="display: block; margin-bottom: 1rem;">Select Student:</label>
                    <select id="qrStudentSelect" style="width: 100%; padding: 0.75rem; border: 2px solid #e2e8f0; border-radius: 8px;">
                        <option value="STU001">Emma Wilson - STU001</option>
                        <option value="STU002">Liam Chen - STU002</option>
                        <option value="STU003">Olivia Rodriguez - STU003</option>
                        <option value="STU004">Noah Patel - STU004</option>
                    </select>
                </div>
                <div id="qrCodeContainer" style="margin: 2rem 0; min-height: 200px; display: flex; align-items: center; justify-content: center; background: #f8fafc; border-radius: 12px;">
                    <p style="color: #64748b;">QR Code will appear here</p>
                </div>
                <button onclick="generateStudentQR()" style="padding: 0.75rem 2rem; background: #2563eb; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">Generate QR Code</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function generateStudentQR() {
    const studentId = document.getElementById('qrStudentSelect').value;
    const container = document.getElementById('qrCodeContainer');
    
    // Simulate QR code generation (in real implementation, use qrcode.js library)
    container.innerHTML = `
        <div style="padding: 2rem;">
            <svg width="200" height="200" viewBox="0 0 200 200" style="border: 2px solid #e2e8f0;">
                <rect width="200" height="200" fill="white"/>
                <text x="100" y="100" text-anchor="middle" font-size="12" fill="#2563eb">QR Code for</text>
                <text x="100" y="120" text-anchor="middle" font-size="16" font-weight="bold" fill="#2563eb">${studentId}</text>
            </svg>
            <p style="margin-top: 1rem; font-size: 0.9rem; color: #64748b;">In production: Use QRCode.js library</p>
            <button onclick="downloadQR('${studentId}')" style="margin-top: 1rem; padding: 0.5rem 1.5rem; background: #10b981; color: white; border: none; border-radius: 6px; cursor: pointer;">Download QR Code</button>
        </div>
    `;
}

function downloadQR(studentId) {
    alert(`QR Code for ${studentId} downloaded!\n\nIn production, this would download a PNG/SVG file.`);
}

function generateCertificate() {
    // Open Certificate modal
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 700px;">
            <div class="modal-header">
                <h3>Generate Certificate</h3>
                <button class="close-btn" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <div style="margin-bottom: 1rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Student Name:</label>
                    <select id="certStudentSelect" style="width: 100%; padding: 0.75rem; border: 2px solid #e2e8f0; border-radius: 8px;">
                        <option>Emma Wilson</option>
                        <option>Liam Chen</option>
                        <option>Olivia Rodriguez</option>
                        <option>Noah Patel</option>
                    </select>
                </div>
                <div style="margin-bottom: 1rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Certificate Type:</label>
                    <select id="certTypeSelect" style="width: 100%; padding: 0.75rem; border: 2px solid #e2e8f0; border-radius: 8px;">
                        <option>AI Course Completion</option>
                        <option>Academic Excellence</option>
                        <option>Perfect Attendance</option>
                        <option>Outstanding Performance</option>
                    </select>
                </div>
                <div id="certificatePreview" style="margin: 2rem 0; padding: 2rem; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 12px; color: white; text-align: center; min-height: 300px; display: flex; flex-direction: column; justify-content: center;">
                    <h2 style="font-size: 2rem; margin-bottom: 1rem;">Certificate of Achievement</h2>
                    <p style="font-size: 1.2rem; margin: 1rem 0;">This is to certify that</p>
                    <h3 style="font-size: 1.8rem; margin: 1rem 0;">[Student Name]</h3>
                    <p style="font-size: 1.1rem; margin: 1rem 0;">has successfully completed</p>
                    <h4 style="font-size: 1.5rem; margin: 1rem 0;">[Certificate Type]</h4>
                    <p style="margin-top: 2rem;">AI Smart School • December 2025</p>
                </div>
                <button onclick="generateAndDownloadCert()" style="width: 100%; padding: 1rem; background: #2563eb; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; font-size: 1.1rem;">Generate & Download Certificate</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function generateAndDownloadCert() {
    const student = document.getElementById('certStudentSelect').value;
    const certType = document.getElementById('certTypeSelect').value;
    
    alert(`Certificate generated for:\n\nStudent: ${student}\nType: ${certType}\n\nIn production, this would generate a PDF certificate and download it.`);
    
    // Show success notification
    showNotification('Certificate generated successfully! 🎓', 'success');
}

function sendNotification() {
    // Request notification permission
    if ('Notification' in window) {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                new Notification('AI Smart School', {
                    body: 'Test notification sent successfully!',
                    icon: '/icon-192.png',
                    badge: '/icon-192.png'
                });
                showNotification('Push notification sent!', 'success');
            } else {
                alert('Please enable notifications in your browser settings.');
            }
        });
    } else {
        alert('Notifications are not supported in this browser.');
    }
}

// Notification System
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
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 1rem;">
            <span style="font-size: 1.5rem;">${type === 'success' ? '✓' : '✗'}</span>
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer; margin-left: 1rem;">&times;</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
    populateActivityFeed();
    initializeCharts();
    simulateRealTimeUpdates();
    
    console.log('Dashboard initialized with real-time updates');
});

// Chat Support (will be detailed in separate file)
function openChat() {
    window.location.href = 'chat.html';
}
