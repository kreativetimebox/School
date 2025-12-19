// Report Type Selection
function selectReportType(type) {
    // Remove active class from all items
    document.querySelectorAll('.report-type-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Add active class to clicked item
    event.target.closest('.report-type-item').classList.add('active');
    
    // Hide all report templates
    document.querySelectorAll('.report-template').forEach(template => {
        template.classList.remove('active');
    });
    
    // Show selected report template
    document.getElementById(type + '-report').classList.add('active');
}

// Generate Report
function generateReport(type) {
    const previewId = type === 'ai-progress' ? 'aiProgressReportPreview' : 
                     type === 'academic' ? 'academicReportPreview' :
                     type === 'attendance' ? 'attendanceReportPreview' :
                     type === 'faculty' ? 'facultyReportPreview' :
                     type === 'financial' ? 'financialReportPreview' :
                     type === 'custom' ? 'customReportPreview' : 'studentReportPreview';
    
    const preview = document.getElementById(previewId);
    
    // Show loading state
    preview.innerHTML = '<div style="text-align: center; padding: 3rem;"><div style="font-size: 2rem;">⏳</div><p>Generating report...</p></div>';
    
    // Simulate report generation
    setTimeout(() => {
        switch(type) {
            case 'student':
                generateStudentReport(preview);
                break;
            case 'academic':
                generateAcademicReport(preview);
                break;
            case 'attendance':
                generateAttendanceReport(preview);
                break;
            case 'faculty':
                generateFacultyReport(preview);
                break;
            case 'financial':
                generateFinancialReport(preview);
                break;
            case 'ai-progress':
                generateAIProgressReport(preview);
                break;
            case 'custom':
                generateCustomReport(preview);
                break;
        }
    }, 1000);
}

// Student Report Generator
function generateStudentReport(preview) {
    const html = `
        <div class="preview-header">
            <h3>Student Report - Generated</h3>
            <span style="color: var(--text-light);">Generated on: ${new Date().toLocaleDateString()}</span>
        </div>
        
        <div class="preview-meta">
            <div class="meta-item">
                <span class="meta-label">Total Students</span>
                <span class="meta-value">1,250</span>
            </div>
            <div class="meta-item">
                <span class="meta-label">Active Students</span>
                <span class="meta-value">1,198</span>
            </div>
            <div class="meta-item">
                <span class="meta-label">New Enrollments</span>
                <span class="meta-value">52</span>
            </div>
            <div class="meta-item">
                <span class="meta-label">Report Period</span>
                <span class="meta-value">2025 Q4</span>
            </div>
        </div>

        <table class="report-table">
            <thead>
                <tr>
                    <th>Student ID</th>
                    <th>Name</th>
                    <th>Grade</th>
                    <th>Enrollment Date</th>
                    <th>Parent/Guardian</th>
                    <th>Contact</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>STU001</td>
                    <td>Emma Wilson</td>
                    <td>Grade 5</td>
                    <td>2023-09-01</td>
                    <td>John Wilson</td>
                    <td>+1-555-0101</td>
                    <td><span style="color: var(--success-color); font-weight: 600;">Active</span></td>
                </tr>
                <tr>
                    <td>STU002</td>
                    <td>Liam Chen</td>
                    <td>Grade 7</td>
                    <td>2022-09-01</td>
                    <td>Sarah Chen</td>
                    <td>+1-555-0102</td>
                    <td><span style="color: var(--success-color); font-weight: 600;">Active</span></td>
                </tr>
                <tr>
                    <td>STU003</td>
                    <td>Olivia Rodriguez</td>
                    <td>Grade 3</td>
                    <td>2024-01-15</td>
                    <td>Maria Rodriguez</td>
                    <td>+1-555-0103</td>
                    <td><span style="color: var(--success-color); font-weight: 600;">Active</span></td>
                </tr>
                <tr>
                    <td>STU004</td>
                    <td>Noah Patel</td>
                    <td>Grade 9</td>
                    <td>2021-09-01</td>
                    <td>Raj Patel</td>
                    <td>+1-555-0104</td>
                    <td><span style="color: var(--success-color); font-weight: 600;">Active</span></td>
                </tr>
                <tr>
                    <td>STU005</td>
                    <td>Ava Johnson</td>
                    <td>Grade 6</td>
                    <td>2023-09-01</td>
                    <td>Michael Johnson</td>
                    <td>+1-555-0105</td>
                    <td><span style="color: var(--success-color); font-weight: 600;">Active</span></td>
                </tr>
                <tr>
                    <td>STU006</td>
                    <td>Ethan Brown</td>
                    <td>Grade 4</td>
                    <td>2024-09-01</td>
                    <td>Lisa Brown</td>
                    <td>+1-555-0106</td>
                    <td><span style="color: var(--success-color); font-weight: 600;">Active</span></td>
                </tr>
                <tr>
                    <td>STU007</td>
                    <td>Sophia Lee</td>
                    <td>Grade 8</td>
                    <td>2022-09-01</td>
                    <td>David Lee</td>
                    <td>+1-555-0107</td>
                    <td><span style="color: var(--success-color); font-weight: 600;">Active</span></td>
                </tr>
                <tr>
                    <td>STU008</td>
                    <td>Mason Kim</td>
                    <td>Grade 2</td>
                    <td>2024-09-01</td>
                    <td>Anna Kim</td>
                    <td>+1-555-0108</td>
                    <td><span style="color: var(--success-color); font-weight: 600;">Active</span></td>
                </tr>
            </tbody>
        </table>
    `;
    preview.innerHTML = html;
}

// Academic Performance Report Generator
function generateAcademicReport(preview) {
    const html = `
        <div class="preview-header">
            <h3>Academic Performance Report</h3>
            <span style="color: var(--text-light);">Generated on: ${new Date().toLocaleDateString()}</span>
        </div>

        <div class="summary-cards">
            <div class="summary-card">
                <h4>Average Score</h4>
                <div class="value">87.5%</div>
            </div>
            <div class="summary-card">
                <h4>Pass Rate</h4>
                <div class="value">98%</div>
            </div>
            <div class="summary-card">
                <h4>A+ Students</h4>
                <div class="value">156</div>
            </div>
            <div class="summary-card">
                <h4>Improvement</h4>
                <div class="value">↑ 12%</div>
            </div>
        </div>

        <div class="chart-container">
            <h4 style="margin-bottom: 1rem;">Performance Trend</h4>
            <div class="chart-placeholder">
                📊 Chart: Performance trends across quarters<br>
                <small>(Chart visualization would be rendered here using Chart.js or similar library)</small>
            </div>
        </div>

        <table class="report-table">
            <thead>
                <tr>
                    <th>Student Name</th>
                    <th>Grade</th>
                    <th>AI & ML</th>
                    <th>Mathematics</th>
                    <th>Science</th>
                    <th>English</th>
                    <th>Average</th>
                    <th>Rank</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Noah Patel</td>
                    <td>9</td>
                    <td style="color: var(--success-color); font-weight: 600;">97%</td>
                    <td>94%</td>
                    <td>96%</td>
                    <td>92%</td>
                    <td style="font-weight: 700;">94.8%</td>
                    <td>1st</td>
                </tr>
                <tr>
                    <td>Olivia Rodriguez</td>
                    <td>3</td>
                    <td>95%</td>
                    <td>96%</td>
                    <td style="color: var(--success-color); font-weight: 600;">98%</td>
                    <td>93%</td>
                    <td style="font-weight: 700;">95.5%</td>
                    <td>2nd</td>
                </tr>
                <tr>
                    <td>Sophia Lee</td>
                    <td>8</td>
                    <td>93%</td>
                    <td>91%</td>
                    <td>94%</td>
                    <td>95%</td>
                    <td style="font-weight: 700;">93.3%</td>
                    <td>3rd</td>
                </tr>
                <tr>
                    <td>Emma Wilson</td>
                    <td>5</td>
                    <td>92%</td>
                    <td>89%</td>
                    <td>91%</td>
                    <td>94%</td>
                    <td style="font-weight: 700;">91.5%</td>
                    <td>4th</td>
                </tr>
                <tr>
                    <td>Ethan Brown</td>
                    <td>4</td>
                    <td>90%</td>
                    <td>92%</td>
                    <td>88%</td>
                    <td>91%</td>
                    <td style="font-weight: 700;">90.3%</td>
                    <td>5th</td>
                </tr>
                <tr>
                    <td>Liam Chen</td>
                    <td>7</td>
                    <td>88%</td>
                    <td>94%</td>
                    <td>87%</td>
                    <td>89%</td>
                    <td style="font-weight: 700;">89.5%</td>
                    <td>6th</td>
                </tr>
            </tbody>
        </table>
    `;
    preview.innerHTML = html;
}

// Attendance Report Generator
function generateAttendanceReport(preview) {
    const html = `
        <div class="preview-header">
            <h3>Attendance Report</h3>
            <span style="color: var(--text-light);">Generated on: ${new Date().toLocaleDateString()}</span>
        </div>

        <div class="summary-cards">
            <div class="summary-card">
                <h4>Overall Attendance</h4>
                <div class="value">96.8%</div>
            </div>
            <div class="summary-card">
                <h4>Perfect Attendance</h4>
                <div class="value">342</div>
            </div>
            <div class="summary-card">
                <h4>Below 90%</h4>
                <div class="value">28</div>
            </div>
            <div class="summary-card">
                <h4>Avg. Days Present</h4>
                <div class="value">18.5/19</div>
            </div>
        </div>

        <table class="report-table">
            <thead>
                <tr>
                    <th>Student Name</th>
                    <th>Grade</th>
                    <th>Days Present</th>
                    <th>Days Absent</th>
                    <th>Attendance %</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Noah Patel</td>
                    <td>Grade 9</td>
                    <td>19</td>
                    <td>0</td>
                    <td style="color: var(--success-color); font-weight: 600;">100%</td>
                    <td><span style="background: #d1fae5; color: #065f46; padding: 0.25rem 0.75rem; border-radius: 12px; font-size: 0.85rem;">Excellent</span></td>
                </tr>
                <tr>
                    <td>Sophia Lee</td>
                    <td>Grade 8</td>
                    <td>19</td>
                    <td>0</td>
                    <td style="color: var(--success-color); font-weight: 600;">100%</td>
                    <td><span style="background: #d1fae5; color: #065f46; padding: 0.25rem 0.75rem; border-radius: 12px; font-size: 0.85rem;">Excellent</span></td>
                </tr>
                <tr>
                    <td>Olivia Rodriguez</td>
                    <td>Grade 3</td>
                    <td>18</td>
                    <td>1</td>
                    <td style="color: var(--success-color); font-weight: 600;">95%</td>
                    <td><span style="background: #d1fae5; color: #065f46; padding: 0.25rem 0.75rem; border-radius: 12px; font-size: 0.85rem;">Good</span></td>
                </tr>
                <tr>
                    <td>Emma Wilson</td>
                    <td>Grade 5</td>
                    <td>18</td>
                    <td>1</td>
                    <td style="color: var(--success-color); font-weight: 600;">95%</td>
                    <td><span style="background: #d1fae5; color: #065f46; padding: 0.25rem 0.75rem; border-radius: 12px; font-size: 0.85rem;">Good</span></td>
                </tr>
                <tr>
                    <td>Ethan Brown</td>
                    <td>Grade 4</td>
                    <td>18</td>
                    <td>1</td>
                    <td style="font-weight: 600;">95%</td>
                    <td><span style="background: #d1fae5; color: #065f46; padding: 0.25rem 0.75rem; border-radius: 12px; font-size: 0.85rem;">Good</span></td>
                </tr>
                <tr>
                    <td>Liam Chen</td>
                    <td>Grade 7</td>
                    <td>17</td>
                    <td>2</td>
                    <td style="font-weight: 600;">89%</td>
                    <td><span style="background: #fef3c7; color: #92400e; padding: 0.25rem 0.75rem; border-radius: 12px; font-size: 0.85rem;">Needs Attention</span></td>
                </tr>
                <tr>
                    <td>Mason Kim</td>
                    <td>Grade 2</td>
                    <td>17</td>
                    <td>2</td>
                    <td style="font-weight: 600;">89%</td>
                    <td><span style="background: #fef3c7; color: #92400e; padding: 0.25rem 0.75rem; border-radius: 12px; font-size: 0.85rem;">Needs Attention</span></td>
                </tr>
            </tbody>
        </table>
    `;
    preview.innerHTML = html;
}

// Faculty Report Generator
function generateFacultyReport(preview) {
    const html = `
        <div class="preview-header">
            <h3>Faculty Report</h3>
            <span style="color: var(--text-light);">Generated on: ${new Date().toLocaleDateString()}</span>
        </div>

        <div class="summary-cards">
            <div class="summary-card">
                <h4>Total Faculty</h4>
                <div class="value">85</div>
            </div>
            <div class="summary-card">
                <h4>Full-Time</h4>
                <div class="value">62</div>
            </div>
            <div class="summary-card">
                <h4>Part-Time</h4>
                <div class="value">23</div>
            </div>
            <div class="summary-card">
                <h4>Student:Teacher</h4>
                <div class="value">15:1</div>
            </div>
        </div>

        <table class="report-table">
            <thead>
                <tr>
                    <th>Employee ID</th>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Specialization</th>
                    <th>Type</th>
                    <th>Classes/Week</th>
                    <th>Experience</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>FAC001</td>
                    <td>Dr. James Smith</td>
                    <td>AI & Technology</td>
                    <td>Machine Learning</td>
                    <td>Full-Time</td>
                    <td>18</td>
                    <td>15 years</td>
                </tr>
                <tr>
                    <td>FAC002</td>
                    <td>Prof. Maria Garcia</td>
                    <td>Mathematics</td>
                    <td>Advanced Mathematics</td>
                    <td>Full-Time</td>
                    <td>20</td>
                    <td>12 years</td>
                </tr>
                <tr>
                    <td>FAC003</td>
                    <td>Dr. Robert Taylor</td>
                    <td>Science</td>
                    <td>Physics</td>
                    <td>Full-Time</td>
                    <td>16</td>
                    <td>10 years</td>
                </tr>
                <tr>
                    <td>FAC004</td>
                    <td>Ms. Jennifer Davis</td>
                    <td>English</td>
                    <td>Literature</td>
                    <td>Part-Time</td>
                    <td>10</td>
                    <td>8 years</td>
                </tr>
                <tr>
                    <td>FAC005</td>
                    <td>Dr. Michael Brown</td>
                    <td>AI & Technology</td>
                    <td>Computer Vision</td>
                    <td>Full-Time</td>
                    <td>18</td>
                    <td>14 years</td>
                </tr>
                <tr>
                    <td>FAC006</td>
                    <td>Ms. Sarah Wilson</td>
                    <td>Mathematics</td>
                    <td>Algebra</td>
                    <td>Full-Time</td>
                    <td>19</td>
                    <td>9 years</td>
                </tr>
            </tbody>
        </table>
    `;
    preview.innerHTML = html;
}

// Financial Report Generator
function generateFinancialReport(preview) {
    const html = `
        <div class="preview-header">
            <h3>Financial Summary Report</h3>
            <span style="color: var(--text-light);">Generated on: ${new Date().toLocaleDateString()}</span>
        </div>

        <div class="summary-cards">
            <div class="summary-card">
                <h4>Total Revenue</h4>
                <div class="value">$185K</div>
            </div>
            <div class="summary-card">
                <h4>Total Expenses</h4>
                <div class="value">$142K</div>
            </div>
            <div class="summary-card">
                <h4>Net Profit</h4>
                <div class="value">$43K</div>
            </div>
            <div class="summary-card">
                <h4>Profit Margin</h4>
                <div class="value">23.2%</div>
            </div>
        </div>

        <div class="chart-container">
            <h4 style="margin-bottom: 1rem;">Income vs Expenses</h4>
            <div class="chart-placeholder">
                📊 Chart: Monthly income and expense comparison<br>
                <small>(Chart visualization would be rendered here)</small>
            </div>
        </div>

        <table class="report-table">
            <thead>
                <tr>
                    <th>Transaction ID</th>
                    <th>Date</th>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Type</th>
                    <th>Amount</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>TXN001</td>
                    <td>2025-12-15</td>
                    <td>Student Tuition - December</td>
                    <td>Tuition Fees</td>
                    <td>Income</td>
                    <td style="color: var(--success-color); font-weight: 700;">$45,000</td>
                </tr>
                <tr>
                    <td>TXN002</td>
                    <td>2025-12-14</td>
                    <td>Faculty Salaries</td>
                    <td>Salaries</td>
                    <td>Expense</td>
                    <td style="color: #ef4444; font-weight: 700;">-$85,000</td>
                </tr>
                <tr>
                    <td>TXN003</td>
                    <td>2025-12-13</td>
                    <td>Equipment Purchase - AI Lab</td>
                    <td>Equipment</td>
                    <td>Expense</td>
                    <td style="color: #ef4444; font-weight: 700;">-$12,500</td>
                </tr>
                <tr>
                    <td>TXN004</td>
                    <td>2025-12-12</td>
                    <td>Building Maintenance</td>
                    <td>Maintenance</td>
                    <td>Expense</td>
                    <td style="color: #ef4444; font-weight: 700;">-$3,200</td>
                </tr>
                <tr>
                    <td>TXN005</td>
                    <td>2025-12-11</td>
                    <td>Grant - Technology Fund</td>
                    <td>Grant</td>
                    <td>Income</td>
                    <td style="color: var(--success-color); font-weight: 700;">$25,000</td>
                </tr>
            </tbody>
        </table>
    `;
    preview.innerHTML = html;
}

// AI Progress Report Generator
function generateAIProgressReport(preview) {
    const html = `
        <div class="preview-header">
            <h3>AI Learning Progress Report</h3>
            <span style="color: var(--text-light);">Generated on: ${new Date().toLocaleDateString()}</span>
        </div>

        <div class="summary-cards">
            <div class="summary-card">
                <h4>Students Enrolled</h4>
                <div class="value">1,250</div>
            </div>
            <div class="summary-card">
                <h4>Avg. Progress</h4>
                <div class="value">78%</div>
            </div>
            <div class="summary-card">
                <h4>Projects Completed</h4>
                <div class="value">2,450</div>
            </div>
            <div class="summary-card">
                <h4>Certification Rate</h4>
                <div class="value">92%</div>
            </div>
        </div>

        <div class="chart-container">
            <h4 style="margin-bottom: 1rem;">AI Module Completion Rates</h4>
            <div class="chart-placeholder">
                📊 Chart: Progress across different AI modules<br>
                <small>(Bar chart showing completion rates for each AI module)</small>
            </div>
        </div>

        <table class="report-table">
            <thead>
                <tr>
                    <th>Student Name</th>
                    <th>Grade</th>
                    <th>AI Basics</th>
                    <th>Machine Learning</th>
                    <th>Computer Vision</th>
                    <th>NLP</th>
                    <th>Overall Progress</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Noah Patel</td>
                    <td>9</td>
                    <td style="color: var(--success-color); font-weight: 600;">✓ 100%</td>
                    <td style="color: var(--success-color); font-weight: 600;">✓ 95%</td>
                    <td>⟳ 85%</td>
                    <td>⟳ 75%</td>
                    <td style="font-weight: 700;">89%</td>
                </tr>
                <tr>
                    <td>Sophia Lee</td>
                    <td>8</td>
                    <td style="color: var(--success-color); font-weight: 600;">✓ 100%</td>
                    <td style="color: var(--success-color); font-weight: 600;">✓ 92%</td>
                    <td>⟳ 80%</td>
                    <td>⟳ 70%</td>
                    <td style="font-weight: 700;">86%</td>
                </tr>
                <tr>
                    <td>Emma Wilson</td>
                    <td>5</td>
                    <td style="color: var(--success-color); font-weight: 600;">✓ 100%</td>
                    <td>⟳ 88%</td>
                    <td>⟳ 75%</td>
                    <td>○ 0%</td>
                    <td style="font-weight: 700;">66%</td>
                </tr>
                <tr>
                    <td>Liam Chen</td>
                    <td>7</td>
                    <td style="color: var(--success-color); font-weight: 600;">✓ 100%</td>
                    <td style="color: var(--success-color); font-weight: 600;">✓ 90%</td>
                    <td>⟳ 82%</td>
                    <td>⟳ 65%</td>
                    <td style="font-weight: 700;">84%</td>
                </tr>
            </tbody>
        </table>

        <div style="margin-top: 2rem; padding: 1rem; background: var(--light-bg); border-radius: 8px;">
            <p style="margin: 0;"><strong>Legend:</strong> ✓ Completed | ⟳ In Progress | ○ Not Started</p>
        </div>
    `;
    preview.innerHTML = html;
}

// Custom Report Generator
function generateCustomReport(preview) {
    const html = `
        <div class="preview-header">
            <h3>Custom Report</h3>
            <span style="color: var(--text-light);">Generated on: ${new Date().toLocaleDateString()}</span>
        </div>

        <div class="preview-meta">
            <div class="meta-item">
                <span class="meta-label">Data Source</span>
                <span class="meta-value">Multiple Sources</span>
            </div>
            <div class="meta-item">
                <span class="meta-label">Records</span>
                <span class="meta-value">325</span>
            </div>
            <div class="meta-item">
                <span class="meta-label">Date Range</span>
                <span class="meta-value">Q4 2025</span>
            </div>
        </div>

        <div style="text-align: center; padding: 3rem; color: var(--text-light);">
            <div style="font-size: 3rem; margin-bottom: 1rem;">📊</div>
            <h4>Custom Report Preview</h4>
            <p>Your custom report has been generated based on the selected criteria.</p>
            <p>The report includes selected fields and filters from your chosen data sources.</p>
        </div>

        <table class="report-table">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Grade/Department</th>
                    <th>Metric 1</th>
                    <th>Metric 2</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Sample Data 1</td>
                    <td>Grade 5</td>
                    <td>92%</td>
                    <td>18/20</td>
                    <td>Active</td>
                </tr>
                <tr>
                    <td>Sample Data 2</td>
                    <td>Grade 7</td>
                    <td>88%</td>
                    <td>17/20</td>
                    <td>Active</td>
                </tr>
                <tr>
                    <td>Sample Data 3</td>
                    <td>Grade 9</td>
                    <td>95%</td>
                    <td>19/20</td>
                    <td>Active</td>
                </tr>
            </tbody>
        </table>
    `;
    preview.innerHTML = html;
}

// Export Report Functions
function exportReport(format) {
    const reportType = document.querySelector('.report-template.active').id.replace('-report', '');
    
    switch(format) {
        case 'pdf':
            alert(`Exporting ${reportType} report as PDF...\\n\\nIn a production environment, this would generate a PDF file for download.`);
            break;
        case 'excel':
            alert(`Exporting ${reportType} report as Excel...\\n\\nIn a production environment, this would generate an XLSX file for download.`);
            break;
        case 'csv':
            alert(`Exporting ${reportType} report as CSV...\\n\\nIn a production environment, this would generate a CSV file for download.`);
            break;
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('Reports page loaded successfully');
});
