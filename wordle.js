let possibleGuesses;
let answers;

// I used AI in order to modify
// Source - https://stackoverflow.com/a/49680132
// Posted by Vic, modified by community. See post 'Timeline' for change history
// Retrieved 2026-12-03, License - CC BY-SA 4.0
// I modified it a little bit as well but it kept saying that it was a promise so I had to use AI to make
// the function async so that it only continued when the function got a return

async function init() {
  [possibleGuesses, answers] = await Promise.all([
    fetch('possibleguesses.txt').then(r => r.text()),
    fetch('answers.txt').then(r => r.text())
  ]).then(console.log("assets loaded"));

  startGame();
}

function checkGuess(guess, answer) {
  const goodLetters = []
  // Source - https://stackoverflow.com/a/6623263
  // Posted by Jonathan Hall, modified by community. See post 'Timeline' for change history
  // Retrieved 2026-12-07, License - CC BY-SA 4.0
  // this is for the .replace
  guess = guess.replace(/ /g,'')

  if (guess === answer) {
    return true;
  } 
  guessSplit = guess.split("")
  answerSplit = answer.split("")

  if(guessSplit.length != 5) {
    return false;
  }

 for (let l = 0; l < guessSplit.length; l ++) {
  if(guessSplit[l] === answerSplit[l]) {
    goodLetters.push(guessSplit[l])
  } else {
    goodLetters.push(" ")
  }
 }
 return splitAnswers, goodLetters
}

function startGame() {
  const splitGuesses = possibleGuesses.split("\n");
  const splitAnswers = answers.split("\n");
  let guess;
  let prevguesses = [];

  const input = document.createElement("input");
      input.setAttribute("type", "text");

      const parent = document.getElementById("parentDiv");
      parent.appendChild(input);
      
      // I used https://developer.mozilla.org/en-US/docs/Web/API/Element/keyup_event for this function

      function check(event) {
          if (event.key === "Enter") {
              let guess = input.value
              console.log(guess)
              console.log(checkGuess(guess, splitAnswers[392]))

              }
          }

          addEventListener("keyup", (event) => {
              check(event);
          });

  

}

init();


 