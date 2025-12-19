// 2FA State Management
let twoFAEnabled = localStorage.getItem('2fa_enabled') === 'true' || false;
let currentMethod = 'authenticator';
let backupCodes = [];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateStatus();
});

// Update Status Display
function updateStatus() {
    const statusDisplay = document.getElementById('statusDisplay');
    const statusText = document.getElementById('statusText');
    const toggleButton = document.getElementById('toggleButton');
    const setupSection = document.getElementById('setupSection');
    const managementSection = document.getElementById('managementSection');

    if (twoFAEnabled) {
        statusDisplay.className = 'security-status enabled';
        statusText.textContent = 'Enabled ✓';
        toggleButton.textContent = 'Manage 2FA';
        toggleButton.className = 'btn btn-secondary';
        setupSection.style.display = 'none';
        managementSection.style.display = 'block';
    } else {
        statusDisplay.className = 'security-status disabled';
        statusText.textContent = 'Disabled';
        toggleButton.textContent = 'Enable 2FA';
        toggleButton.className = 'btn btn-primary';
        setupSection.style.display = 'none';
        managementSection.style.display = 'none';
    }
}

// Toggle 2FA
function toggle2FA() {
    if (twoFAEnabled) {
        // Show management section
        document.getElementById('managementSection').style.display = 'block';
    } else {
        // Show setup section
        document.getElementById('setupSection').style.display = 'block';
        document.getElementById('toggleButton').style.display = 'none';
    }
}

// Select Method
function selectMethod(method) {
    currentMethod = method;
    
    // Update UI
    document.querySelectorAll('.method-card').forEach(card => {
        card.classList.remove('active');
    });
    event.currentTarget.classList.add('active');
    
    // Show appropriate setup instructions
    if (method === 'authenticator') {
        document.getElementById('authenticatorMethod').style.display = 'block';
    } else {
        showNotification(`${method.toUpperCase()} method selected. In production, this would configure ${method} verification.`, 'success');
        
        // Simulate immediate verification for SMS/Email
        setTimeout(() => {
            generateBackupCodes();
            document.getElementById('authenticatorMethod').style.display = 'none';
            document.getElementById('backupCodesSection').style.display = 'block';
        }, 1500);
    }
}

// Move to Next Input
function moveToNext(current, nextFieldID) {
    if (current.value.length >= 1) {
        const nextField = document.getElementById(nextFieldID);
        if (nextField) {
            nextField.focus();
        }
    }
}

// Verify Code
function verifyCode() {
    const code1 = document.getElementById('code1').value;
    const code2 = document.getElementById('code2').value;
    const code3 = document.getElementById('code3').value;
    const code4 = document.getElementById('code4').value;
    const code5 = document.getElementById('code5').value;
    const code6 = document.getElementById('code6').value;
    
    const fullCode = code1 + code2 + code3 + code4 + code5 + code6;
    
    if (fullCode.length !== 6) {
        showNotification('Please enter all 6 digits', 'error');
        return;
    }
    
    // Simulate verification (in production, this would verify with server)
    showNotification('Verifying code...', 'success');
    
    setTimeout(() => {
        // Accept any 6-digit code for demo purposes
        showNotification('Code verified successfully! ✓', 'success');
        
        // Generate backup codes
        generateBackupCodes();
        
        // Show backup codes section
        document.getElementById('authenticatorMethod').style.display = 'none';
        document.getElementById('backupCodesSection').style.display = 'block';
    }, 1500);
}

// Generate Backup Codes
function generateBackupCodes() {
    backupCodes = [];
    for (let i = 0; i < 8; i++) {
        const code = Math.random().toString(36).substring(2, 10).toUpperCase();
        backupCodes.push(code);
    }
    
    const container = document.getElementById('backupCodesList');
    container.innerHTML = backupCodes.map(code => `
        <div class="backup-code">${code}</div>
    `).join('');
}

// Download Backup Codes
function downloadBackupCodes() {
    const content = `AI Smart School - 2FA Backup Codes
Generated: ${new Date().toLocaleString()}

IMPORTANT: Store these codes securely. Each code can only be used once.

${backupCodes.map((code, index) => `${index + 1}. ${code}`).join('\n')}

Keep these codes in a safe place!`;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `2fa-backup-codes-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    showNotification('Backup codes downloaded! 📥', 'success');
}

// Finish Setup
function finishSetup() {
    twoFAEnabled = true;
    localStorage.setItem('2fa_enabled', 'true');
    
    // Reset UI
    document.getElementById('setupSection').style.display = 'none';
    document.getElementById('backupCodesSection').style.display = 'none';
    document.getElementById('authenticatorMethod').style.display = 'block';
    document.getElementById('toggleButton').style.display = 'block';
    
    // Clear verification inputs
    for (let i = 1; i <= 6; i++) {
        document.getElementById(`code${i}`).value = '';
    }
    
    updateStatus();
    showNotification('Two-factor authentication enabled successfully! 🔐', 'success');
    
    // Show success animation
    confetti();
}

// Change Method
function changeMethod() {
    if (confirm('Are you sure you want to change your 2FA method? You will need to set it up again.')) {
        twoFAEnabled = false;
        localStorage.setItem('2fa_enabled', 'false');
        updateStatus();
        document.getElementById('setupSection').style.display = 'block';
        document.getElementById('managementSection').style.display = 'none';
        showNotification('Please set up your new 2FA method', 'success');
    }
}

// Regenerate Backup Codes
function regenerateBackupCodes() {
    if (confirm('Are you sure you want to regenerate backup codes? Your old codes will no longer work.')) {
        generateBackupCodes();
        
        // Show codes in modal
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 600px;">
                <div class="modal-header">
                    <h3>New Backup Codes</h3>
                    <button class="close-btn" onclick="this.closest('.modal').remove()">&times;</button>
                </div>
                <div class="modal-body">
                    <p style="color: #64748b; margin-bottom: 1rem;">Your new backup codes have been generated. Save these in a secure location:</p>
                    <div class="backup-codes">
                        ${backupCodes.map(code => `<div class="backup-code">${code}</div>`).join('')}
                    </div>
                    <button class="btn btn-primary" onclick="downloadBackupCodes(); this.closest('.modal').remove();" style="width: 100%; margin-top: 1rem;">
                        Download Codes
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        
        showNotification('Backup codes regenerated successfully!', 'success');
    }
}

// Disable 2FA
function disable2FA() {
    if (confirm('Are you sure you want to disable two-factor authentication? This will reduce your account security.')) {
        twoFAEnabled = false;
        localStorage.setItem('2fa_enabled', 'false');
        updateStatus();
        showNotification('Two-factor authentication has been disabled', 'error');
    }
}

// Notification Helper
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

// Simple confetti effect
function confetti() {
    const colors = ['#2563eb', '#7c3aed', '#10b981', '#f59e0b', '#ef4444'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}%;
                top: -10px;
                border-radius: 50%;
                animation: fall ${2 + Math.random() * 3}s linear;
                z-index: 10000;
            `;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 5000);
        }, i * 30);
    }
}

// Add fall animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
