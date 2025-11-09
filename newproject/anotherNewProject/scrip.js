// acssesing ////
let firstPage = document.querySelector("#first-page");
let secondPage = document.querySelector("#second-page");
let startBtn = document.querySelector(".startBtn");
let questionPara = document.querySelector(".question");
let nextButton = document.querySelector(".next-button");
let indevidualQuestion = document.querySelector(".indevidual-question");
let allQuestions = document.querySelector(".all-questions");
let previousButton = document.querySelector(".previous-button");
let answerDiv = document.querySelectorAll(".para-div");
let answerPara= document.querySelectorAll(".answer-para");
let questionNumber = 0;
let score = 0;
let comparison = 0;
const questions = [
    "Inside which HTML element do we put the JavaScript?",
    'How do you write "Hello World" in an alert box?',
    "What will typeof null return in JavaScript?",
    "What does NaN stand for in JavaScript?",
    "console.log(0.1 + 0.2 === 0.3);  What will the following code snippet return?",
    "Which symbol is used for comments in JavaScript?",
    "Which of the following is a correct way to define an arrow function in JavaScript?",
]
const questioinsArray = [
    ["<js>", "<scripting>", "<javaScript>", "<script>"],
    ['msg("Hello World");', 'alertBox("Hello World");', 'alert("Hello World");', 'msgBox("Hello World");'],
    ['"null"','"object"', '"undefined"', '"number"'],
    ["Not-a-Null", "Not-a-Number", "Negative-after-Null", "Number-after-Null"],
    ["true", "false", "undefined", "null"],
    ["<!-- Comment -->", "// Comment", "/* Comment */", "Both b and c"],
    ['let func = () => { return "Hello"; };', 'let func = => () { return "Hello"; };', 'let func = -> { return "Hello"; };', 'let func = (return "Hello");']
    
]
// answer//////////////////
const ans = [true, false];
const currectOption = [3, 2, 1, 1, 1, 3, 0];
let quentionsText;
let objQuestion;
// normalize///////////////
secondPage.classList.add("hide");
startBtn.addEventListener("click", (e) =>{
    e.stopPropagation();
    firstPage.classList.add("hide");
    secondPage.classList.remove("hide");
    answerPara[0].innerText = "1. " + questioinsArray[`${questionNumber}`][0];
    answerPara[1].innerText = "2. " + questioinsArray[`${questionNumber}`][1];
    answerPara[2].innerText = "3. " + questioinsArray[`${questionNumber}`][2];
    answerPara[3].innerText = "4. " + questioinsArray[`${questionNumber}`][3];
    score++;
})
// second page///////////////////
allQuestions.innerText = questions.length;
indevidualQuestion.innerText = 1;
nextButton.addEventListener("click", (e) =>{
    e.stopPropagation();
    if(questionNumber < questions.length - 1){
        questionNumber++;
        score++;
        questionPara.innerText = questions[questionNumber];
        indevidualQuestion.innerText = score;
        answerPara[0].innerText = "1. " + questioinsArray[`${questionNumber}`][0];
        answerPara[1].innerText = "2. " + questioinsArray[`${questionNumber}`][1];
        answerPara[2].innerText = "3. " + questioinsArray[`${questionNumber}`][2];
        answerPara[3].innerText = "4. " + questioinsArray[`${questionNumber}`][3];
        // answerPara.forEach((el) =>{
        //     if()
        // })
    }
})
previousButton.addEventListener("click", (e) =>{
    e.stopPropagation();
    if(questionNumber > 0){
        questionNumber--;
        score--;
        questionPara.innerText = questions[questionNumber];
        indevidualQuestion.innerText = score;
        answerPara[0].innerText = "1. " + questioinsArray[`${questionNumber}`][0];
        answerPara[1].innerText = "2. " + questioinsArray[`${questionNumber}`][1];
        answerPara[2].innerText = "3. " + questioinsArray[`${questionNumber}`][2];
        answerPara[3].innerText = "4. " + questioinsArray[`${questionNumber}`][3];
    }else{
        alert("Hello! it is the first question.")
    }
})




