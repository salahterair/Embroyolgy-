// The complete array of 30 quiz questions and answers on general embryology.
const questions = [
    {
        question: "What is the process of a sperm and an ovum fusing to form a single cell?",
        answers: [
            { text: "Ovulation", correct: false },
            { text: "Fertilization", correct: true },
            { text: "Gametogenesis", correct: false },
            { text: "Implantation", correct: false },
        ]
    },
    {
        question: "During which week of development does the heart begin to beat?",
        answers: [
            { text: "Week 2", correct: false },
            { text: "Week 4", correct: true },
            { text: "Week 6", correct: false },
            { text: "Week 8", correct: false },
        ]
    },
    {
        question: "The inner cell mass of the blastocyst will develop into the:",
        answers: [
            { text: "Trophoblast", correct: false },
            { text: "Placenta", correct: false },
            { text: "Embryo proper", correct: true },
            { text: "Chorion", correct: false },
        ]
    },
    {
        question: "The process of rapid mitotic divisions after fertilization is called:",
        answers: [
            { text: "Gastrulation", correct: false },
            { text: "Neurulation", correct: false },
            { text: "Cleavage", correct: true },
            { text: "Organogenesis", correct: false },
        ]
    },
    {
        question: "What is the name of the hollow ball of cells that implants in the uterine wall?",
        answers: [
            { text: "Morula", correct: false },
            { text: "Zygote", correct: false },
            { text: "Blastocyst", correct: true },
            { text: "Gastrula", correct: false },
        ]
    },
    {
        question: "The three primary germ layers formed during gastrulation are:",
        answers: [
            { text: "Ectoderm, Mesoderm, Endoderm", correct: true },
            { text: "Epiblast, Hypoblast, Amnion", correct: false },
            { text: "Trophoblast, Inner Cell Mass, Yolk Sac", correct: false },
            { text: "Neural tube, Notochord, Somites", correct: false },
        ]
    },
    {
        question: "Which germ layer gives rise to the nervous system and epidermis?",
        answers: [
            { text: "Ectoderm", correct: true },
            { text: "Mesoderm", correct: false },
            { text: "Endoderm", correct: false },
            { text: "Hypoblast", correct: false },
        ]
    },
    {
        question: "The notochord primarily develops from which germ layer?",
        answers: [
            { text: "Ectoderm", correct: false },
            { text: "Mesoderm", correct: true },
            { text: "Endoderm", correct: false },
            { text: "Epiblast", correct: false },
        ]
    },
    {
        question: "The process of forming the neural tube is called:",
        answers: [
            { text: "Gastrulation", correct: false },
            { text: "Neurulation", correct: true },
            { text: "Organogenesis", correct: false },
            { text: "Somitogenesis", correct: false },
        ]
    },
    {
        question: "Which structure becomes the primary source of nutrients for the embryo before the placenta is fully functional?",
        answers: [
            { text: "Amniotic sac", correct: false },
            { text: "Chorion", correct: false },
            { text: "Yolk sac", correct: true },
            { text: "Allantois", correct: false },
        ]
    },
    {
        question: "The extra-embryonic membrane that forms the fluid-filled sac protecting the embryo is the:",
        answers: [
            { text: "Chorion", correct: false },
            { text: "Amnion", correct: true },
            { text: "Yolk sac", correct: false },
            { text: "Allantois", correct: false },
        ]
    },
    {
        question: "What is the term for the developing human from weeks 3 to 8 of gestation?",
        answers: [
            { text: "Zygote", correct: false },
            { text: "Fetus", correct: false },
            { text: "Embryo", correct: true },
            { text: "Morula", correct: false },
        ]
    },
    {
        question: "Implantation of the blastocyst typically occurs at which week?",
        answers: [
            { text: "Week 1", correct: false },
            { text: "Week 2", correct: true },
            { text: "Week 3", correct: false },
            { text: "Week 4", correct: false },
        ]
    },
    {
        question: "The outer layer of the blastocyst that gives rise to the placenta is the:",
        answers: [
            { text: "Inner cell mass", correct: false },
            { text: "Hypoblast", correct: false },
            { text: "Trophoblast", correct: true },
            { text: "Epiblast", correct: false },
        ]
    },
    {
        question: "The process of forming all major organ systems is called:",
        answers: [
            { text: "Cleavage", correct: false },
            { text: "Gastrulation", correct: false },
            { text: "Organogenesis", correct: true },
            { text: "Neurulation", correct: false },
        ]
    },
    {
        question: "Which of the following develops from the ectoderm?",
        answers: [
            { text: "Heart", correct: false },
            { text: "Brain", correct: true },
            { text: "Liver", correct: false },
            { text: "Skeletal muscles", correct: false },
        ]
    },
    {
        question: "The fetal stage of development begins at:",
        answers: [
            { text: "Fertilization", correct: false },
            { text: "Week 3", correct: false },
            { text: "Week 9", correct: true },
            { text: "Birth", correct: false },
        ]
    },
    {
        question: "What is the primary function of the chorion?",
        answers: [
            { text: "To produce amniotic fluid", correct: false },
            { text: "To protect the yolk sac", correct: false },
            { text: "To form the embryonic part of the placenta", correct: true },
            { text: "To house the umbilical cord", correct: false },
        ]
    },
    {
        question: "Somites, which give rise to vertebrae and skeletal muscle, are formed from which germ layer?",
        answers: [
            { text: "Ectoderm", correct: false },
            { text: "Endoderm", correct: false },
            { text: "Mesoderm", correct: true },
            { text: "Trophoblast", correct: false },
        ]
    },
    {
        question: "The primitive streak appears during which week of development?",
        answers: [
            { text: "Week 1", correct: false },
            { text: "Week 2", correct: false },
            { text: "Week 3", correct: true },
            { text: "Week 4", correct: false },
        ]
    },
    {
        question: "The formation of the three-layered embryo (trilaminar disc) is completed during:",
        answers: [
            { text: "Cleavage", correct: false },
            { text: "Gastrulation", correct: true },
            { text: "Neurulation", correct: false },
            { text: "Implantation", correct: false },
        ]
    },
    {
        question: "What is the role of the amnion?",
        answers: [
            { text: "Nutrient exchange", correct: false },
            { text: "Waste removal", correct: false },
            { text: "Physical protection and temperature regulation", correct: true },
            { text: "Blood cell formation", correct: false },
        ]
    },
    {
        question: "The primitive gut is formed from which germ layer?",
        answers: [
            { text: "Ectoderm", correct: false },
            { text: "Mesoderm", correct: false },
            { text: "Endoderm", correct: true },
            { text: "Trophoblast", correct: false },
        ]
    },
    {
        question: "At the end of the embryonic period (week 8), the developing human is characterized by:",
        answers: [
            { text: "Just a few cells", correct: false },
            { text: "The presence of all major organ systems", correct: true },
            { text: "Complete organ maturation", correct: false },
            { text: "Rapid growth in size", correct: false },
        ]
    },
    {
        question: "The process of compaction, where cells in the morula get tightly packed, occurs at which cell stage?",
        answers: [
            { text: "2-cell stage", correct: false },
            { text: "4-cell stage", correct: false },
            { text: "8-cell stage", correct: true },
            { text: "16-cell stage", correct: false },
        ]
    },
    {
        question: "The placenta is formed from both embryonic and maternal tissues. The embryonic portion is derived from:",
        answers: [
            { text: "Hypoblast", correct: false },
            { text: "Amnion", correct: false },
            { text: "Chorion", correct: true },
            { text: "Yolk sac", correct: false },
        ]
    },
    {
        question: "What is the term for a fertilized ovum?",
        answers: [
            { text: "Morula", correct: false },
            { text: "Blastocyst", correct: false },
            { text: "Zygote", correct: true },
            { text: "Gastrula", correct: false },
        ]
    },
    {
        question: "The formation of the spinal cord and brain from the neural tube is an example of:",
        answers: [
            { text: "Gastrulation", correct: false },
            { text: "Organogenesis", correct: true },
            { text: "Cleavage", correct: false },
            { text: "Fertilization", correct: false },
        ]
    },
    {
        question: "During which week does the embryo fold into its final cylindrical shape?",
        answers: [
            { text: "Week 1", correct: false },
            { text: "Week 2", correct: false },
            { text: "Week 3", correct: false },
            { text: "Week 4", correct: true },
        ]
    },
    {
        question: "The fetal period (starting at week 9) is primarily a time of:",
        answers: [
            { text: "Formation of germ layers", correct: false },
            { text: "Rapid cell division", correct: false },
            { text: "Growth and maturation of organs", correct: true },
            { text: "Implantation", correct: false },
        ]
    }
];

// Get HTML elements by their ID
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const feedbackElement = document.getElementById("feedback");

// Initialize variables for the quiz state
let currentQuestionIndex = 0;
let score = 0;

// Function to start the quiz
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    feedbackElement.innerHTML = "";
    showQuestion();
}

// Function to display the current question
function showQuestion() {
    resetState(); // Clear previous state
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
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

// Function to clear the previous question's elements
function resetState() {
    nextButton.style.display = "none";
    feedbackElement.innerHTML = "";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

// Function to handle an answer selection
function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
        feedbackElement.innerHTML = "Correct!";
        feedbackElement.style.color = "#28a745";
    } else {
        selectedBtn.classList.add("incorrect");
        feedbackElement.innerHTML = "Incorrect!";
        feedbackElement.style.color = "#dc3545";
    }
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

// Function to show the final score
function showScore() {
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

// Function to handle the next button click
function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

// Event listener for the next button
nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

// Start the quiz when the page loads
startQuiz();