
   
let possibleGuesses;
let answers;

// I used AI in order to make the async function because I had made the function with 
// Source - https://stackoverflow.com/a/49680132
// Posted by Vic, modified by community. See post 'Timeline' for change history
// Retrieved 2026-12-03, License - CC BY-SA 4.0
// and I modified it a little bit but it kept saying that it was a promise so I had to use AI to make
// the function async

async function init() {
  [possibleGuesses, answers] = await Promise.all([
    fetch('possibleguesses.txt').then(r => r.text()),
    fetch('answers.txt').then(r => r.text())
  ]).then(console.log("assets loaded"));

  startGame();
}

function checkGuess(guess, answer) {
  if (guess === answer) {
    return true;
  } 
  else {
    return false;
  }
}

function startGame() {
  const splitguesses = possibleGuesses.split("\n");
  const splitanswers = answers.split("\n");
  let guess;
  let prevguesses = [];

  

}

init();


 const input = document.createElement("input");
    input.setAttribute("type", "text");

    const parent = document.getElementById("parentDiv");
    parent.appendChild(input);
    
    // I used https://developer.mozilla.org/en-US/docs/Web/API/Element/keyup_event for this function

    function check(event) {
         if (event.key === "Enter") {
            let guess = input.value
            console.log(guess)

            }
         }

        addEventListener("keyup", (event) => {
            check(event);
        });
