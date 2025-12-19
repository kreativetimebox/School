import json

# Define curriculum data for all grades (simplified version - will expand each)
curriculum_data = {
    "2": {
        "title": "Standard 2", "age": "7-8 years", "duration": "1.5 hours/week",
        "description": "Building on basics with introduction to simple commands and problem-solving activities.",
        "topics": [
            {"num": 1, "title": "Computer Operations", "desc": "Using basic computer functions",
             "subtopics": ["Using keyboard and mouse effectively", "Opening and closing programs", "Saving and organizing files", "Basic typing skills"]},
            {"num": 2, "title": "Introduction to Commands", "desc": "Understanding how to give instructions",
             "subtopics": ["Following step-by-step instructions", "Giving clear commands", "Sequencing activities in order", "Understanding cause and effect"]},
            {"num": 3, "title": "Smart Helpers (AI Introduction)", "desc": "Learning about voice assistants and smart devices",
             "subtopics": ["What are smart devices?", "Voice assistants (Alexa, Siri) basics", "How devices understand us", "Smart toys and games"]},
            {"num": 4, "title": "Problem Solving Games", "desc": "Developing logical thinking through puzzles",
             "subtopics": ["Simple maze solving", "Logic puzzles and riddles", "Sorting and categorizing", "Finding solutions to simple problems"]}
        ],
        "outcomes": ["Use computer operations confidently", "Give and follow clear instructions", "Understand smart device basics", "Solve simple logical problems"]
    },
    # Add more grades here...
}

# HTML template
template = '''<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title} AI Curriculum - AI Smart School</title>
    <link rel="stylesheet" href="styles.css">
    <style>
        .curriculum-detail {{
            padding: 40px 20px;
            background: var(--light-bg);
            min-height: calc(100vh - 200px);
        }}
        .curriculum-header {{
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 60px 20px;
            text-align: center;
            border-radius: 15px;
            margin-bottom: 40px;
        }}
        .curriculum-header h1 {{
            font-size: 3rem;
            margin-bottom: 1rem;
        }}
        .curriculum-info {{
            display: flex;
            gap: 30px;
            justify-content: center;
            flex-wrap: wrap;
            margin-top: 20px;
        }}
        .info-badge {{
            background: rgba(255,255,255,0.2);
            padding: 10px 20px;
            border-radius: 25px;
        }}
        .container-curriculum {{
            max-width: 1200px;
            margin: 0 auto;
        }}
        .topic-card {{
            background: white;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            margin-bottom: 30px;
            transition: transform 0.3s ease;
        }}
        .topic-card:hover {{
            transform: translateY(-5px);
            box-shadow: 0 8px 15px rgba(0,0,0,0.2);
        }}
        .topic-header {{
            display: flex;
            align-items: center;
            gap: 15px;
            margin-bottom: 20px;
        }}
        .topic-number {{
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.5rem;
            font-weight: bold;
        }}
        .topic-header h2 {{
            color: var(--primary-color);
            margin: 0;
        }}
        .topic-description {{
            color: #666;
            font-size: 1.1rem;
            margin-bottom: 20px;
            font-style: italic;
        }}
        .subtopics {{
            margin-top: 20px;
        }}
        .subtopics h3 {{
            color: var(--secondary-color);
            margin-bottom: 15px;
            font-size: 1.2rem;
        }}
        .subtopic-list {{
            list-style: none;
            padding: 0;
        }}
        .subtopic-list li {{
            padding: 12px 0;
            padding-left: 30px;
            position: relative;
            border-bottom: 1px solid #f0f0f0;
        }}
        .subtopic-list li:before {{
            content: "✓";
            position: absolute;
            left: 0;
            color: #27ae60;
            font-weight: bold;
            font-size: 1.2rem;
        }}
        .learning-outcomes {{
            background: linear-gradient(135deg, #e3f2fd 0%, #f3e5f5 100%);
            padding: 30px;
            border-radius: 15px;
            margin-top: 40px;
        }}
        .learning-outcomes h2 {{
            color: var(--primary-color);
            margin-bottom: 20px;
        }}
        .outcomes-grid {{
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 15px;
        }}
        .outcome-item {{
            background: white;
            padding: 15px;
            border-radius: 10px;
            display: flex;
            align-items: center;
            gap: 10px;
        }}
        .outcome-icon {{
            font-size: 1.5rem;
        }}
        .navigation-buttons {{
            display: flex;
            justify-content: space-between;
            margin-top: 40px;
            gap: 20px;
        }}
        .nav-btn {{
            padding: 15px 30px;
            background: var(--primary-color);
            color: white;
            text-decoration: none;
            border-radius: 8px;
            font-weight: 600;
            transition: all 0.3s ease;
        }}
        .nav-btn:hover {{
            background: var(--secondary-color);
            transform: translateX(5px);
        }}
        .nav-btn.prev:hover {{
            transform: translateX(-5px);
        }}
        @media (max-width: 768px) {{
            .curriculum-header h1 {{
                font-size: 2rem;
            }}
            .navigation-buttons {{
                flex-direction: column;
            }}
        }}
    </style>
</head>
<body>
    <header>
        <nav class="navbar">
            <div class="logo">
                <h1>🤖 AI Smart School</h1>
            </div>
            <ul class="nav-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="index.html#curriculum">AI Curriculum</a></li>
                <li><a href="operations.html">School Operations</a></li>
                <li><a href="reports.html">Reports</a></li>
                <li><a href="dashboard.html">Dashboard</a></li>
                <li><a href="about.html">About Us</a></li>
                <li><a href="pricing.html">Pricing</a></li>
            </ul>
        </nav>
    </header>

    <div class="curriculum-detail">
        <div class="container-curriculum">
            <div class="curriculum-header">
                <h1>📚 {title} - AI Curriculum</h1>
                <p style="font-size: 1.2rem; opacity: 0.9;">{description}</p>
                <div class="curriculum-info">
                    <div class="info-badge">
                        <strong>Age Group:</strong> {age}
                    </div>
                    <div class="info-badge">
                        <strong>Duration:</strong> {duration}
                    </div>
                    <div class="info-badge">
                        <strong>Level:</strong> {level}
                    </div>
                </div>
            </div>

            {topics_html}

            <div class="learning-outcomes">
                <h2>🎯 Learning Outcomes</h2>
                <p style="margin-bottom: 20px;">By the end of this course, students will be able to:</p>
                <div class="outcomes-grid">
                    {outcomes_html}
                </div>
            </div>

            <div class="navigation-buttons">
                {prev_button}
                {next_button}
            </div>
        </div>
    </div>

    <footer>
        <div class="container">
            <div class="footer-links">
                <a href="privacy.html">Privacy Policy</a>
                <a href="cookies.html">Cookie Policy</a>
                <a href="about.html">About Us</a>
                <a href="pricing.html">Pricing</a>
            </div>
            <p>&copy; 2025 AI Smart School. All rights reserved.</p>
            <p>Empowering the next generation with AI education</p>
        </div>
    </footer>

    <a href="chat.html" class="floating-chat-btn" title="Live Chat Support">
        💬
        <span class="chat-badge">3</span>
    </a>
</body>
</html>'''

print("Script created. Run with: python3 generate_curriculum.py")
