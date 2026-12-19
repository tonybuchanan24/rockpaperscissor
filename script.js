
/*
receive an input from the user (input will be rock paper or scissors) convert each based on the key  below.

1 = rock 
2 = paper
3 = scissors

check if the users number is 1 2 or 3


1 beats 3
2 beats 1 
3 beats 2

computer will generate a number between 1 and 3 that will correspond to rock paper or scissors. 

based on the key above compare the users input to the genated one put a respons.a

each time the user adds an input generate a new number from 1 to 3.

if the users input 'beats the generated number input' display  "You won this time!"

if the generated number beats the user's input display "Computer won this time!"
*/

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

function playRound(user, computer){
    if (computer === 'Rock' && user === 'Paper'){
        return 'You Win!' + ' You Chose ' + user + ', I Chose ' + computer
    } else if (computer === 'Paper' && user === 'Scissors'){
        return 'You Win!' + ' You Chose ' + user + ', I Chose ' + computer
    } else if (computer === 'Scissors' && user === 'Rock'){
        return 'You Win!' + ' You Chose ' + user + ', I Chose ' + computer
    } else if (computer === user){
        return "It's a Tie!" + ' You Chose ' + user + ', I Chose ' + computer
    } else {
        return 'You Lose!' + ' You Chose ' + user + ', I Chose ' + computer
    };
}

console.log(playRound(userChoice(3),computerInput()));


// exucute plaRound and determine winner
// roundWinner adds point 
// check if players have 2 point.
// two points gameWinner.







// create a scoreTally for user and computer
// let the score tall equal zero to begin with and add 1 each time player gets a win.
// when winner determine make playRound return a value for either user or player
// the returned value will be returned to scoreTally
// create a scoreBoard for each player to display the scoreTally
// get user amount of tally
// get computer amount of tally
// bestTwoOfThree, if someone has two while the other has 1 or 0, the person with 2 wins game else 3 tallys to win.




// function userInput(1,2,3){
// let number = userChoice();
// if (number === 1){
//     return 'Rock'
// } else if (number === 2){
//     return 'Paper'
// } else if (number === 3){
//     return 'Scissors'
// }
// }


// function playGame(){
//     let userInput = param;
//     if (userInput === 'Rock' && computerInput === 'Scissors'){
//         return 'You Win!'
//     } else if (userInput === 'Paper' && computerInput === 'Rock'){
//         return 'You Win!'
//     } else if (userInput === 'Scissors' && computerInput === 'Paper'){
//         return 'You Win!'
//     } else if (userInput === computerInput){
//         return "It's a Tie!"
//     } else {
//         return 'You Lose!'
//     }
// };

