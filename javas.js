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
    let choice = Number(prompt('Select 1 for Rock, 2 for Papper or 3 for Scissors'));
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



var humanScore = 0;
var computerScore = 0;




function playRound(computerChoice, humanChoice){
    if (humanChoice === 'Rock'){
        if (computerChoice === 'Scissors'){
            humanScore++;
            return 'You win! Rock beats Paper';
        } else if (computerChoice === 'Paper'){
            computerScore++;
            return 'You lose, Rock loses to Paper';
        } else if (computerChoice === 'Scissors'){
            return 'Tie, Rock equals Rock';
        }

    }else if (humanChoice === 'Paper'){
        if (computerChoice === 'Rock'){
            humanScore++;
            return 'You win! Paper beats Rock';
        } else if (computerChoice === 'Scissors'){
            computerScore++;
            return 'You lose, Paper loses to Scissors';
        } else if (computerChoice === 'Paper'){
            return 'Tie, Paper equals Paper';
        }

    } else if (humanChoice === 'Scissors'){
        if (computerChoice === 'Paper'){
            humanScore++;
            return 'You win! Scissors beats Paper';
        } else if (computerChoice === 'Rock'){
            computerScore++;
            return 'You lose, Scissors loses to Rock'
        } else if(computerChoice === 'Scissors'){
            return 'Tie, Paper equals Paper';
        }

    }
}


function playGame(){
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