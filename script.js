let playerScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll('.choice');


const genCompChoice=()=>{
    const options=['rock','paper','scissors'];
   let randIdx = Math.floor(Math.random()*3);
   return options[randIdx];
}
const drawGame=()=>{
    console.log('Game is a draw');
}
const playGame=(playerChoice)=>{
    console.log('player choice =',playerChoice)
    const computerChoice=genCompChoice();
    console.log('computer choice =',computerChoice)
    if(playerChoice===computerChoice){
        drawGame();
    }
    else if(
        (playerChoice==='rock' && computerChoice==='scissors') ||
        (playerChoice==='paper' && computerChoice==='rock') ||
        (playerChoice==='scissors' && computerChoice==='paper')
    ){
        playerScore++;
        console.log('Player wins this round');
    }
    else{
        computerScore++;
        console.log('Computer wins this round');
    } 
}


choices.forEach((choice) => {
    choice.addEventListener('click',(e) => {
        const playerChoice=choice.getAttribute('id');
        playGame(playerChoice);
    })
})