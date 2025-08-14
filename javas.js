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
    let choise = Number(prompt('Select 1 for Rock, 2 for Papper or 3 for Scissors'));
    if (choise === 1){
        return 'Rock'
    } else if (choise === 2){
        return 'Paper'
    } else if(choise === 3){
        return 'Scissors'
    } else {
        return 'Syntax Error'
    }
}

console.log(getHumanChoice())