const questions = [
"Where Did We First Meet ?",
"What is my favorite nickname for you ?",
"What is our special day?",
"What food do we love eating together ?",
"What color reminds you of me ?",
"Whic Place to your we see on feature ?",
"What song reminds you of us ?",
"Tell me about single word ?",
"What makes our relationship strong ?",
"Will you stay with me forever ?"
];

let current = 0;
let answers = [];

const quiz = document.getElementById("quiz");
const nextBtn = document.getElementById("nextBtn");
const progress = document.getElementById("progress");
const result = document.getElementById("result");
const answerList = document.getElementById("answerList");

function loadQuestion(){
    progress.innerText = `Question ${current+1} of ${questions.length}`;

    quiz.innerHTML = `
        <div class="question">${questions[current]}</div>
        <input type="text" class="shoe-input" id="userAnswer" placeholder="Type your beautiful answer here 💕">
    `;
}

nextBtn.addEventListener("click", () => {
    const userInput = document.getElementById("userAnswer").value.trim();

    if(userInput === ""){
        alert("Please fill the answer 🖤!!");
        return;
    }

    answers.push(userInput);
    current++;

    if(current < questions.length){
        loadQuestion();
    }else{
        showResult();
    }
});

function showResult(){
    quiz.classList.add("hidden");
    nextBtn.classList.add("hidden");
    result.classList.remove("hidden");

    questions.forEach((q, i) => {
        const div = document.createElement("div");
        div.classList.add("answer-card");
        div.innerHTML = `<strong>Q${i+1}:</strong> ${q}<br>
                         <strong>Your Answer:</strong> ${answers[i]}`;
        answerList.appendChild(div);
    });
}

loadQuestion();