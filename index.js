
     let computerMov = '';
function pickComputerMov(){
  const randomNumber= Math.random();

  if(randomNumber >= 0 && randomNumber < 1/3){
   computerMov='rock';
  }
  else if (randomNumber >= 1/3 && randomNumber < 2/3){
    computerMov='paper';
  }
  else if (randomNumber >= 2/3 && randomNumber<1){
   computerMov='Scissors';
  }
   
}

let score = {
  Win : 0,
  Lose : 0 ,
  Tie : 0
}


function palyGame(playerMov){
  let result = '';
  if(playerMov === 'rock'){
      
  if(computerMov === 'rock'){
    result = 'Tie.';
  }

  else if (computerMov === 'paper'){
    result = 'You lose.';
  }
  else if(computerMov === 'Scissors'){
    result = 'You win.';
  }
}

else if (playerMov === 'paper'){

    if(computerMov=== 'paper'){
      result = 'Tie.';
    }
    else if (computerMov=== 'rock'){
      result = 'You win.';
    }
    else if (computerMov=== 'Scissors'){
      result = 'You lose.';
    }
}

else if (playerMov === 'Scissors'){
  if(computerMov=== 'Scissors'){
    result = 'Tie.'
   }
   else if (computerMov === 'paper'){
    result = 'You win.';
   }
    else if (computerMov === 'rock'){
      result = 'You lose.';
    }
}


  if(result === 'You win.'){
   score.Win += 1;
  }
  else if (result === 'You lose.'){
    score.Lose += 1;
  }
  else if(result === 'Tie.'){
    score.Tie += 1;
  }
   document.querySelector('.The-result1').innerHTML=`${result}`;
   document.querySelector('.The-result2').innerHTML=`You
   <img src="images/${playerMov}-emoji.png" alt="Photo Not Found" class="images">
    <img src="images/${computerMov}-emoji.png" alt="Photo Not Found" class="images">
    Computer`
   document.querySelector('.The-result3').innerHTML=`Win:${score.Win},Losses:${score.Lose},Tie:${score.Tie}`;
   

}









