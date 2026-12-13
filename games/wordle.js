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
  // ai was used to clean up the input
  guess = guess.replace(/ /g, "").trim().toLowerCase();
  const splitGuesses = possibleGuesses.split("\n");
  const guessSplit = guess.split("");
  const answerSplit = answer.split("");
  
  if(guess.length != 5) {
        return "This guess is invalid: the guess needs to have exactly 5 letters";
      }

if(splitGuesses.includes(guess)) {

  if(guess === answer){
    guessCount++;
    updateGuessCount();
    return true;
  }

  // this goes over each letter and adds 1 to the # of letters in the answer. so if the answer was like trees than there would be 2 es in remaining
  const remaining = {};
  for (const ch of answerSplit) {
    remaining[ch] = (remaining[ch] || 0) + 1;
  }

  const result = []

  for (let l = 0; l < guessSplit.length; l++) {
    if (guessSplit[l] === answerSplit[l]) {
      result[l] = "green";
      // this removes a value from remaining for the letter
      remaining[guessSplit[l]]--;
    }
  }
    // since the value is gone in during this check, there cannot be a false orange
  for (let l = 0; l < guessSplit.length; l++) {
    // the continue here just reiterates the next on the list
    if (result[l] === "green") continue;
    if (remaining[guessSplit[l]] > 0) {
      result[l] = "orange";
      remaining[guessSplit[l]]--;
    } else {
      result[l] = "grey";
    }
  }

  guessCount++;
  updateGuessCount();
  return result;
} else {
  return "This guess is invalid: invalid word";
}
}

    function startGame() {
      const splitAnswers = answers.split("\n");
      // the randAnswer is what you would need if you wanted random answers every time but for the purposes of the puzzle im going to make it only 1
      // const randAnswer = Math.floor(Math.random() * splitAnswers.length);
      const randAnswer = 1065

      const input = document.createElement("input");

          const parent = document.getElementById("parentDiv");
          parent.appendChild(input);

          // I used https://developer.mozilla.org/en-US/docs/Web/API/Element/keyup_event for this function
         function check(event) {
            if (event.key === "Enter") {
              const guess = input.value.replace(/ /g, "").trim().toLowerCase();
              document.getElementById("message-box").innerHTML = "";

              const result = checkGuess(guess, splitAnswers[randAnswer]);

              if (result === true) {
                displayText(["green", "green", "green", "green", "green"], guess);
                input.disabled = true;
                input.removeEventListener("keydown", check);
              }

              displayText(result, guess);

              if (result !== true && guessCount >= 6) {
                // ai was used for the <div><span class="error">Out of guesses. The word was ${splitAnswers[randAnswer]}.</span></div>`;
                  document.getElementById("my-text-box").innerHTML +=
                    `<div><span class="error">Out of guesses. The word was ${splitAnswers[randAnswer]}.</span></div>`;
                  input.disabled = true;
                  input.removeEventListener("keydown", check);
                }
              input.value = "";
        }
    }


    input.addEventListener("keydown", check);
}

// I took code from here
// Source - https://stackoverflow.com/a/27550018
// Posted by Vince
// Retrieved 2026-12-08, License - CC BY-SA 3.0

// Ai was also used for the styling return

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