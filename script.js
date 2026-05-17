// --- Quiz Data ---
// Array of 10 questions related to Web Development & Programming
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Preprocessor",
            "Hyper Text Markup Language",
            "Hyper Text Multiple Language",
            "Hyper Tool Multi Language"
        ],
        correctAnswer: 1
    },
    {
        question: "Which CSS property is used to change the background color?",
        options: [
            "color",
            "bgcolor",
            "background-color",
            "background"
        ],
        correctAnswer: 2
    },
    {
        question: "Inside which HTML element do we put the JavaScript?",
        options: [
            "<scripting>",
            "<js>",
            "<javascript>",
            "<script>"
        ],
        correctAnswer: 3
    },
    {
        question: "Which of the following is NOT a JavaScript data type?",
        options: [
            "String",
            "Boolean",
            "Character",
            "Undefined"
        ],
        correctAnswer: 2
    },
    {
        question: "How do you write 'Hello World' in an alert box in JavaScript?",
        options: [
            "msg('Hello World');",
            "alertBox('Hello World');",
            "alert('Hello World');",
            "msgBox('Hello World');"
        ],
        correctAnswer: 2
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Cascading Style Sheets",
            "Colorful Style Sheets",
            "Computer Style Sheets",
            "Creative Style Sheets"
        ],
        correctAnswer: 0
    },
    {
        question: "Which HTML attribute is used to define inline styles?",
        options: [
            "class",
            "style",
            "font",
            "styles"
        ],
        correctAnswer: 1
    },
    {
        question: "How do you create a function in JavaScript?",
        options: [
            "function:myFunction()",
            "function = myFunction()",
            "function myFunction()",
            "create myFunction()"
        ],
        correctAnswer: 2
    },
    {
        question: "Which property is used to change the font of an element in CSS?",
        options: [
            "font-weight",
            "font-style",
            "font-family",
            "text-family"
        ],
        correctAnswer: 2
    },
    {
        question: "How do you add a single line comment in JavaScript?",
        options: [
            "// This is a comment",
            "<!-- This is a comment -->",
            "' This is a comment",
            "/* This is a comment */"
        ],
        correctAnswer: 0
    }
];

// --- State Variables ---
let currentQuestionIndex = 0;
let score = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let timeRemaining = 15;
let timerInterval;

// --- DOM Elements ---
// Screens
const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

// Quiz Elements
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const questionCounter = document.getElementById('question-counter');
const timerText = document.getElementById('timer-text');
const timerBadge = document.querySelector('.timer-badge');
const progressBar = document.getElementById('progress-bar');
const nextBtn = document.getElementById('next-btn');

// Result Elements
const finalScore = document.getElementById('final-score');
const feedbackMessage = document.getElementById('feedback-message');
const correctCount = document.getElementById('correct-count');
const wrongCount = document.getElementById('wrong-count');
const scoreCircle = document.querySelector('.score-circle');

// Buttons
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');

// --- Event Listeners ---
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', loadNextQuestion);
restartBtn.addEventListener('click', restartQuiz);

// --- Functions ---

/**
 * Starts the quiz by resetting variables and hiding/showing correct screens
 */
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    correctAnswers = 0;
    wrongAnswers = 0;
    
    welcomeScreen.classList.remove('active');
    welcomeScreen.classList.add('hidden');
    
    quizScreen.classList.remove('hidden');
    quizScreen.classList.add('active');
    
    loadQuestion();
}

/**
 * Loads the current question and its options into the DOM
 */
function loadQuestion() {
    resetState();
    
    const currentQuestion = questions[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    
    // Update progress bar
    const progressPercent = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progressPercent}%`;

    // Create option buttons
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => selectOption(index, button));
        optionsContainer.appendChild(button);
    });

    startTimer();
}

/**
 * Resets the question UI state (clears old options, hides next button, resets timer visual)
 */
function resetState() {
    nextBtn.classList.add('hidden');
    optionsContainer.innerHTML = '';
    clearInterval(timerInterval);
    timeRemaining = 15;
    updateTimerDisplay();
    timerBadge.classList.remove('danger');
}

/**
 * Handles the logic when a user selects an option
 */
function selectOption(selectedIndex, selectedButton) {
    clearInterval(timerInterval); // Stop the timer

    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = selectedIndex === currentQuestion.correctAnswer;
    const allOptions = optionsContainer.children;

    // Disable all buttons so user can't change answer
    Array.from(allOptions).forEach(btn => btn.disabled = true);

    if (isCorrect) {
        selectedButton.classList.add('correct');
        selectedButton.innerHTML += ' <span style="float:right">✓</span>';
        score++;
        correctAnswers++;
    } else {
        selectedButton.classList.add('wrong');
        selectedButton.innerHTML += ' <span style="float:right">✗</span>';
        wrongAnswers++;
        
        // Highlight the correct answer
        const correctButton = allOptions[currentQuestion.correctAnswer];
        correctButton.classList.add('correct');
        correctButton.innerHTML += ' <span style="float:right">✓</span>';
    }

    // Show the next button
    nextBtn.classList.remove('hidden');
}

/**
 * Handles timer countdown
 */
function startTimer() {
    updateTimerDisplay();
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();

        if (timeRemaining <= 5 && timeRemaining > 0) {
            timerBadge.classList.add('danger');
        }

        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            handleTimeOut();
        }
    }, 1000);
}

function updateTimerDisplay() {
    timerText.textContent = `${timeRemaining}s`;
}

/**
 * Automatically marks question as wrong if time runs out
 */
function handleTimeOut() {
    const currentQuestion = questions[currentQuestionIndex];
    const allOptions = optionsContainer.children;
    
    Array.from(allOptions).forEach(btn => btn.disabled = true);
    
    // Highlight correct answer
    const correctButton = allOptions[currentQuestion.correctAnswer];
    correctButton.classList.add('correct');
    correctButton.innerHTML += ' <span style="float:right">✓</span>';
    
    wrongAnswers++;
    nextBtn.classList.remove('hidden');
}

/**
 * Loads the next question or shows the result if quiz is finished
 */
function loadNextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

/**
 * Hides quiz, shows results, calculates feedback and statistics
 */
function showResult() {
    quizScreen.classList.remove('active');
    quizScreen.classList.add('hidden');
    
    resultScreen.classList.remove('hidden');
    resultScreen.classList.add('active');

    // Update stats
    finalScore.textContent = score;
    correctCount.textContent = correctAnswers;
    wrongCount.textContent = wrongAnswers;

    // Update Progress Circle (Conic Gradient)
    const percentage = (score / questions.length) * 100;
    scoreCircle.style.background = `conic-gradient(var(--primary-color) ${percentage}%, #e2e8f0 ${percentage}%)`;

    // Feedback Logic
    if (score >= 9) {
        feedbackMessage.textContent = "Excellent Performance! 🏆";
        feedbackMessage.style.color = "#10b981";
    } else if (score >= 7) {
        feedbackMessage.textContent = "Very Good! 🌟";
        feedbackMessage.style.color = "#3b82f6";
    } else if (score >= 5) {
        feedbackMessage.textContent = "Good Try! 👍";
        feedbackMessage.style.color = "#f59e0b";
    } else {
        feedbackMessage.textContent = "Needs Improvement! 📚";
        feedbackMessage.style.color = "#ef4444";
    }
}

/**
 * Resets the entire application back to welcome screen
 */
function restartQuiz() {
    resultScreen.classList.remove('active');
    resultScreen.classList.add('hidden');
    
    welcomeScreen.classList.remove('hidden');
    welcomeScreen.classList.add('active');
}
