//? step 1: define quiz data

const quizData =[
    
{
    question: "what does HTML stand for?",
    options: [
    "Hypertext Transfer Markup Language",
    "Hypertext Markup language",
    "Hypertext Machine language",
    "Hyperlinks and Text Markup Language",
    ],
    correct: 1,
 },

{
    question:"Which CSS property is used to control the spacing between elements",
    options:["margin","padding","spacing", "border-spacing"],
    correct: 1,
},

{
    question:"Which HTML tag is used to create an ordered list?",
    options: ["<ul>","</li>", "<ol>","<dl>"],
    correct: 2,    
},

{
    question:"What does display: flex do?",
    options: [
        "It makes the element a flex container",
        "It hides the element",
        "It changes the text color",
        "It adds a border"
    ],
    correct: 0,
},

{
    question: "Which CSS property makes text bold?",
    options: [
      "font-style",
      "text-weight",
      "weight",
      "font-weight",
    ],
    correct: 3,
},

{
    question: "Which tag is used for navigation links?",
    options: [
      "<menu>",
      "<aside>",
      "<nav>",
      "<article>"
    ],
    correct: 2,
},

{
    question: "Which HTML element is used to create a table row?",
    options: ["<td>", "<tr>", "<th>", "<table>"],
    correct: 1,
},

{
    question: "Which CSS property changes the background color?",
    options: ["color", "bgcolor", "background-color", "background"],
    correct: 2,
},

{
    question: "Which CSS property is used to underline text?",
    options: ["text-style","decoration", "font-decoration","text-decoration"],
    correct: 3
},

{
    question: "Which CSS property controls the size of text?",
    options: ["font-weight", "font-size", "text-size", "size"],
    correct: 1,
},

{
    question: "Which CSS property is used to round corners?",
    options: ["corner-radius", "border-radius", "round","curve"],
    correct: 1,
},

{
    question: "Which CSS property sets the shadow of a box?",
    options: ["box-decoration", "shadow", "box-shadow", "element-shadow"],
    correct: 2
},

{
    question: "Which CSS property changes the cursor style?",
    options: ["cursor", "pointer", "mouse", "hover"],
    correct: 0,
},

{
    question: "Which tag is semantic in HTML5?",
    options: ["<div>", "<section>", "<span>", "<b>"],
    correct: 1,
},

{
    question: "Which attribute is used to provide alternate text for an image?",
    options: ["title", "alt", "src", "longdesc"],
    correct: 1,
},

];

//? step 2: javascript initialization

const quiz = document.querySelector("#quiz");
const scores = document.querySelector(".score");
const answerElm = document.querySelectorAll(".answer");
const [questionElm, option_1, option_2, option_3, option_4] = 
 document.querySelectorAll(
 "#question, .option_1,  .option_2, .option_3, .option_4"
);

const submitBtn = document.querySelector("#submit");

let currentQuiz = 0;
let score = 0;

// ? step 3: load quiz function

const loadQuiz = () => {
const { question, options } = quizData[currentQuiz];
console.log(options);

questionElm.innerText = `${currentQuiz + 1}: ${question}`;
scores.innerText = `Score: ${score}/${quizData.length}`;
    options.forEach(
    (curOption, index) =>
    (window[`option_${index + 1}`].innerText = curOption)
 );

};

loadQuiz();

// step 4: get selected answer function on button click

const getSeLectedOption = () => {

// first method:

//     let ans_index;
//     answerElm.forEach((curOption, index) => {
//         if (curOption.checked){
//             ans_index = index;
//     }
//     });
//     return ans_index;
// 

// seconed mothed :

let answerELement = Array.from(answerElm);
return answerELement.findIndex((curElem) => curElem.checked);

};

// deselectedAnswers

const deselectedAnswers = () => { 
    return answerElm.forEach((curElem) => (curElem.checked = false));
};

submitBtn.addEventListener("click", () => {
    const seLectedOptionIndex = getSeLectedOption();
    console.log(seLectedOptionIndex);
    if (seLectedOptionIndex === quizData[currentQuiz].correct) {
        // score += 1
        score = score + 1;
    };
    currentQuiz++;
    if (currentQuiz < quizData.length) {
        deselectedAnswers();
        loadQuiz();
    } else {
        quiz.innerHTML = `
         <div class ="result">
            <h2>🏆 Your Score: ${score}/${quizData.length} Correct Answers</h2>
            <p>Congratulations on completing the quiz!🎉</P>
            <button class="reload-button" onclick="location.reload()">Play Again</button>
         </div>
        `;
    }
});











