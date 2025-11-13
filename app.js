const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "HyperText Markup Language", correct: true },
      { text: "HighText Machine Language", correct: false },
      { text: "HyperText and Links Markup Language", correct: false },
      { text: "Home Tool Markup Language", correct: false }
    ]
  },
  {
    question: "Which language is used for styling web pages?",
    answers: [
      { text: "HTML", correct: false },
      { text: "CSS", correct: true },
      { text: "Python", correct: false },
      { text: "Java", correct: false }
    ]
  },
  {
    question: "Which language controls web page behavior?",
    answers: [
      { text: "JavaScript", correct: true },
      { text: "C++", correct: false },
      { text: "Python", correct: false },
      { text: "SQL", correct: false }
    ]
  },
  {
    question: "What does CSS stand for?",
    answers: [
      { text: "Creative Style System", correct: false },
      { text: "Computer Style Sheet", correct: false },
      { text: "Cascading Style Sheets", correct: true },
      { text: "Colorful Style Sheet", correct: false }
    ]
  }
];

const questionElement = document.getElementById("question");
const answersContainer = document.getElementById("answers");
const nextButton = document.getElementById("next-btn");
const resultBox = document.getElementById("result-box");
const quizBox = document.getElementById("quiz-box");
const scoreText = document.getElementById("score-text");
const restartBtn = document.getElementById("restart-btn");
const reviewContainer = document.getElementById("review");

let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  userAnswers = [];
  quizBox.classList.remove("hidden");
  resultBox.classList.add("hidden");
  showQuestion();
}

function showQuestion() {
  resetState();
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.textContent = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("btn");
    button.addEventListener("click", () => selectAnswer(answer.correct, answer.text, button));
    answersContainer.appendChild(button);
  });
}

function resetState() {
  nextButton.classList.add("hidden");
  answersContainer.innerHTML = "";
}

function selectAnswer(correct, selectedText, button) {
  const buttons = document.querySelectorAll(".answers .btn");
  buttons.forEach(btn => btn.disabled = true);

  userAnswers.push({
    question: questions[currentQuestionIndex].question,
    selected: selectedText,
    correctAnswer: questions[currentQuestionIndex].answers.find(a => a.correct).text,
    isCorrect: correct
  });

  if (correct) {
    button.style.background = "linear-gradient(135deg, #28a745, #5cff7f)";
    score++;
  } else {
    button.style.background = "linear-gradient(135deg, #ff4d4d, #ff8080)";
  }

  nextButton.classList.remove("hidden");
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
  scoreText.textContent = `You scored ${score} out of ${questions.length}`;
  showReview();
}

function showReview() {
  reviewContainer.innerHTML = "";
  userAnswers.forEach((ans, index) => {
    const div = document.createElement("div");
    div.classList.add("review-item");
    div.innerHTML = `
      <h3>${index + 1}. ${ans.question}</h3>
      <p>Your Answer: <span class="${ans.isCorrect ? 'correct' : 'wrong'}">${ans.selected}</span></p>
      <p>Correct Answer: <span class="correct">${ans.correctAnswer}</span></p>
    `;
    reviewContainer.appendChild(div);
  });
}

restartBtn.addEventListener("click", startQuiz);

startQuiz();
