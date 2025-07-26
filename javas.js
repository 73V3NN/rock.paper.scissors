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
    let choise = prompt('Select Rock, Papper or Scissors').toLowerCase();
        if (choise === 'rock' ||
            choise === 'papper'||
            choise === 'scissors'){
        return getComputerChoice();
        }else{
            return "No is the response expected"
        }
    }

console.log(getHumanChoice())