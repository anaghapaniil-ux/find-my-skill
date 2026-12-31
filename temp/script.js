// ========================================
// FINDMYSKILL - MULTI-PAGE JAVASCRIPT
// ========================================

// 1. SKILL DATABASE

const skills = [
    {
        id: "web",
        name: "Web Development",
        code: "WEB",
        description: "Build websites using HTML, CSS and JavaScript.",
        steps: [
            "Learn HTML basics",
            "Learn CSS and webpage styling",
            "Understand JavaScript basics",
            "Build a personal portfolio website",
            "Create a complete website project"
        ]
    },
    {
        id: "ai",
        name: "AI & Machine Learning",
        code: "AI / ML",
        description: "Explore artificial intelligence, Python and data.",
        steps: [
            "Learn Python programming",
            "Understand basic mathematics and statistics",
            "Learn NumPy and Pandas",
            "Understand machine learning algorithms",
            "Build a simple prediction project"
        ]
    },
    {
        id: "design",
        name: "UI/UX Design",
        code: "UI / UX",
        description: "Design beautiful and user-friendly experiences.",
        steps: [
            "Understand UI and UX fundamentals",
            "Learn colour theory and typography",
            "Explore Figma basics",
            "Create website wireframes",
            "Design a complete app interface"
        ]
    },
    {
        id: "data",
        name: "Data Analytics",
        code: "DATA",
        description: "Understand data and discover useful insights.",
        steps: [
            "Learn spreadsheet basics",
            "Learn basic statistics",
            "Understand SQL",
            "Explore Python for data analysis",
            "Create a data visualization project"
        ]
    },
    {
        id: "marketing",
        name: "Digital Marketing",
        code: "MKTG",
        description: "Learn social media, content and online marketing.",
        steps: [
            "Understand digital marketing basics",
            "Learn social media marketing",
            "Explore content creation",
            "Understand SEO fundamentals",
            "Create a digital marketing campaign"
        ]
    },
    {
        id: "communication",
        name: "Communication Skills",
        code: "COMM",
        description: "Improve speaking, writing and presentation skills.",
        steps: [
            "Practice active listening",
            "Improve spoken communication",
            "Practice professional writing",
            "Learn presentation techniques",
            "Deliver a short presentation"
        ]
    }
];


// 2. QUIZ QUESTIONS

const questions = [
    {
        question: "What type of activity interests you most?",
        options: [
            { text: "Coding and building things", skill: "web" },
            { text: "Exploring technology and AI", skill: "ai" },
            { text: "Drawing and designing", skill: "design" },
            { text: "Working with numbers and data", skill: "data" },
            { text: "Creating content", skill: "marketing" },
            { text: "Talking with people", skill: "communication" }
        ]
    },
    {
        question: "Which activity would you enjoy doing?",
        options: [
            { text: "Creating a website", skill: "web" },
            { text: "Building an intelligent system", skill: "ai" },
            { text: "Designing an attractive poster", skill: "design" },
            { text: "Finding patterns in information", skill: "data" },
            { text: "Managing a social media page", skill: "marketing" },
            { text: "Giving a presentation", skill: "communication" }
        ]
    },
    {
        question: "Which subject interests you most?",
        options: [
            { text: "Programming and computers", skill: "web" },
            { text: "Mathematics and intelligent systems", skill: "ai" },
            { text: "Art and creativity", skill: "design" },
            { text: "Statistics and analysis", skill: "data" },
            { text: "Media and business", skill: "marketing" },
            { text: "Languages and communication", skill: "communication" }
        ]
    },
    {
        question: "How do you prefer to solve problems?",
        options: [
            { text: "Using code and logic", skill: "web" },
            { text: "Experimenting with technology", skill: "ai" },
            { text: "Thinking creatively", skill: "design" },
            { text: "Studying facts and numbers", skill: "data" },
            { text: "Understanding people and trends", skill: "marketing" },
            { text: "Discussing and sharing ideas", skill: "communication" }
        ]
    },
    {
        question: "What would you like to create?",
        options: [
            { text: "A website or online platform", skill: "web" },
            { text: "An AI-based project", skill: "ai" },
            { text: "A beautiful digital design", skill: "design" },
            { text: "A data report or dashboard", skill: "data" },
            { text: "A creative online campaign", skill: "marketing" },
            { text: "A presentation or speech", skill: "communication" }
        ]
    },
    {
        question: "What is your main learning goal?",
        options: [
            { text: "Become a web developer", skill: "web" },
            { text: "Explore AI and machine learning", skill: "ai" },
            { text: "Become a designer", skill: "design" },
            { text: "Work with data", skill: "data" },
            { text: "Work in digital marketing", skill: "marketing" },
            { text: "Improve professional skills", skill: "communication" }
        ]
    }
];


// 3. STATE & URL HELPERS

let currentQuestion = 0;
let answers = [];

function getInitialSkill() {
    const params = new URLSearchParams(window.location.search);
    const querySkill = params.get("skill");
    if (querySkill && skills.some(s => s.id === querySkill)) {
        localStorage.setItem("selectedSkill", querySkill);
        return querySkill;
    }
    return localStorage.getItem("selectedSkill") || "";
}

let selectedSkill = getInitialSkill();

function getLearningPathUrl(id) {
    return `/learning-path.html?skill=${encodeURIComponent(id)}`;
}


// 4. DISPLAY SKILL CARDS

function renderSkillGrid(containerId) {
    const grid = document.getElementById(containerId);
    if (!grid) return;

    grid.innerHTML = skills.map(skill => `
        <div class="skill-card">
            <div class="skill-badge">${skill.code}</div>
            <h3>${skill.name}</h3>
            <p>${skill.description}</p>
            <a class="skill-link-btn" href="${getLearningPathUrl(skill.id)}" onclick="saveSelectedSkill('${skill.id}')">
                Open Learning Path &rarr;
            </a>
        </div>
    `).join("");
}

function saveSelectedSkill(id) {
    selectedSkill = id;
    localStorage.setItem("selectedSkill", id);
}


// 5. QUIZ FLOW (find-my-skill.html)

function startQuiz() {
    const quizBox = document.getElementById("quizBox");
    const resultBox = document.getElementById("resultBox");
    if (!quizBox || !resultBox) return;

    quizBox.classList.remove("hidden");
    resultBox.classList.add("hidden");

    quizBox.innerHTML = `
        <div class="quiz-intro">
            <div class="quiz-badge">QUIZ</div>
            <h3>Ready to discover your potential?</h3>
            <p>
                Answer 6 simple questions and explore
                skills that match your interests.
            </p>
            <button class="primary-btn" onclick="beginQuiz()">
                Start Quiz
            </button>
        </div>
    `;

    document.getElementById("quiz").scrollIntoView({
        behavior: "smooth"
    });
}

function beginQuiz() {
    const quizBox = document.getElementById("quizBox");
    const resultBox = document.getElementById("resultBox");
    if (!quizBox || !resultBox) return;

    currentQuestion = 0;
    answers = [];

    quizBox.classList.remove("hidden");
    resultBox.classList.add("hidden");

    showQuestion();
}

function showQuestion() {
    const box = document.getElementById("quizBox");
    if (!box) return;

    const question = questions[currentQuestion];

    box.innerHTML = `
        <div class="quiz-counter">
            QUESTION ${currentQuestion + 1} OF ${questions.length}
        </div>

        <div class="quiz-progress">
            <div style="width:${((currentQuestion + 1) / questions.length) * 100}%"></div>
        </div>

        <h3 class="quiz-question">
            ${question.question}
        </h3>

        <div class="quiz-options">
            ${question.options.map((option) => `
                <button
                    type="button"
                    class="option-btn ${answers[currentQuestion] === option.skill ? "selected" : ""}"
                    onclick="selectAnswer('${option.skill}', this)">
                    ${option.text}
                </button>
            `).join("")}
        </div>

        <div class="quiz-controls">
            <button
                type="button"
                class="secondary-btn"
                onclick="previousQuestion()"
                ${currentQuestion === 0 ? "disabled" : ""}>
                &larr; Previous
            </button>

            <button
                type="button"
                class="primary-btn"
                id="nextBtn"
                onclick="nextQuestion()"
                ${answers[currentQuestion] ? "" : "disabled"}>
                ${currentQuestion === questions.length - 1
                    ? "See Results"
                    : "Next &rarr;"}
            </button>
        </div>
    `;
}

function selectAnswer(skill, button) {
    answers[currentQuestion] = skill;

    document.querySelectorAll(".option-btn").forEach(btn => {
        btn.classList.remove("selected");
    });

    button.classList.add("selected");

    const nextBtn = document.getElementById("nextBtn");
    if (nextBtn) nextBtn.disabled = false;
}

function nextQuestion() {
    if (!answers[currentQuestion]) {
        alert("Please select an answer!");
        return;
    }

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        calculateResults();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
}

function calculateResults() {
    const scores = {};
    skills.forEach(skill => {
        scores[skill.id] = 0;
    });

    answers.forEach(answer => {
        scores[answer]++;
    });

    const recommendations = [...skills]
        .sort((a, b) => scores[b.id] - scores[a.id])
        .slice(0, 3);

    displayResults(recommendations);
}

function displayResults(recommendations) {
    const quizBox = document.getElementById("quizBox");
    const resultBox = document.getElementById("resultBox");
    if (!quizBox || !resultBox) return;

    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");

    resultBox.innerHTML = `
        <div class="result-header">
            <div class="quiz-badge">TOP MATCHES</div>
            <h2>Your Skill Discovery Results</h2>
            <p>
                Based on your answers, here are three
                skills you may enjoy exploring.
            </p>
        </div>

        ${recommendations.map((skill, index) => `
            <div class="result-item">
                <h3>
                    ${index + 1}. ${skill.name}
                </h3>
                <p>${skill.description}</p>
                <a
                    class="primary-btn result-btn"
                    href="${getLearningPathUrl(skill.id)}"
                    onclick="saveSelectedSkill('${skill.id}')">
                    Start Learning Path &rarr;
                </a>
            </div>
        `).join("")}

        <p class="result-note">
            Select a recommendation above to open its step-by-step learning path.
        </p>

        <div class="result-actions">
            <button type="button" class="secondary-btn" onclick="startQuiz()">
                Retake Quiz
            </button>
        </div>
    `;

    resultBox.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// 6. ROADMAP & PROGRESS (learning-path.html)

function setupRoadmapOptions() {
    const selector = document.getElementById("roadmapSelect");
    if (!selector) return;

    skills.forEach(skill => {
        const option = document.createElement("option");
        option.value = skill.id;
        option.textContent = skill.name;
        selector.appendChild(option);
    });

    if (selectedSkill) {
        selector.value = selectedSkill;
        showRoadmap();
    }
}

function showRoadmap() {
    const selector = document.getElementById("roadmapSelect");
    const content = document.getElementById("roadmapContent");
    if (!selector || !content) return;

    const id = selector.value;
    const skill = skills.find(item => item.id === id);

    if (!skill) {
        selectedSkill = "";
        localStorage.removeItem("selectedSkill");
        content.innerHTML =
            '<p class="empty-state">Select a skill above to view its learning roadmap.</p>';
        updateProgress();
        return;
    }

    selectedSkill = id;
    localStorage.setItem("selectedSkill", id);

    const completed = JSON.parse(
        localStorage.getItem("completed_" + id) || "[]"
    );

    content.innerHTML = `
        <div class="roadmap-header">
            <h3>${skill.name} Roadmap</h3>
            <p>Follow these steps to start learning.</p>
        </div>

        ${skill.steps.map((step, index) => `
            <div class="roadmap-step ${completed.includes(index) ? "completed" : ""}">
                <h4>Step ${index + 1}: ${step}</h4>
                <p>Learn and practise this topic at your own pace.</p>
                <label>
                    <input
                        type="checkbox"
                        ${completed.includes(index) ? "checked" : ""}
                        onchange="toggleStep('${id}', ${index}, this.checked)">
                    <span>Mark as completed</span>
                </label>
            </div>
        `).join("")}
    `;

    updateProgress();
}

function toggleStep(id, index, checked) {
    let completed = JSON.parse(
        localStorage.getItem("completed_" + id) || "[]"
    );

    if (checked && !completed.includes(index)) {
        completed.push(index);
    }

    if (!checked) {
        completed = completed.filter(item => item !== index);
    }

    localStorage.setItem(
        "completed_" + id,
        JSON.stringify(completed)
    );

    showRoadmap();
}

function updateProgress() {
    const skillEl = document.getElementById("progressSkill");
    const textEl = document.getElementById("progressText");
    const percentEl = document.getElementById("progressPercent");
    const fillEl = document.getElementById("progressFill");
    const tasksEl = document.getElementById("progressTasks");

    if (!skillEl || !textEl || !percentEl || !fillEl || !tasksEl) return;

    const skill = skills.find(item => item.id === selectedSkill);

    if (!skill) {
        skillEl.textContent = "No skill selected yet";
        textEl.textContent = "Choose a skill below to begin learning.";
        percentEl.textContent = "0%";
        fillEl.style.width = "0%";
        tasksEl.textContent = "Your learning tasks will appear here.";
        return;
    }

    const completed = JSON.parse(
        localStorage.getItem("completed_" + skill.id) || "[]"
    );

    const percentage = Math.round(
        (completed.length / skill.steps.length) * 100
    );

    skillEl.textContent = skill.name;
    textEl.textContent =
        completed.length + " of " + skill.steps.length + " topics completed";
    percentEl.textContent = percentage + "%";
    fillEl.style.width = percentage + "%";
    tasksEl.textContent =
        percentage === 100
            ? "Congratulations! You completed this roadmap!"
            : "Keep learning. You are making progress!";
}


// 7. INITIALIZE PAGE

document.addEventListener("DOMContentLoaded", function() {
    renderSkillGrid("skillGrid");
    renderSkillGrid("quizSkillGrid");
    setupRoadmapOptions();
    updateProgress();
});