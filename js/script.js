
const words = [
    { russian: "Уют", english: "Comfort" },
    { russian: "Дружба", english: "Friendship" },
    { russian: "Вдохновение", english: "Inspiration" },
    { russian: "Путешествие", english: "Journey" },
    { russian: "Мечта", english: "Dream" },
    { russian: "Счастье", english: "Happiness" }
];

const wordElement = document.getElementById("word");
const translationElement = document.getElementById("translation");
const wordButton = document.getElementById("word-button");

if (wordButton && wordElement && translationElement) {
    wordButton.addEventListener("click", function() {
        const randomIndex = Math.floor(Math.random() * words.length);
        const randomWord = words[randomIndex];

        wordElement.textContent = randomWord.russian;
        translationElement.textContent = randomWord.english;
    });
}

const feedbackForm = document.getElementById("feedback-form");

if (feedbackForm) {
    feedbackForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const userName = document.getElementById("user-name").value.trim();
        const userEmail = document.getElementById("user-email").value.trim();
        const userMessage = document.getElementById("user-message").value.trim();
        const messageElement = document.getElementById("form-message");

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        function showMessage(type, message) {
            messageElement.innerHTML = "";

            const alert = document.createElement("div");
            alert.className = "alert alert-" + type;
            alert.setAttribute("role", "alert");
            alert.textContent = message;

            messageElement.appendChild(alert);
        }

        if (userName.length < 2) {
            showMessage("danger", "Имя должно содержать минимум 2 символа.");
            return;
        }

        if (!emailPattern.test(userEmail)) {
            showMessage("danger", "Введите корректный адрес электронной почты.");
            return;
        }

        if (userMessage.length < 10) {
            showMessage("danger", "Сообщение должно содержать минимум 10 символов.");
            return;
        }

        showMessage("success", "Спасибо, " + userName + "! Ваши данные успешно прошли проверку.");

        feedbackForm.reset();
    });
}

const questions = [
    {
        question: "Как переводится слово «спасибо»?",
        answers: ["Hello", "Thank you", "Goodbye", "Please"],
        correct: 1
    },
    {
        question: "Какое слово является существительным?",
        answers: ["Красивый", "Быстро", "Книга", "Читать"],
        correct: 2
    },
    {
        question: "Как правильно сказать?",
        answers: [
            "Я живу в Россия",
            "Я живу на Россия",
            "Я живу из России",
            "Я живу в России"
        ],
        correct: 3
    }
];

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextButton = document.getElementById("next-question");
const resultElement = document.getElementById("quiz-result");
const bestResultElement = document.getElementById("best-result");
const progressBar = document.getElementById("quiz-progress-bar");
const progressText = document.getElementById("quiz-progress-text");

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let quizFinished = false;

let bestScore = Number(localStorage.getItem("bestScore")) || 0;

if (bestResultElement) {
    bestResultElement.textContent =
        "Твой лучший результат: " + bestScore + " из " + questions.length;
}

function showQuestion() {
    const question = questions[currentQuestion];

    questionElement.textContent = question.question;
    answersElement.innerHTML = "";

    selectedAnswer = null;

    const progress = ((currentQuestion + 1) / questions.length) * 100;

    if (progressBar) {
        progressBar.style.width = progress + "%";
    }

    if (progressText) {
        progressText.textContent =
            "Вопрос " + (currentQuestion + 1) + " из " + questions.length;
    }

    question.answers.forEach(function(answer, index) {
        const button = document.createElement("button");

        button.textContent = answer;
        button.classList.add("quiz-answer");
        button.type = "button";

        button.addEventListener("click", function() {
            selectedAnswer = index;

            const allButtons = document.querySelectorAll(".quiz-answer");

            allButtons.forEach(function(item) {
                item.classList.remove("selected");
            });

            button.classList.add("selected");
        });

        answersElement.appendChild(button);
    });

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "Завершить тест"
            : "Следующий вопрос";

    resultElement.textContent = "";
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    quizFinished = false;

    nextButton.style.display = "inline-block";

    showQuestion();
}

function finishQuiz() {
    quizFinished = true;

    questionElement.textContent = "Тест завершён!";
    answersElement.innerHTML = "";

    if (progressBar) {
        progressBar.style.width = "100%";
    }

    if (progressText) {
        progressText.textContent = "Тест завершён!";
    }

    resultElement.textContent =
        "Твой результат: " + score + " из " + questions.length;

    if (score > bestScore) {
        bestScore = score;

        localStorage.setItem("bestScore", bestScore);

        if (bestResultElement) {
            bestResultElement.textContent =
                "Твой лучший результат: " + bestScore + " из " + questions.length;
        }
    }

    nextButton.textContent = "Пройти ещё раз";
}

if (questionElement && answersElement && nextButton && resultElement) {
    showQuestion();

    nextButton.addEventListener("click", function() {
        if (quizFinished) {
            restartQuiz();
            return;
        }

        if (selectedAnswer === null) {
            resultElement.textContent = "Сначала выбери ответ!";
            return;
        }

        if (selectedAnswer === questions[currentQuestion].correct) {
            score++;
        }

        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            finishQuiz();
        }
    });
}

const themeButton = document.getElementById("theme-button");

if (themeButton) {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
    }

    function updateThemeButton() {
        themeButton.textContent =
            document.body.classList.contains("dark-theme")
                ? "☀️ Светлая тема"
                : "🌙 Тёмная тема";
    }

    updateThemeButton();

    themeButton.addEventListener("click", function() {
        document.body.classList.toggle("dark-theme");

        const isDark = document.body.classList.contains("dark-theme");

        localStorage.setItem("theme", isDark ? "dark" : "light");

        updateThemeButton();
    });
}

const dictionary = {
    "привет": "Hello",
    "пока": "Goodbye",
    "спасибо": "Thank you",
    "пожалуйста": "Please",
    "книга": "Book",
    "дом": "House",
    "семья": "Family",
    "друг": "Friend",
    "любовь": "Love",
    "вода": "Water",
    "еда": "Food",
    "солнце": "Sun",
    "город": "City",
    "работа": "Work",
    "учёба": "Study",
    "счастье": "Happiness",
    "мечта": "Dream",
    "кошка": "Cat",
    "собака": "Dog",
    "машина": "Car"
};

const dictionaryInput = document.getElementById("dictionary-input");
const dictionaryButton = document.getElementById("dictionary-button");
const dictionaryResult = document.getElementById("dictionary-result");

if (dictionaryInput && dictionaryButton && dictionaryResult) {
    function searchWord() {
        const word = dictionaryInput.value.trim().toLowerCase();

        dictionaryResult.innerHTML = "";

        const message = document.createElement("div");

        if (word === "") {
            message.className = "alert alert-warning";
            message.textContent = "Сначала введи слово.";
        } else if (dictionary[word]) {
            message.className = "alert alert-success";
            message.textContent = word + " — " + dictionary[word];
        } else {
            message.className = "alert alert-danger";
            message.textContent = "Слово «" + word + "» не найдено в словаре.";
        }

        dictionaryResult.appendChild(message);
    }

    dictionaryButton.addEventListener("click", searchWord);

    dictionaryInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            searchWord();
        }
    });
}
