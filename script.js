function getComputerChoice(){
    const randomNumber = Math.floor(Math.random() * 3) + 1;

    return randomNumber;
}

function computerInput() {
let number = getComputerChoice();
if (number === 1){
    return 'Rock'
} else if (number === 2){
    return 'Paper'
} else if (number === 3){
    return 'Scissors'
}
}

function userChoice(input){
    if (input === 1){
        return 'Rock'
    } else if (input === 2){
        return 'Paper'
    } else if (input === 3){
        return 'Scissors'
    }

}

let userHand = userChoice(1)
let computerHand = computerInput ()

let userPoints = 0
let computerPoints = 0

function playRound(userHand, computerHand){
    if (computerHand === 'Rock' && userHand === 'Paper'){
        return  'You Win'
    } else if (computerHand === 'Paper' && userHand === 'Scissors'){
        return 'You Win'
    } else if (computerHand === 'Scissors' && userHand === 'Rock'){
        return 'You Win'
    } else if (computerHand === userHand){
        return 'It was a Tie'
    } else {
        return 'You Lose'
    };
}

function scoreKeeper(result){
    if(result === 'You Win'){
        userPoints++
        return userPoints
    } else if (result === 'You Lose'){
        computerPoints++
        return computerPoints
    } else if (result === 'It was a Tie'){
        return 'It was a Tie'
    };
}

function roundWinner(){
    if(computerPoints > userPoints){
        let winner = 'Me'
        return winner
    } else if(computerPoints < userPoints){
        let winner = 'You'
        return winner
    } else{
        return 'Tie'
    }
}

function playGame(){
    for (let i = 0; i < 5; i++){
        let userHand = userChoice(1)
        let computerHand = computerInput()
        let roundResult = playRound(userHand, computerHand)
        let result = roundResult
        
        playRound(userHand,computerHand)
        scoreKeeper(result)

        console.log(`You chose ${userHand}, and I chose ${computerHand}, ${result}`)
    } 
}


console.log(playGame())
console.log(`Your Points = ${userPoints}\nMy Points = ${computerPoints}`)
console.log(roundWinner())