document.write("Mini Quiz App!");

function checkAnswer() {
//function to check answers will be implemented here
let questiolns = [
    { question : "1. What is the capital of USA?", answer : "Washington D.C." },
    { question : "2. What is 2 + 2?", answer : "4" },
    { question : "3. What is the color of the sky?", answer : "Blue" }
];
let userAnswers = [ document.getElementById("q1").value,
                    document.getElementById("q2").value,
                    document.getElementById("q3").value ];

let output = "<ol>";
for(let i=0; i<questiolns.length; i++) 
    {
    let result = "";
    if(questions[i].answer.toLowerCase() === userAnswers[i].toLowerCase()) {
        result = "Correct";
    } else {
        result="Incorrect";
    }
    output += "<li>" + questions[i].question + "<br> Your answer: " + userAnswers[i] + "<br> Result" + result + "</li><br>";
    console.log("Question" , questions[i]. question);
    console.log("User Answer" , userAnswers[i]);
    console.log("Result" , result);
    }

    output += "</ol>";
document.getElementById("quizOutput").innerHTML = output;

}