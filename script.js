// ===== DOM References =====
const configContainer = document.querySelector(".config-container");
const quizContainer = document.querySelector(".quiz-container");
const resultContainer = document.querySelector(".result-container");

const categoryBtns = document.querySelectorAll(".category-options .option-btn");
const questionCountBtns = document.querySelectorAll(".question-options .option-btn");
const startQuizBtn = document.querySelector(".start-quiz-btn");

const questionText = document.querySelector(".question-text");
const optionsList = document.querySelector(".options-list");
const questionTotal = document.querySelector(".question-total");
const nextQuestionBtn = document.querySelector(".next-question-btn");

const quizTimer = document.querySelector(".quiz-timer");
const timeDuration = document.querySelector(".time-duration");

const finalScoreEl = document.querySelector(".final-score");
const totalScoreEl = document.querySelector(".total-score");
const playAgainBtn = document.querySelector(".play-again-btn");

// ===== State =====
const TIME_LIMIT = 15; // seconds per question

let selectedCategory = "programming";
let selectedQuestionCount = 10;
let quizQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timerInterval = null;
let timeLeft = TIME_LIMIT;

// ===== Config screen: category & question-count selection =====
categoryBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedCategory = btn.dataset.category;
  });
});

questionCountBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    questionCountBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedQuestionCount = parseInt(btn.dataset.count, 10);
  });
});

// ===== Helpers =====
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function showScreen(screenToShow) {
  [configContainer, quizContainer, resultContainer].forEach((el) =>
    el.classList.remove("active")
  );
  screenToShow.classList.add("active");
}

// ===== Start Quiz =====
startQuizBtn.addEventListener("click", () => {
  const categoryData = questions.find((q) => q.category === selectedCategory);
  quizQuestions = shuffleArray(categoryData.questions).slice(0, selectedQuestionCount);

  currentQuestionIndex = 0;
  score = 0;

  showScreen(quizContainer);
  loadQuestion();
});

// ===== Load a Question =====
function loadQuestion() {
  const currentQuestion = quizQuestions[currentQuestionIndex];

  questionText.textContent = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;
  questionTotal.textContent = `${currentQuestionIndex + 1} of ${quizQuestions.length} Questions`;

  optionsList.innerHTML = "";
  nextQuestionBtn.disabled = true;

  currentQuestion.options.forEach((optionText, index) => {
    const li = document.createElement("li");
    li.classList.add("option");
    li.textContent = optionText;
    li.addEventListener("click", () => selectOption(li, index));
    optionsList.appendChild(li);
  });

  startTimer();
}

// ===== Handle Answer Selection =====
function selectOption(selectedLi, selectedIndex) {
  clearInterval(timerInterval);
  lockOptions(selectedLi, selectedIndex);
}

function lockOptions(selectedLi, selectedIndex) {
  const currentQuestion = quizQuestions[currentQuestionIndex];
  const options = optionsList.querySelectorAll(".option");

  options.forEach((opt, index) => {
    opt.classList.add("disabled");
    if (index === currentQuestion.correctAnswer) {
      opt.classList.add("correct");
    }
  });

  if (selectedLi && selectedIndex !== currentQuestion.correctAnswer) {
    selectedLi.classList.add("incorrect");
  } else if (selectedLi) {
    score++;
  }

  nextQuestionBtn.disabled = false;
}

// ===== Timer =====
function startTimer() {
  timeLeft = TIME_LIMIT;
  timeDuration.textContent = `${timeLeft}s`;
  quizTimer.classList.remove("danger");

  timerInterval = setInterval(() => {
    timeLeft--;
    timeDuration.textContent = `${timeLeft}s`;

    if (timeLeft <= 5) {
      quizTimer.classList.add("danger");
    }

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      lockOptions(null, -1); // time ran out: no answer selected
    }
  }, 1000);
}

// ===== Next Question =====
nextQuestionBtn.addEventListener("click", () => {
  currentQuestionIndex++;

  if (currentQuestionIndex < quizQuestions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

// ===== Result Screen =====
function showResult() {
  clearInterval(timerInterval);
  showScreen(resultContainer);

  finalScoreEl.textContent = score;
  totalScoreEl.textContent = quizQuestions.length;
}

// ===== Play Again =====
playAgainBtn.addEventListener("click", () => {
  showScreen(configContainer);
});
