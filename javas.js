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

console.log(getComputerChoice())