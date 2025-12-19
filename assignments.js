// Assignment Data
let assignmentsData = [
    {
        id: 1,
        title: 'Introduction to AI and Machine Learning',
        subject: 'AI Fundamentals',
        grade: 9,
        dueDate: '2025-01-15',
        createdDate: '2024-12-01',
        status: 'pending',
        description: 'Write a comprehensive report on the basics of AI and its applications in everyday life.',
        maxScore: 100,
        submissions: []
    },
    {
        id: 2,
        title: 'Neural Networks Project',
        subject: 'Machine Learning',
        grade: 11,
        dueDate: '2025-01-20',
        createdDate: '2024-12-05',
        status: 'submitted',
        description: 'Build a simple neural network using Python and document your findings.',
        maxScore: 150,
        submissions: [
            { student: 'Emma Wilson', file: 'neural_network_project.pdf', submittedDate: '2025-01-10', score: null }
        ]
    },
    {
        id: 3,
        title: 'Data Analysis Assignment',
        subject: 'AI Fundamentals',
        grade: 10,
        dueDate: '2025-01-12',
        createdDate: '2024-11-28',
        status: 'graded',
        description: 'Analyze the provided dataset and create visualizations.',
        maxScore: 100,
        submissions: [
            { student: 'Liam Chen', file: 'data_analysis.xlsx', submittedDate: '2025-01-10', score: 92 }
        ]
    },
    {
        id: 4,
        title: 'AI Ethics Essay',
        subject: 'AI Fundamentals',
        grade: 12,
        dueDate: '2024-12-20',
        createdDate: '2024-12-01',
        status: 'overdue',
        description: 'Discuss the ethical implications of AI in society.',
        maxScore: 100,
        submissions: []
    },
    {
        id: 5,
        title: 'Computer Vision Project',
        subject: 'Machine Learning',
        grade: 12,
        dueDate: '2025-01-25',
        createdDate: '2024-12-10',
        status: 'pending',
        description: 'Implement a basic image classification model.',
        maxScore: 200,
        submissions: []
    },
    {
        id: 6,
        title: 'AI Mathematics Quiz',
        subject: 'Mathematics',
        grade: 9,
        dueDate: '2025-01-18',
        createdDate: '2024-12-08',
        status: 'pending',
        description: 'Complete the mathematics problems related to AI algorithms.',
        maxScore: 50,
        submissions: []
    }
];

// Render Assignments
function renderAssignments(assignments = assignmentsData) {
    const container = document.getElementById('assignmentsList');
    
    if (assignments.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: #64748b;">
                <p style="font-size: 1.2rem;">No assignments found</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = assignments.map(assignment => {
        const dueDate = new Date(assignment.dueDate);
        const today = new Date();
        const daysUntilDue = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
        
        return `
            <div class="assignment-card">
                <div class="assignment-header">
                    <div>
                        <div class="assignment-title">${assignment.title}</div>
                        <div style="color: #64748b; margin-top: 0.5rem;">Grade ${assignment.grade} • ${assignment.subject}</div>
                    </div>
                    <div class="assignment-status status-${assignment.status}">
                        ${assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
                    </div>
                </div>
                
                <div style="margin-bottom: 1rem; color: #475569;">
                    ${assignment.description}
                </div>
                
                <div class="assignment-info">
                    <div class="info-item">
                        <span>📅</span>
                        <span>Due: ${dueDate.toLocaleDateString()} ${daysUntilDue >= 0 ? `(${daysUntilDue} days)` : '(Overdue)'}</span>
                    </div>
                    <div class="info-item">
                        <span>📊</span>
                        <span>Max Score: ${assignment.maxScore}</span>
                    </div>
                    <div class="info-item">
                        <span>📝</span>
                        <span>Submissions: ${assignment.submissions.length}</span>
                    </div>
                </div>
                
                <div class="assignment-actions">
                    ${assignment.status === 'pending' ? `
                        <button class="btn btn-primary" onclick="submitAssignment(${assignment.id})">Submit Assignment</button>
                    ` : ''}
                    ${assignment.status === 'submitted' ? `
                        <button class="btn btn-secondary" onclick="viewSubmission(${assignment.id})">View Submission</button>
                    ` : ''}
                    ${assignment.status === 'graded' ? `
                        <button class="btn btn-primary" onclick="viewGrade(${assignment.id})">View Grade: ${assignment.submissions[0]?.score}/${assignment.maxScore}</button>
                    ` : ''}
                    <button class="btn btn-secondary" onclick="viewDetails(${assignment.id})">View Details</button>
                </div>
            </div>
        `;
    }).join('');
}

// Filter Assignments
function filterAssignments() {
    const gradeFilter = document.getElementById('gradeFilter').value;
    const subjectFilter = document.getElementById('subjectFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;
    
    let filtered = assignmentsData;
    
    if (gradeFilter) {
        filtered = filtered.filter(a => a.grade.toString() === gradeFilter);
    }
    
    if (subjectFilter) {
        filtered = filtered.filter(a => a.subject === subjectFilter);
    }
    
    if (statusFilter) {
        filtered = filtered.filter(a => a.status === statusFilter);
    }
    
    renderAssignments(filtered);
}

// Submit Assignment
function submitAssignment(assignmentId) {
    const assignment = assignmentsData.find(a => a.id === assignmentId);
    
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 700px;">
            <div class="modal-header">
                <h3>Submit Assignment</h3>
                <button class="close-btn" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <h4 style="margin-bottom: 1rem;">${assignment.title}</h4>
                <p style="color: #64748b; margin-bottom: 2rem;">${assignment.description}</p>
                
                <div class="upload-area" id="uploadArea" onclick="document.getElementById('assignmentFile').click()">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">📤</div>
                    <h4>Drop files here or click to upload</h4>
                    <p style="color: #64748b; margin-top: 0.5rem;">Supported formats: PDF, DOC, DOCX, PPT, PPTX, ZIP</p>
                </div>
                <input type="file" id="assignmentFile" style="display: none;" multiple onchange="handleAssignmentFiles(event)">
                
                <div id="filesList" class="file-list"></div>
                
                <div style="margin-top: 1.5rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Comments (Optional):</label>
                    <textarea id="submissionComments" rows="4" style="width: 100%; padding: 1rem; border: 2px solid #e2e8f0; border-radius: 8px; font-family: inherit;" placeholder="Add any additional comments about your submission..."></textarea>
                </div>
                
                <button class="btn btn-primary" onclick="finalizeSubmission(${assignmentId})" style="width: 100%; margin-top: 1.5rem; padding: 1rem; font-size: 1.1rem;">Submit Assignment</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Drag and drop functionality
    const uploadArea = modal.querySelector('#uploadArea');
    
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        const files = e.dataTransfer.files;
        displayFiles(files);
    });
}

let uploadedFiles = [];

function handleAssignmentFiles(event) {
    const files = event.target.files;
    displayFiles(files);
}

function displayFiles(files) {
    uploadedFiles = Array.from(files);
    const filesList = document.getElementById('filesList');
    
    filesList.innerHTML = uploadedFiles.map((file, index) => `
        <div class="file-item">
            <div style="display: flex; align-items: center; gap: 0.5rem;">
                <span style="font-size: 1.5rem;">${getFileIcon(file.name)}</span>
                <div>
                    <div style="font-weight: 600;">${file.name}</div>
                    <div style="font-size: 0.85rem; color: #64748b;">${formatFileSize(file.size)}</div>
                </div>
            </div>
            <button onclick="removeFile(${index})" style="background: none; border: none; color: #ef4444; cursor: pointer; font-size: 1.2rem;">✕</button>
        </div>
    `).join('');
}

function removeFile(index) {
    uploadedFiles.splice(index, 1);
    displayFiles(uploadedFiles);
}

function getFileIcon(filename) {
    const ext = filename.split('.').pop().toLowerCase();
    const icons = {
        'pdf': '📄',
        'doc': '📝',
        'docx': '📝',
        'ppt': '📊',
        'pptx': '📊',
        'zip': '📦',
        'txt': '📃'
    };
    return icons[ext] || '📎';
}

function formatFileSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
}

function finalizeSubmission(assignmentId) {
    if (uploadedFiles.length === 0) {
        alert('Please upload at least one file before submitting.');
        return;
    }
    
    const comments = document.getElementById('submissionComments').value;
    const assignment = assignmentsData.find(a => a.id === assignmentId);
    
    // Simulate submission
    assignment.status = 'submitted';
    assignment.submissions.push({
        student: 'Current Student',
        files: uploadedFiles.map(f => f.name),
        submittedDate: new Date().toISOString(),
        comments: comments,
        score: null
    });
    
    // Close modal
    document.querySelector('.modal').remove();
    
    // Show success message
    showNotification('Assignment submitted successfully! 🎉', 'success');
    
    // Refresh list
    renderAssignments();
    
    // Reset files
    uploadedFiles = [];
}

function viewSubmission(assignmentId) {
    const assignment = assignmentsData.find(a => a.id === assignmentId);
    const submission = assignment.submissions[0];
    
    alert(`Submission Details:\n\nStudent: ${submission.student}\nFiles: ${submission.files || submission.file}\nSubmitted: ${new Date(submission.submittedDate).toLocaleString()}\n\nStatus: Waiting for grading`);
}

function viewGrade(assignmentId) {
    const assignment = assignmentsData.find(a => a.id === assignmentId);
    const submission = assignment.submissions[0];
    
    alert(`Grade Details:\n\nAssignment: ${assignment.title}\nScore: ${submission.score}/${assignment.maxScore}\nPercentage: ${((submission.score/assignment.maxScore) * 100).toFixed(2)}%\n\nGreat work!`);
}

function viewDetails(assignmentId) {
    const assignment = assignmentsData.find(a => a.id === assignmentId);
    
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 600px;">
            <div class="modal-header">
                <h3>Assignment Details</h3>
                <button class="close-btn" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <h4 style="color: var(--primary-color); margin-bottom: 1rem;">${assignment.title}</h4>
                
                <div style="margin-bottom: 1rem;">
                    <strong>Subject:</strong> ${assignment.subject}<br>
                    <strong>Grade:</strong> ${assignment.grade}<br>
                    <strong>Created:</strong> ${new Date(assignment.createdDate).toLocaleDateString()}<br>
                    <strong>Due Date:</strong> ${new Date(assignment.dueDate).toLocaleDateString()}<br>
                    <strong>Max Score:</strong> ${assignment.maxScore} points
                </div>
                
                <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
                    <strong>Description:</strong><br>
                    ${assignment.description}
                </div>
                
                <div style="background: #eff6ff; padding: 1rem; border-radius: 8px;">
                    <strong>Submissions:</strong> ${assignment.submissions.length}<br>
                    ${assignment.submissions.length > 0 ? `
                        <div style="margin-top: 0.5rem;">
                            Latest: ${assignment.submissions[0].student} - ${new Date(assignment.submissions[0].submittedDate).toLocaleString()}
                        </div>
                    ` : 'No submissions yet'}
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function createAssignment() {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 700px;">
            <div class="modal-header">
                <h3>Create New Assignment</h3>
                <button class="close-btn" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <div style="margin-bottom: 1rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Assignment Title:</label>
                    <input type="text" id="newTitle" style="width: 100%; padding: 0.75rem; border: 2px solid #e2e8f0; border-radius: 8px;" placeholder="Enter assignment title">
                </div>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                    <div>
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Subject:</label>
                        <select id="newSubject" style="width: 100%; padding: 0.75rem; border: 2px solid #e2e8f0; border-radius: 8px;">
                            <option>AI Fundamentals</option>
                            <option>Machine Learning</option>
                            <option>Mathematics</option>
                            <option>Science</option>
                        </select>
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Grade:</label>
                        <select id="newGrade" style="width: 100%; padding: 0.75rem; border: 2px solid #e2e8f0; border-radius: 8px;">
                            ${Array.from({length: 12}, (_, i) => `<option value="${i+1}">Grade ${i+1}</option>`).join('')}
                        </select>
                    </div>
                </div>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                    <div>
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Due Date:</label>
                        <input type="date" id="newDueDate" style="width: 100%; padding: 0.75rem; border: 2px solid #e2e8f0; border-radius: 8px;">
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Max Score:</label>
                        <input type="number" id="newMaxScore" value="100" style="width: 100%; padding: 0.75rem; border: 2px solid #e2e8f0; border-radius: 8px;">
                    </div>
                </div>
                
                <div style="margin-bottom: 1rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Description:</label>
                    <textarea id="newDescription" rows="4" style="width: 100%; padding: 0.75rem; border: 2px solid #e2e8f0; border-radius: 8px;" placeholder="Enter assignment description"></textarea>
                </div>
                
                <button class="btn btn-primary" onclick="saveNewAssignment()" style="width: 100%; padding: 1rem; font-size: 1.1rem;">Create Assignment</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function saveNewAssignment() {
    const newAssignment = {
        id: assignmentsData.length + 1,
        title: document.getElementById('newTitle').value,
        subject: document.getElementById('newSubject').value,
        grade: parseInt(document.getElementById('newGrade').value),
        dueDate: document.getElementById('newDueDate').value,
        createdDate: new Date().toISOString().split('T')[0],
        status: 'pending',
        description: document.getElementById('newDescription').value,
        maxScore: parseInt(document.getElementById('newMaxScore').value),
        submissions: []
    };
    
    if (!newAssignment.title || !newAssignment.dueDate || !newAssignment.description) {
        alert('Please fill in all required fields.');
        return;
    }
    
    assignmentsData.unshift(newAssignment);
    document.querySelector('.modal').remove();
    showNotification('Assignment created successfully! ✅', 'success');
    renderAssignments();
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

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderAssignments();
});
