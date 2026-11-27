const questions = [
    {
        question:"Which is the largest animal on earth",
        answers: [
            { text: "Shark" , correct:false},
            { text: "Blue whale" , correct:true},
            { text: "Elephant" , correct:false},
            { text: "Giraffe" , correct:false},
        ]
    }, 
    {
    question: "Which planet is known as the Red Planet?",
    answers: [
        { text: "Venus", correct: false },
        { text: "Mars", correct: true },
        { text: "Jupiter", correct: false },
        { text: "Saturn", correct: false },
    ]
},
{
    question: "What is the capital of Japan?",
    answers: [
        { text: "Seoul", correct: false },
        { text: "Beijing", correct: false },
        { text: "Tokyo", correct: true },
        { text: "Bangkok", correct: false },
    ]
},
{
    question: "How many continents are there on Earth?",
    answers: [
        { text: "Five", correct: false },
        { text: "Six", correct: false },
        { text: "Seven", correct: true },
        { text: "Eight", correct: false },
    ]
},
{
    question: "Which gas do plants absorb from the atmosphere?",
    answers: [
        { text: "Oxygen", correct: false },
        { text: "Nitrogen", correct: false },
        { text: "Carbon dioxide", correct: true },
        { text: "Hydrogen", correct: false },
    ]
},
{
    question: "Who invented the telephone?",
    answers: [
        { text: "Thomas Edison", correct: false },
        { text: "Alexander Graham Bell", correct: true },
        { text: "Isaac Newton", correct: false },
        { text: "Albert Einstein", correct: false },
    ]
}
];

const questionElement = document.getElementById('question');
const answerButton = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQustion();
}

function showQustion() {

    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + " ." + currentQuestion.
    question;


    currentQuestion.answers.forEach(answer =>{ 
const button =document.createElement("button");
button.innerHTML = answer.text;
button.classList.add("btn")
;
answerButton.appendChild(button);
if(answer.correct) {
    button.dataset.correct = answer.correct;
}
button.addEventListener("click" , selectAnswer);

});
};

function resetState() {
    nextButton.style.display = "none";
    while(answerButton.firstChild) {
        answerButton.removeChild(answerButton.firstChild);
    }
}
function selectAnswer(e) {
const selectedBtn = e.target;
const isCorrect = selectedBtn.dataset.correct === "true";
if (isCorrect) {
selectedBtn.classList.add("correct");
score++;
} else {
    selectedBtn.classList.add("incorrect");
}
Array.from(answerButton.children).forEach(button =>{
    if(button.dataset.correct === "true") {
        button.classList.add("correct");
    }
    button.disabled = true;
});
nextButton.style.display = "block";
}


function showScore() {
    resetState();
    questionElement.innerHTML = `You Scored ${score} out of ${questions.length} !`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length) {
        showQustion();
    } else {
        showScore();
    }
}


nextButton.addEventListener ("click" , ()=> {
    if(currentQuestionIndex < questions.length) {
        handleNextButton();
    }else {
        startQuiz();
    }
})
startQuiz();