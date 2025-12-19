// Sample Data
let studentsData = [
    { id: 'STU001', name: 'Emma Wilson', grade: 5, parent: 'John Wilson', contact: '+1-555-0101', status: 'active' },
    { id: 'STU002', name: 'Liam Chen', grade: 7, parent: 'Sarah Chen', contact: '+1-555-0102', status: 'active' },
    { id: 'STU003', name: 'Olivia Rodriguez', grade: 3, parent: 'Maria Rodriguez', contact: '+1-555-0103', status: 'active' },
    { id: 'STU004', name: 'Noah Patel', grade: 9, parent: 'Raj Patel', contact: '+1-555-0104', status: 'active' },
    { id: 'STU005', name: 'Ava Johnson', grade: 6, parent: 'Michael Johnson', contact: '+1-555-0105', status: 'active' },
    { id: 'STU006', name: 'Ethan Brown', grade: 4, parent: 'Lisa Brown', contact: '+1-555-0106', status: 'active' },
    { id: 'STU007', name: 'Sophia Lee', grade: 8, parent: 'David Lee', contact: '+1-555-0107', status: 'active' },
    { id: 'STU008', name: 'Mason Kim', grade: 2, parent: 'Anna Kim', contact: '+1-555-0108', status: 'active' },
    { id: 'STU009', name: 'Isabella Martinez', grade: 10, parent: 'Carlos Martinez', contact: '+1-555-0109', status: 'inactive' },
    { id: 'STU010', name: 'Lucas Anderson', grade: 1, parent: 'Emily Anderson', contact: '+1-555-0110', status: 'active' }
];

let facultyData = [
    { id: 'FAC001', name: 'Dr. James Smith', department: 'ai', specialization: 'Machine Learning', contact: 'james.smith@school.com', type: 'Full-Time' },
    { id: 'FAC002', name: 'Prof. Maria Garcia', department: 'math', specialization: 'Advanced Mathematics', contact: 'maria.garcia@school.com', type: 'Full-Time' },
    { id: 'FAC003', name: 'Dr. Robert Taylor', department: 'science', specialization: 'Physics', contact: 'robert.taylor@school.com', type: 'Full-Time' },
    { id: 'FAC004', name: 'Ms. Jennifer Davis', department: 'english', specialization: 'Literature', contact: 'jennifer.davis@school.com', type: 'Part-Time' },
    { id: 'FAC005', name: 'Dr. Michael Brown', department: 'ai', specialization: 'Computer Vision', contact: 'michael.brown@school.com', type: 'Full-Time' },
    { id: 'FAC006', name: 'Ms. Sarah Wilson', department: 'math', specialization: 'Algebra', contact: 'sarah.wilson@school.com', type: 'Full-Time' },
    { id: 'FAC007', name: 'Prof. David Lee', department: 'science', specialization: 'Chemistry', contact: 'david.lee@school.com', type: 'Full-Time' },
    { id: 'FAC008', name: 'Ms. Anna Martinez', department: 'ai', specialization: 'Robotics', contact: 'anna.martinez@school.com', type: 'Part-Time' }
];

let performanceData = [
    { student: 'Emma Wilson', grade: 5, subject: 'ai', score: 92, letterGrade: 'A', attendance: '95%' },
    { student: 'Liam Chen', grade: 7, subject: 'math', score: 88, letterGrade: 'B+', attendance: '98%' },
    { student: 'Olivia Rodriguez', grade: 3, subject: 'science', score: 95, letterGrade: 'A', attendance: '92%' },
    { student: 'Noah Patel', grade: 9, subject: 'ai', score: 97, letterGrade: 'A+', attendance: '100%' },
    { student: 'Ava Johnson', grade: 6, subject: 'english', score: 85, letterGrade: 'B', attendance: '94%' },
    { student: 'Ethan Brown', grade: 4, subject: 'math', score: 90, letterGrade: 'A-', attendance: '96%' },
    { student: 'Sophia Lee', grade: 8, subject: 'ai', score: 93, letterGrade: 'A', attendance: '97%' },
    { student: 'Mason Kim', grade: 2, subject: 'science', score: 87, letterGrade: 'B+', attendance: '91%' }
];

let financeData = [
    { id: 'TXN001', date: '2025-12-15', description: 'Student Tuition - December', category: 'Tuition Fees', amount: '$45,000', type: 'income', status: 'completed' },
    { id: 'TXN002', date: '2025-12-14', description: 'Faculty Salaries', category: 'Salaries', amount: '$85,000', type: 'expense', status: 'completed' },
    { id: 'TXN003', date: '2025-12-13', description: 'Equipment Purchase - AI Lab', category: 'Equipment', amount: '$12,500', type: 'expense', status: 'pending' },
    { id: 'TXN004', date: '2025-12-12', description: 'Building Maintenance', category: 'Maintenance', amount: '$3,200', type: 'expense', status: 'completed' },
    { id: 'TXN005', date: '2025-12-11', description: 'Grant - Technology Fund', category: 'Grant', amount: '$25,000', type: 'income', status: 'completed' },
    { id: 'TXN006', date: '2025-12-10', description: 'Utilities - November', category: 'Utilities', amount: '$4,800', type: 'expense', status: 'completed' },
    { id: 'TXN007', date: '2025-12-09', description: 'Book Orders', category: 'Supplies', amount: '$2,100', type: 'expense', status: 'pending' },
    { id: 'TXN008', date: '2025-12-08', description: 'Event Registration Fees', category: 'Events', amount: '$1,800', type: 'income', status: 'completed' }
];

let timetableData = [
    { period: 1, time: '08:00-08:45', grade: 5, subject: 'AI Fundamentals', teacher: 'Dr. James Smith', room: 'Lab-101' },
    { period: 2, time: '08:50-09:35', grade: 5, subject: 'Mathematics', teacher: 'Prof. Maria Garcia', room: 'Room-205' },
    { period: 3, time: '09:40-10:25', grade: 5, subject: 'Science', teacher: 'Dr. Robert Taylor', room: 'Lab-203' },
    { period: 4, time: '10:30-11:15', grade: 5, subject: 'English', teacher: 'Ms. Jennifer Davis', room: 'Room-108' },
    { period: 5, time: '11:20-12:05', grade: 5, subject: 'AI Lab Practice', teacher: 'Dr. Michael Brown', room: 'Lab-102' },
    { period: 6, time: '13:00-13:45', grade: 7, subject: 'Machine Learning', teacher: 'Dr. James Smith', room: 'Lab-101' },
    { period: 7, time: '13:50-14:35', grade: 7, subject: 'Advanced Math', teacher: 'Prof. Maria Garcia', room: 'Room-205' },
    { period: 8, time: '14:40-15:25', grade: 7, subject: 'Robotics', teacher: 'Ms. Anna Martinez', room: 'Lab-104' }
];

let communicationData = [
    { date: '2025-12-19', from: 'Principal Office', to: 'All Parents', subject: 'Winter Break Schedule', type: 'announcement', status: 'sent' },
    { date: '2025-12-18', from: 'John Wilson', to: 'Dr. James Smith', subject: 'Emma\'s Progress Inquiry', type: 'parent', status: 'read' },
    { date: '2025-12-17', from: 'Admin', to: 'All Staff', subject: 'Staff Meeting - Dec 20', type: 'staff', status: 'sent' },
    { date: '2025-12-16', from: 'Sarah Chen', to: 'Prof. Maria Garcia', subject: 'Math Homework Help', type: 'parent', status: 'replied' },
    { date: '2025-12-15', from: 'Admin', to: 'All Parents', subject: 'Parent-Teacher Conference', type: 'announcement', status: 'sent' },
    { date: '2025-12-14', from: 'Maria Rodriguez', to: 'Ms. Jennifer Davis', subject: 'Attendance Question', type: 'parent', status: 'pending' },
    { date: '2025-12-13', from: 'Admin', to: 'Faculty', subject: 'New Curriculum Guidelines', type: 'staff', status: 'read' },
    { date: '2025-12-12', from: 'Raj Patel', to: 'Dr. Michael Brown', subject: 'AI Project Submission', type: 'parent', status: 'replied' }
];

// Tab Switching
function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(tabName + '-tab').classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
}

// Populate Tables
function populateStudentsTable(data = studentsData) {
    const tbody = document.getElementById('studentsTableBody');
    tbody.innerHTML = '';
    
    data.forEach(student => {
        const statusClass = student.status === 'active' ? 'badge-success' : 'badge-danger';
        const row = `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>Grade ${student.grade}</td>
                <td>${student.parent}</td>
                <td>${student.contact}</td>
                <td><span class="badge ${statusClass}">${student.status.toUpperCase()}</span></td>
                <td class="action-buttons">
                    <button class="btn-secondary" onclick="editRecord('student', '${student.id}')">Edit</button>
                    <button class="btn-danger" onclick="deleteRecord('student', '${student.id}')">Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function populateFacultyTable(data = facultyData) {
    const tbody = document.getElementById('facultyTableBody');
    tbody.innerHTML = '';
    
    data.forEach(faculty => {
        const typeClass = faculty.type === 'Full-Time' ? 'badge-success' : 'badge-info';
        const row = `
            <tr>
                <td>${faculty.id}</td>
                <td>${faculty.name}</td>
                <td>${faculty.department.toUpperCase()}</td>
                <td>${faculty.specialization}</td>
                <td>${faculty.contact}</td>
                <td><span class="badge ${typeClass}">${faculty.type}</span></td>
                <td class="action-buttons">
                    <button class="btn-secondary" onclick="editRecord('faculty', '${faculty.id}')">Edit</button>
                    <button class="btn-danger" onclick="deleteRecord('faculty', '${faculty.id}')">Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function populatePerformanceTable(data = performanceData) {
    const tbody = document.getElementById('performanceTableBody');
    tbody.innerHTML = '';
    
    data.forEach(perf => {
        const gradeClass = perf.score >= 90 ? 'badge-success' : perf.score >= 80 ? 'badge-info' : 'badge-warning';
        const row = `
            <tr>
                <td>${perf.student}</td>
                <td>Grade ${perf.grade}</td>
                <td>${perf.subject.toUpperCase()}</td>
                <td>${perf.score}%</td>
                <td><span class="badge ${gradeClass}">${perf.letterGrade}</span></td>
                <td>${perf.attendance}</td>
                <td class="action-buttons">
                    <button class="btn-secondary" onclick="viewDetails('performance', '${perf.student}')">View</button>
                    <button class="btn-secondary" onclick="editRecord('performance', '${perf.student}')">Edit</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function populateFinanceTable(data = financeData) {
    const tbody = document.getElementById('financeTableBody');
    tbody.innerHTML = '';
    
    data.forEach(txn => {
        const statusClass = txn.status === 'completed' ? 'badge-success' : 'badge-warning';
        const amountClass = txn.type === 'income' ? 'color: var(--success-color); font-weight: 600;' : 'color: #ef4444; font-weight: 600;';
        const row = `
            <tr>
                <td>${txn.id}</td>
                <td>${txn.date}</td>
                <td>${txn.description}</td>
                <td>${txn.category}</td>
                <td style="${amountClass}">${txn.amount}</td>
                <td><span class="badge ${statusClass}">${txn.status.toUpperCase()}</span></td>
                <td class="action-buttons">
                    <button class="btn-secondary" onclick="viewDetails('finance', '${txn.id}')">View</button>
                    <button class="btn-secondary" onclick="editRecord('finance', '${txn.id}')">Edit</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function populateTimetableTable(data = timetableData) {
    const tbody = document.getElementById('timetableTableBody');
    tbody.innerHTML = '';
    
    data.forEach(slot => {
        const row = `
            <tr>
                <td>Period ${slot.period}</td>
                <td>${slot.time}</td>
                <td>Grade ${slot.grade}</td>
                <td>${slot.subject}</td>
                <td>${slot.teacher}</td>
                <td>${slot.room}</td>
                <td class="action-buttons">
                    <button class="btn-secondary" onclick="editRecord('timetable', ${slot.period})">Edit</button>
                    <button class="btn-danger" onclick="deleteRecord('timetable', ${slot.period})">Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function populateCommunicationTable(data = communicationData) {
    const tbody = document.getElementById('communicationTableBody');
    tbody.innerHTML = '';
    
    data.forEach(msg => {
        const statusClass = msg.status === 'sent' ? 'badge-info' : msg.status === 'read' ? 'badge-success' : msg.status === 'replied' ? 'badge-success' : 'badge-warning';
        const row = `
            <tr>
                <td>${msg.date}</td>
                <td>${msg.from}</td>
                <td>${msg.to}</td>
                <td>${msg.subject}</td>
                <td><span class="badge badge-info">${msg.type.toUpperCase()}</span></td>
                <td><span class="badge ${statusClass}">${msg.status.toUpperCase()}</span></td>
                <td class="action-buttons">
                    <button class="btn-secondary" onclick="viewDetails('communication', '${msg.subject}')">View</button>
                    <button class="btn-danger" onclick="deleteRecord('communication', '${msg.subject}')">Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// Modal Functions
function openModal(type) {
    const modalContainer = document.getElementById('modalContainer');
    let modalContent = '';
    
    switch(type) {
        case 'student':
            modalContent = `
                <div class="modal active" id="studentModal">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h3>Add New Student</h3>
                            <button class="close-btn" onclick="closeModal('studentModal')">&times;</button>
                        </div>
                        <div class="modal-body">
                            <form id="studentForm">
                                <div class="form-row">
                                    <div class="form-group">
                                        <label>Student ID</label>
                                        <input type="text" class="form-control" placeholder="STU001" required>
                                    </div>
                                    <div class="form-group">
                                        <label>Full Name</label>
                                        <input type="text" class="form-control" placeholder="John Doe" required>
                                    </div>
                                </div>
                                <div class="form-row">
                                    <div class="form-group">
                                        <label>Grade</label>
                                        <select class="form-control" required>
                                            <option value="">Select Grade</option>
                                            <option value="1">Grade 1</option>
                                            <option value="2">Grade 2</option>
                                            <option value="3">Grade 3</option>
                                            <option value="4">Grade 4</option>
                                            <option value="5">Grade 5</option>
                                            <option value="6">Grade 6</option>
                                            <option value="7">Grade 7</option>
                                            <option value="8">Grade 8</option>
                                            <option value="9">Grade 9</option>
                                            <option value="10">Grade 10</option>
                                            <option value="11">Grade 11</option>
                                            <option value="12">Grade 12</option>
                                        </select>
                                    </div>
                                    <div class="form-group">
                                        <label>Date of Birth</label>
                                        <input type="date" class="form-control" required>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label>Parent/Guardian Name</label>
                                    <input type="text" class="form-control" placeholder="Jane Doe" required>
                                </div>
                                <div class="form-row">
                                    <div class="form-group">
                                        <label>Contact Number</label>
                                        <input type="tel" class="form-control" placeholder="+1-555-0100" required>
                                    </div>
                                    <div class="form-group">
                                        <label>Email</label>
                                        <input type="email" class="form-control" placeholder="parent@email.com" required>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label>Address</label>
                                    <textarea class="form-control" rows="2" placeholder="Full address"></textarea>
                                </div>
                            </form>
                        </div>
                        <div class="modal-footer">
                            <button class="btn-secondary" onclick="closeModal('studentModal')">Cancel</button>
                            <button class="btn-primary" onclick="submitForm('student')">Add Student</button>
                        </div>
                    </div>
                </div>
            `;
            break;
        case 'faculty':
            modalContent = `
                <div class="modal active" id="facultyModal">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h3>Add New Faculty Member</h3>
                            <button class="close-btn" onclick="closeModal('facultyModal')">&times;</button>
                        </div>
                        <div class="modal-body">
                            <form id="facultyForm">
                                <div class="form-row">
                                    <div class="form-group">
                                        <label>Employee ID</label>
                                        <input type="text" class="form-control" placeholder="FAC001" required>
                                    </div>
                                    <div class="form-group">
                                        <label>Full Name</label>
                                        <input type="text" class="form-control" placeholder="Dr. John Smith" required>
                                    </div>
                                </div>
                                <div class="form-row">
                                    <div class="form-group">
                                        <label>Department</label>
                                        <select class="form-control" required>
                                            <option value="">Select Department</option>
                                            <option value="ai">AI & Technology</option>
                                            <option value="math">Mathematics</option>
                                            <option value="science">Science</option>
                                            <option value="english">English</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                    <div class="form-group">
                                        <label>Specialization</label>
                                        <input type="text" class="form-control" placeholder="Machine Learning" required>
                                    </div>
                                </div>
                                <div class="form-row">
                                    <div class="form-group">
                                        <label>Employment Type</label>
                                        <select class="form-control" required>
                                            <option value="">Select Type</option>
                                            <option value="full-time">Full-Time</option>
                                            <option value="part-time">Part-Time</option>
                                        </select>
                                    </div>
                                    <div class="form-group">
                                        <label>Joining Date</label>
                                        <input type="date" class="form-control" required>
                                    </div>
                                </div>
                                <div class="form-row">
                                    <div class="form-group">
                                        <label>Contact Number</label>
                                        <input type="tel" class="form-control" placeholder="+1-555-0100" required>
                                    </div>
                                    <div class="form-group">
                                        <label>Email</label>
                                        <input type="email" class="form-control" placeholder="faculty@school.com" required>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label>Qualifications</label>
                                    <textarea class="form-control" rows="2" placeholder="PhD in Computer Science, MIT"></textarea>
                                </div>
                            </form>
                        </div>
                        <div class="modal-footer">
                            <button class="btn-secondary" onclick="closeModal('facultyModal')">Cancel</button>
                            <button class="btn-primary" onclick="submitForm('faculty')">Add Faculty</button>
                        </div>
                    </div>
                </div>
            `;
            break;
        case 'performance':
            modalContent = `
                <div class="modal active" id="performanceModal">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h3>Add Performance Record</h3>
                            <button class="close-btn" onclick="closeModal('performanceModal')">&times;</button>
                        </div>
                        <div class="modal-body">
                            <form id="performanceForm">
                                <div class="form-group">
                                    <label>Select Student</label>
                                    <select class="form-control" required>
                                        <option value="">Choose Student</option>
                                        <option value="STU001">Emma Wilson</option>
                                        <option value="STU002">Liam Chen</option>
                                        <option value="STU003">Olivia Rodriguez</option>
                                    </select>
                                </div>
                                <div class="form-row">
                                    <div class="form-group">
                                        <label>Subject</label>
                                        <select class="form-control" required>
                                            <option value="">Select Subject</option>
                                            <option value="ai">AI & Machine Learning</option>
                                            <option value="math">Mathematics</option>
                                            <option value="science">Science</option>
                                            <option value="english">English</option>
                                        </select>
                                    </div>
                                    <div class="form-group">
                                        <label>Assessment Type</label>
                                        <select class="form-control" required>
                                            <option value="">Select Type</option>
                                            <option value="test">Test</option>
                                            <option value="quiz">Quiz</option>
                                            <option value="project">Project</option>
                                            <option value="exam">Final Exam</option>
                                        </select>
                                    </div>
                                </div>
                                <div class="form-row">
                                    <div class="form-group">
                                        <label>Score (%)</label>
                                        <input type="number" class="form-control" min="0" max="100" placeholder="85" required>
                                    </div>
                                    <div class="form-group">
                                        <label>Date</label>
                                        <input type="date" class="form-control" required>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label>Comments</label>
                                    <textarea class="form-control" rows="3" placeholder="Additional notes about performance..."></textarea>
                                </div>
                            </form>
                        </div>
                        <div class="modal-footer">
                            <button class="btn-secondary" onclick="closeModal('performanceModal')">Cancel</button>
                            <button class="btn-primary" onclick="submitForm('performance')">Add Record</button>
                        </div>
                    </div>
                </div>
            `;
            break;
        case 'finance':
            modalContent = `
                <div class="modal active" id="financeModal">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h3>Add Financial Transaction</h3>
                            <button class="close-btn" onclick="closeModal('financeModal')">&times;</button>
                        </div>
                        <div class="modal-body">
                            <form id="financeForm">
                                <div class="form-row">
                                    <div class="form-group">
                                        <label>Transaction Type</label>
                                        <select class="form-control" required>
                                            <option value="">Select Type</option>
                                            <option value="income">Income</option>
                                            <option value="expense">Expense</option>
                                        </select>
                                    </div>
                                    <div class="form-group">
                                        <label>Category</label>
                                        <select class="form-control" required>
                                            <option value="">Select Category</option>
                                            <option value="tuition">Tuition Fees</option>
                                            <option value="salary">Salaries</option>
                                            <option value="equipment">Equipment</option>
                                            <option value="maintenance">Maintenance</option>
                                            <option value="utilities">Utilities</option>
                                            <option value="supplies">Supplies</option>
                                        </select>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label>Description</label>
                                    <input type="text" class="form-control" placeholder="Transaction description" required>
                                </div>
                                <div class="form-row">
                                    <div class="form-group">
                                        <label>Amount ($)</label>
                                        <input type="number" class="form-control" step="0.01" placeholder="1000.00" required>
                                    </div>
                                    <div class="form-group">
                                        <label>Date</label>
                                        <input type="date" class="form-control" required>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label>Payment Method</label>
                                    <select class="form-control" required>
                                        <option value="">Select Method</option>
                                        <option value="bank">Bank Transfer</option>
                                        <option value="check">Check</option>
                                        <option value="cash">Cash</option>
                                        <option value="card">Card</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label>Notes</label>
                                    <textarea class="form-control" rows="2" placeholder="Additional notes..."></textarea>
                                </div>
                            </form>
                        </div>
                        <div class="modal-footer">
                            <button class="btn-secondary" onclick="closeModal('financeModal')">Cancel</button>
                            <button class="btn-primary" onclick="submitForm('finance')">Add Transaction</button>
                        </div>
                    </div>
                </div>
            `;
            break;
        case 'timetable':
            modalContent = `
                <div class="modal active" id="timetableModal">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h3>Add Class Schedule</h3>
                            <button class="close-btn" onclick="closeModal('timetableModal')">&times;</button>
                        </div>
                        <div class="modal-body">
                            <form id="timetableForm">
                                <div class="form-row">
                                    <div class="form-group">
                                        <label>Day</label>
                                        <select class="form-control" required>
                                            <option value="">Select Day</option>
                                            <option value="monday">Monday</option>
                                            <option value="tuesday">Tuesday</option>
                                            <option value="wednesday">Wednesday</option>
                                            <option value="thursday">Thursday</option>
                                            <option value="friday">Friday</option>
                                        </select>
                                    </div>
                                    <div class="form-group">
                                        <label>Period</label>
                                        <select class="form-control" required>
                                            <option value="">Select Period</option>
                                            <option value="1">Period 1 (08:00-08:45)</option>
                                            <option value="2">Period 2 (08:50-09:35)</option>
                                            <option value="3">Period 3 (09:40-10:25)</option>
                                            <option value="4">Period 4 (10:30-11:15)</option>
                                            <option value="5">Period 5 (11:20-12:05)</option>
                                            <option value="6">Period 6 (13:00-13:45)</option>
                                            <option value="7">Period 7 (13:50-14:35)</option>
                                            <option value="8">Period 8 (14:40-15:25)</option>
                                        </select>
                                    </div>
                                </div>
                                <div class="form-row">
                                    <div class="form-group">
                                        <label>Grade</label>
                                        <select class="form-control" required>
                                            <option value="">Select Grade</option>
                                            <option value="1">Grade 1</option>
                                            <option value="2">Grade 2</option>
                                            <option value="3">Grade 3</option>
                                            <option value="4">Grade 4</option>
                                            <option value="5">Grade 5</option>
                                        </select>
                                    </div>
                                    <div class="form-group">
                                        <label>Subject</label>
                                        <input type="text" class="form-control" placeholder="AI Fundamentals" required>
                                    </div>
                                </div>
                                <div class="form-row">
                                    <div class="form-group">
                                        <label>Teacher</label>
                                        <select class="form-control" required>
                                            <option value="">Select Teacher</option>
                                            <option value="FAC001">Dr. James Smith</option>
                                            <option value="FAC002">Prof. Maria Garcia</option>
                                            <option value="FAC003">Dr. Robert Taylor</option>
                                            <option value="FAC004">Ms. Jennifer Davis</option>
                                        </select>
                                    </div>
                                    <div class="form-group">
                                        <label>Room</label>
                                        <input type="text" class="form-control" placeholder="Lab-101" required>
                                    </div>
                                </div>
                            </form>
                        </div>
                        <div class="modal-footer">
                            <button class="btn-secondary" onclick="closeModal('timetableModal')">Cancel</button>
                            <button class="btn-primary" onclick="submitForm('timetable')">Add Schedule</button>
                        </div>
                    </div>
                </div>
            `;
            break;
        case 'communication':
            modalContent = `
                <div class="modal active" id="communicationModal">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h3>Send Message</h3>
                            <button class="close-btn" onclick="closeModal('communicationModal')">&times;</button>
                        </div>
                        <div class="modal-body">
                            <form id="communicationForm">
                                <div class="form-row">
                                    <div class="form-group">
                                        <label>Message Type</label>
                                        <select class="form-control" required>
                                            <option value="">Select Type</option>
                                            <option value="announcement">Announcement</option>
                                            <option value="parent">Parent Message</option>
                                            <option value="staff">Staff Message</option>
                                        </select>
                                    </div>
                                    <div class="form-group">
                                        <label>Priority</label>
                                        <select class="form-control" required>
                                            <option value="normal">Normal</option>
                                            <option value="high">High</option>
                                            <option value="urgent">Urgent</option>
                                        </select>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label>Recipient(s)</label>
                                    <select class="form-control" required>
                                        <option value="">Select Recipient</option>
                                        <option value="all-parents">All Parents</option>
                                        <option value="all-staff">All Staff</option>
                                        <option value="all-students">All Students</option>
                                        <option value="specific">Specific Person</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label>Subject</label>
                                    <input type="text" class="form-control" placeholder="Message subject" required>
                                </div>
                                <div class="form-group">
                                    <label>Message</label>
                                    <textarea class="form-control" rows="5" placeholder="Type your message here..." required></textarea>
                                </div>
                                <div class="form-group">
                                    <label>
                                        <input type="checkbox"> Send email notification
                                    </label>
                                </div>
                            </form>
                        </div>
                        <div class="modal-footer">
                            <button class="btn-secondary" onclick="closeModal('communicationModal')">Cancel</button>
                            <button class="btn-primary" onclick="submitForm('communication')">Send Message</button>
                        </div>
                    </div>
                </div>
            `;
            break;
    }
    
    modalContainer.innerHTML = modalContent;
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            document.getElementById('modalContainer').innerHTML = '';
        }, 300);
    }
}

function submitForm(type) {
    alert(`${type.charAt(0).toUpperCase() + type.slice(1)} record added successfully!`);
    closeModal(type + 'Modal');
    // Reload the respective table
    switch(type) {
        case 'student':
            populateStudentsTable();
            break;
        case 'faculty':
            populateFacultyTable();
            break;
        case 'performance':
            populatePerformanceTable();
            break;
        case 'finance':
            populateFinanceTable();
            break;
        case 'timetable':
            populateTimetableTable();
            break;
        case 'communication':
            populateCommunicationTable();
            break;
    }
}

function editRecord(type, id) {
    alert(`Edit ${type} record: ${id}`);
    // Implementation for editing would go here
}

function deleteRecord(type, id) {
    if (confirm(`Are you sure you want to delete this ${type} record?`)) {
        alert(`${type} record ${id} deleted successfully!`);
        // Implementation for deletion would go here
    }
}

function viewDetails(type, id) {
    alert(`Viewing details for ${type}: ${id}`);
    // Implementation for viewing details would go here
}

// Search and Filter Functions
document.addEventListener('DOMContentLoaded', function() {
    // Populate all tables initially
    populateStudentsTable();
    populateFacultyTable();
    populatePerformanceTable();
    populateFinanceTable();
    populateTimetableTable();
    populateCommunicationTable();
    
    // Add search functionality
    const studentSearch = document.getElementById('studentSearch');
    if (studentSearch) {
        studentSearch.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const filtered = studentsData.filter(student => 
                student.name.toLowerCase().includes(searchTerm) ||
                student.id.toLowerCase().includes(searchTerm) ||
                student.parent.toLowerCase().includes(searchTerm)
            );
            populateStudentsTable(filtered);
        });
    }
    
    const facultySearch = document.getElementById('facultySearch');
    if (facultySearch) {
        facultySearch.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const filtered = facultyData.filter(faculty => 
                faculty.name.toLowerCase().includes(searchTerm) ||
                faculty.id.toLowerCase().includes(searchTerm) ||
                faculty.specialization.toLowerCase().includes(searchTerm)
            );
            populateFacultyTable(filtered);
        });
    }
    
    // Grade filter for students
    const gradeFilter = document.getElementById('gradeFilter');
    if (gradeFilter) {
        gradeFilter.addEventListener('change', function(e) {
            if (e.target.value === '') {
                populateStudentsTable();
            } else {
                const filtered = studentsData.filter(student => 
                    student.grade == e.target.value
                );
                populateStudentsTable(filtered);
            }
        });
    }
    
    // Status filter for students
    const statusFilter = document.getElementById('statusFilter');
    if (statusFilter) {
        statusFilter.addEventListener('change', function(e) {
            if (e.target.value === '') {
                populateStudentsTable();
            } else {
                const filtered = studentsData.filter(student => 
                    student.status === e.target.value
                );
                populateStudentsTable(filtered);
            }
        });
    }
});
