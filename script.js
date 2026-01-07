let playerScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll('.choice');
const msg=document.querySelector('#msg');
const userScoreSpan=document.querySelector('#player-score');
const compScoreSpan=document.querySelector('#computer-score');


const genCompChoice=()=>{
    const options=['rock','paper','scissors'];
   let randIdx = Math.floor(Math.random()*3);
   return options[randIdx];
}
const drawGame=()=>{
    msg.innerText='Game is a draw';
    msg.style.backgroundColor='lightgray';
}
const showWinner=(playerWin)=>{
    if (playerWin){
        msg.innerText='YOU WIN!';
        msg.style.backgroundColor='lightgreen';
    }
    else{
        msg.innerText='YOU LOSE!';
        msg.style.backgroundColor='lightcoral';
    }
};
const playGame=(playerChoice)=>{
    const computerChoice=genCompChoice();
    if(playerChoice===computerChoice){
        drawGame();
    }
    else if(
        (playerChoice==='rock' && computerChoice==='scissors') ||
        (playerChoice==='paper' && computerChoice==='rock') ||
        (playerChoice==='scissors' && computerChoice==='paper')
    ){
        playerScore++;
        userScoreSpan.innerText=playerScore;
        showWinner(true);

    }
    else{
        computerScore++;
        compScoreSpan.innerText=computerScore;
        showWinner(false);
    } 
}


choices.forEach((choice) => {
    choice.addEventListener('click',(e) => {
        const playerChoice=choice.getAttribute('id');
        playGame(playerChoice);
    })
})