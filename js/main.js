const quiz = [
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "Home Tool Markup Language",
            "Hyper Transfer Machine Language",
            "High Text Main Language"
        ],
        correct: "Hyper Text Markup Language"
    },

    {
        question: "Which language is used for styling web pages?",
        answers: [
            "HTML",
            "CSS",
            "Python",
            "PHP"
        ],
        correct: "CSS"
    },

    {
        question: "Which language is used for web interactivity?",
        answers: [
            "JavaScript",
            "CSS",
            "HTML",
            "SQL"
        ],
        correct: "JavaScript"
    },

    {
        question: "Which symbol is used for IDs in CSS?",
        answers: [
            ".",
            "#",
            "*",
            "@"
        ],
        correct: "#"
    },

    {
        question: "Which tag creates a paragraph?",
        answers: [
            "<h1>",
            "<div>",
            "<p>",
            "<span>"
        ],
        correct: "<p>"
    }
];

const qs= document.getElementById("question")
const answer= document.querySelectorAll(".answer")

let current=0
let score=0

load()
function load(){

qs.textContent=quiz[current].question
answer.forEach((btn,i) => {
btn.textContent=quiz[current].answers[i]
});
}


answer.forEach(btn => {
 
btn.addEventListener("click",function(){
if(btn.textContent===quiz[current].correct){
score++
}
current++
if (current<quiz.length) {
    load()
} else {
  showscore()  
}

})  

});

function showscore(){

const contain=document.querySelector(".contain")

contain.innerHTML=`
<h1 class="tscore">your score:</h1>
<h1 class:snum>${score}/${quiz.length}</h1>
<button onclick="resettest()" class="reset">Redo Quiz</button>
`

}

function resettest(){
score=0
current=0
location.reload()
}

