let possibleGuesses;
let answers;
let guessCount = 0;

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
  ]);

  console.log("assets loaded");
  startGame();
}

function checkGuess(guess, answer) {
  // Source - https://stackoverflow.com/a/6623263
  // Posted by Jonathan Hall, modified by community. See post 'Timeline' for change history
  // Retrieved 2026-12-07, License - CC BY-SA 4.0
  // this is for the .replace
  const goodLetters = []
  guess = guess.replace(/ /g,'')
  guess = guess.trim().toLowerCase();
  const splitGuesses = possibleGuesses.split("\n");
  const guessSplit = guess.split("");
  const answerSplit = answer.split("");

  if(guess.length != 5) {
        return "This guess is invalid: the guess needs to have exactly 5 letters";
      }

if(splitGuesses.includes(guess)) {

      if (guess === answer) {
        return true;
      }

    for (let l = 0; l < guessSplit.length; l ++) {
      if(guessSplit[l] === answerSplit[l]) {
        goodLetters.push("green")
      } else if(answerSplit.includes(guessSplit[l])) {
        goodLetters.push("orange")
      } else {
        goodLetters.push("grey")
      }
    }
    guessCount++;
    updateGuessCount()
    return goodLetters
} else {
  return "This guess is invalid: invalid word";
}
}

    function startGame() {
      const splitAnswers = answers.split("\n");
      const randAnswer = Math.floor(Math.random() * splitAnswers.length);

      const input = document.createElement("input");

          const parent = document.getElementById("parentDiv");
          parent.appendChild(input);

          // I used https://developer.mozilla.org/en-US/docs/Web/API/Element/keyup_event for this function
          // I used ai for the .slice .reverse .map ect
         function check(event) {
            if (event.key === "Enter") {
              let guess = input.value;

              document.getElementById("message-box").innerHTML = ""; // remove the old error

              const result = checkGuess(guess, splitAnswers[randAnswer]);
              displayText(result, guess);

              input.value = "";
  }
}

    input.addEventListener("keydown", check);
  }

// I took code from here
// Source - https://stackoverflow.com/a/27550018
// Posted by Vince
// Retrieved 2026-12-08, License - CC BY-SA 3.0

// Ai was also used for the styling return because it turned out to be wayyy to complicated for me to learn in this timeframe



   function displayText(result, guess) {
    const textbox = document.getElementById("my-text-box");
    const messageBox = document.getElementById("message-box");

    if (result === true) {
      textbox.innerHTML += '<div><span class="green">Correct!</span></div>';
      return;
    }

    if (typeof result === "string") {
      messageBox.innerHTML = `<span class="error">${result}</span>`;
      return;
    }

    let html = "";
    for (let i = 0; i < result.length; i++) {
      html += `<span class="${result[i]}">${guess[i]}</span>`;
    }
    textbox.innerHTML += `<div>${html}</div>`;
}

function updateGuessCount() {
  document.getElementById("guess-count").textContent = `Guesses: ${guessCount}`;
}

init()