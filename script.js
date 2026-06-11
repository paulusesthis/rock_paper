let userchoice;
let results = document.getElementById("result");
const values = ['rock', 'paper', 'scissors'];
let userScore = Number(localStorage.getItem('userscore'));
let computerScore = Number(localStorage.getItem('compscore'));
let scoreBoard = document.getElementById("score");

scoreBoard.innerHTML = `You: ${userScore} | Computer: ${computerScore}`;
results.innerHTML = localStorage.getItem('result');

function setUserChoice(val) {
    userchoice = val;
    console.log("User Picked " + val);

    playGame();
}

function playGame() {
    let compchoice = values[Math.floor(Math.random() * 3)];
    console.log("Computer Picked " + compchoice)

    if (userchoice === compchoice) {
        results.innerHTML = "You Draw 🤝";
    } else if (userchoice === 'rock' && compchoice == 'scissors') {
        //alert("You chose rock, computer chose scissors. You win 🎉");
        results.innerHTML = "You Win 🎉";
        userScore++;
    } else if (userchoice === 'paper' && compchoice == 'rock') {
        //alert("You chose paper, computer chose rock. You win 🎉");
        results.innerHTML = "You Win 🎉";
        userScore++;
    } else if (userchoice === 'scissors' && compchoice == 'paper') {
        results.innerHTML = "You Win 🎉";
        userScore++;
    } else {
        //alert("You lose 😢")
        results.innerHTML = "You lose 😢"
        computerScore++;
    }

    localStorage.setItem('userscore', String(userScore));
    localStorage.setItem('compscore', String(computerScore));
    localStorage.setItem('result', results.innerHTML);

    scoreBoard.innerHTML = `You: ${userScore} | Computer: ${computerScore}`;
}

function resetScores() {
    userScore = 0;
    computerScore = 0;

    localStorage.setItem('result', "");
    localStorage.setItem('userscore', 0);
    localStorage.setItem('compscore', 0);

    scoreBoard.innerHTML = `You: ${userScore} | Computer: ${computerScore}`;
    results.innerHTML = " ";
}