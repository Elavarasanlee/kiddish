let randomNumber = Math.floor(Math.random() * 10) + 1;

function checkGuess() {
  let userGuess = document.getElementById('guess').value;
  let result = document.getElementById('result');

  if (userGuess === randomNumber) {
    result.textContent = "Correct! You guessed the number!";
  } else {
    result.textContent = "Wrong guess. Try again!";
  }
}
