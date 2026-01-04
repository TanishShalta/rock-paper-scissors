let userScore = 0;
let computerScore = 0;

const userScoreSpan = document.getElementById("user-score");
const computerScoreSpan = document.getElementById("computer-score");
const message = document.getElementById("message");
const choices = document.querySelectorAll(".choice");

const getComputerChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    return options[randomIndex];
};

const playGame = (userChoice) => {
    const computerChoice = getComputerChoice();

    if (userChoice === computerChoice) {
        message.textContent = `It's a draw! You both chose ${userChoice}`;
    } 
    else if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")
    ) {
        userScore++;
        userScoreSpan.textContent = userScore;
        message.textContent = `You win! ${userChoice} beats ${computerChoice}`;
    } 
    else {
        computerScore++;
        computerScoreSpan.textContent = computerScore;
        message.textContent = `You lose! ${computerChoice} beats ${userChoice}`;
    }
};

choices.forEach(choice => {
    choice.addEventListener("click", () => {
        playGame(choice.id);
    });
});
