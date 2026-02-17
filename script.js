import { questions } from './questions.js';

class QuizGame {
    constructor() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.selectedOption = null;
        this.isProcessing = false;

        // Cache DOM elements
        this.screens = {
            start: document.getElementById('start-screen'),
            quiz: document.getElementById('quiz-screen'),
            result: document.getElementById('result-screen')
        };

        this.elements = {
            questionText: document.getElementById('question-text'),
            optionsContainer: document.getElementById('options'),
            progress: document.getElementById('progress'),
            counter: document.getElementById('question-counter'),
            finalScore: document.getElementById('final-score'),
            resultMessage: document.getElementById('result-message'),
            accuracyText: document.getElementById('accuracy-text')
        };

        this.buttons = {
            start: document.getElementById('start-btn'),
            restart: document.getElementById('restart-btn')
        };

        this.init();
    }

    init() {
        this.buttons.start.addEventListener('click', () => this.startQuiz());
        this.buttons.restart.addEventListener('click', () => this.resetQuiz());
    }

    showScreen(screenKey) {
        Object.values(this.screens).forEach(screen => screen.classList.remove('active'));
        this.screens[screenKey].classList.add('active');
    }

    startQuiz() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.showScreen('quiz');
        this.loadQuestion();
    }

    loadQuestion() {
        this.isProcessing = false;
        const currentQuestion = questions[this.currentQuestionIndex];

        // Update UI
        this.elements.questionText.textContent = currentQuestion.question;
        this.elements.counter.textContent = `Question ${this.currentQuestionIndex + 1}/${questions.length}`;
        this.updateProgress();

        // Clear and render options
        this.elements.optionsContainer.innerHTML = '';
        currentQuestion.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option-btn fade-in';
            button.style.animationDelay = `${index * 0.1}s`;
            button.innerHTML = `
                <span class="option-icon">${String.fromCharCode(65 + index)}</span>
                <span>${option}</span>
            `;
            button.addEventListener('click', () => this.handleOptionClick(index, button));
            this.elements.optionsContainer.appendChild(button);
        });
    }

    handleOptionClick(index, button) {
        if (this.isProcessing) return;
        this.isProcessing = true;

        const correctIndex = questions[this.currentQuestionIndex].answer;
        const buttons = this.elements.optionsContainer.querySelectorAll('.option-btn');

        if (index === correctIndex) {
            button.classList.add('correct');
            this.score++;
        } else {
            button.classList.add('wrong');
            buttons[correctIndex].classList.add('correct');
        }

        // Delay before moving to next question
        setTimeout(() => {
            this.nextQuestion();
        }, 1200);
    }

    nextQuestion() {
        this.currentQuestionIndex++;

        if (this.currentQuestionIndex < questions.length) {
            this.screens.quiz.classList.remove('fade-in');
            this.screens.quiz.style.opacity = '0';

            setTimeout(() => {
                this.loadQuestion();
                this.screens.quiz.style.opacity = '1';
                this.screens.quiz.classList.add('fade-in');
            }, 300);
        } else {
            this.showResults();
        }
    }

    updateProgress() {
        const percent = (this.currentQuestionIndex / questions.length) * 100;
        this.elements.progress.style.width = `${percent}%`;
    }

    showResults() {
        this.showScreen('result');
        this.elements.finalScore.textContent = this.score;

        const accuracy = Math.round((this.score / questions.length) * 100);
        this.elements.accuracyText.textContent = `Accuracy: ${accuracy}%`;

        if (this.score === questions.length) {
            this.elements.resultMessage.textContent = "Perfect! You're a Web Wizard! 🧙‍♂️";
        } else if (this.score > 7) {
            this.elements.resultMessage.textContent = "Awesome job! Almost perfect! 🚀";
        } else if (this.score > 4) {
            this.elements.resultMessage.textContent = "Good try! Keep learning! 📚";
        } else {
            this.elements.resultMessage.textContent = "Practice makes perfect! Try again! 💪";
        }
    }

    resetQuiz() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.startQuiz();
    }
}

// Start game on load
window.addEventListener('DOMContentLoaded', () => {
    new QuizGame();
});
