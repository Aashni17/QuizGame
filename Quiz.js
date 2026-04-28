const questions = [
    {
        question: "How many types of headings present in html?",
        answers: [
            { text: "4", correct: false },
            { text: "6", correct: true },
            { text: "5", correct: false },
            { text: "3", correct: false },
        ]
    },
    {
        question: "Which CSS is used for external files?",
        answers: [
            { text: "internal", correct: false },
            { text: "inline", correct: false },
            { text: "external", correct: true },
            { text: "none of the above", correct: false },
        ]

    },
    {
        question: "Which selector is used in css for unique element?",
        answers: [
            { text: "id", correct: true },
            { text: "universal", correct: false },
            { text: "group", correct: false },
            { text: "class", correct: false },
        ]

    },
    {
        question: "What is the full form of CSS?",
        answers: [
            { text: "Content Styling Sheet", correct: false },
            { text: "Cascading Styling Sheet", correct: false },
            { text: "Create Style Sheet", correct: false },
            { text: "Cascading Style Sheet", correct: true },
        ]

    },
    {
        question: "Which statement is used for the coloring the text?",
        answers: [
            { text: "text-color", correct: false },
            { text: "color", correct: true },
            { text: "background-color", correct: false },
            { text: "background", correct: false },
        ]

    },
    {
        question: "Which of them is not a attribute of image tag?",
        answers: [
            { text: "src", correct: false },
            { text: "height", correct: false },
            { text: "alt", correct: false },
            { text: "none of the above", correct: true },
        ]

    }
];
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];            //display question
    let questioNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questioNo + ". " + currentQuestion.question;


    currentQuestion.answers.forEach(answer => {                       //display answer
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);

    });
}
function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}
function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    }
    else {
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}
function showScore() {
    resetState();
    questionElement.innerHTML = `Your scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    }
    else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    }
    else {
        startQuiz();
    }
})

startQuiz();     