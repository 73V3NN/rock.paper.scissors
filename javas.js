function getComputerChoice(){
    let x = Math.floor(Math.random()*100);
    if (x <= 33){
        return 'Rock'
    } else if (x <= 66) {
        return 'Paper'
    } else {
        return 'Scissors'
    }
}

function getHumanChoice(){
    let choice = Number(prompt('Select 1 for Rock, 2 for paper or 3 for Scissors'));
    if (choice === 1){
        return 'Rock'
    } else if (choice === 2){
        return 'Paper'
    } else if(choice === 3){
        return 'Scissors'
    } else {
        return 'Syntax Error'
    }
}



let humanScore = 0;
let computerScore = 0;




    function playRound(computerChoice, humanChoice){
        if (humanChoice === 'Rock'){
            if (computerChoice === 'Scissors'){
                humanScore++;
                scoreHuman.textContent = humanScore;
                divResult.textContent = 'You win! Rock beats Scissors';
            } else if (computerChoice === 'Paper'){
                computerScore++;
                scoreComputer.textContent = computerScore;
                divResult.textContent = 'You lose, Rock loses to Paper';
            } else {
                divResult.textContent = 'Tie, Rock equals Rock';
            }

        }else if (humanChoice === 'Paper'){
            if (computerChoice === 'Rock'){
                humanScore++;
                scoreHuman.textContent = humanScore;
                divResult.textContent = 'You win! Paper beats Rock';
            } else if (computerChoice === 'Scissors'){
                computerScore++;
                scoreComputer.textContent = computerScore;
                divResult.textContent = 'You lose, Paper loses to Scissors';
            } else if (computerChoice === 'Paper'){
                divResult.textContent = 'Tie, Paper equals Paper';
            }

        } else if (humanChoice === 'Scissors'){
            if (computerChoice === 'Paper'){
                humanScore++;
                scoreHuman.textContent = humanScore;
                divResult.textContent = 'You win! Scissors beats Paper';
            } else if (computerChoice === 'Rock'){
                computerScore++;
                scoreComputer.textContent = computerScore;
                divResult.textContent = 'You lose, Scissors loses to Rock'
            } else if(computerChoice === 'Scissors'){
                divResult.textContent = 'Tie, Scissors equals Scissors';
            }

        }
        winner();
    }

/*function playGame(){
    playRound(getComputerChoice(), getHumanChoice());
    console.log(humanScore);
    console.log(computerScore);
    playRound(getComputerChoice(), getHumanChoice());
    console.log(humanScore);
    console.log(computerScore);
    playRound(getComputerChoice(), getHumanChoice());
    console.log(humanScore);
    console.log(computerScore);
    playRound(getComputerChoice(), getHumanChoice());
    console.log(humanScore);
    console.log(computerScore);
    playRound(getComputerChoice(), getHumanChoice());
    console.log(humanScore);
    console.log(computerScore);
    if(humanScore<computerScore){
        return "You lose :("
    }else{
        return 'You win! :)'
    }
}

console.log(playGame())
*/


const rock = document.querySelector("#rock");
const paper = document.querySelector("#paper");
const scissors = document.querySelector("#scissors");
let divResult = document.querySelector("#result");
let scoreHuman = document.querySelector("#scoreHuman");
let scoreComputer = document.querySelector("#scoreComputer");
let winnerIs = document.querySelector("#winnerIs");

function winner(){
    if(computerScore === 5){
         winnerIs.textContent = "The winner is computer"
    } else if(humanScore === 5){
        winnerIs.textContent = "The winner is human"
    }
}
   

scoreHuman.textContent = humanScore;
scoreComputer.textContent = computerScore;  

rock.addEventListener("click", () => {
    playRound(getComputerChoice(), "Rock")
});

paper.addEventListener("click", () => {
    playRound(getComputerChoice(), "Paper")
});

scissors.addEventListener("click", () => {
    playRound(getComputerChoice(), "Scissors")
});
