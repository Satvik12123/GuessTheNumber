let secret = Math.floor(Math.random() * 100) + 1;
let maxRange = 100;
let lives = 5;
let guesses = [];

const submitBtn = document.getElementById("submitBtn");
const guessInput = document.getElementById("guess");
const result = document.getElementById("result");
const hint = document.getElementById("hint");
const history = document.getElementById("history");
const livesDisplay = document.getElementById("lives");
const tempFill = document.getElementById("tempFill");
const rangeText = document.getElementById("rangeText");

submitBtn.addEventListener("click", checkGuess);

function setDifficulty(range) {
  maxRange = range;
  secret = Math.floor(Math.random() * maxRange) + 1;
  lives = 5;
  guesses = [];

  rangeText.textContent = `Guess a number between 1 and ${maxRange}`;
  result.textContent = "";
  hint.textContent = "";
  history.textContent = "";
  tempFill.style.height = "0%";
  updateLives();
}

function updateLives() {
  livesDisplay.innerHTML = "❤️".repeat(lives);
}

updateLives();

function checkGuess() {
  const guess = Number(guessInput.value);

  if (!guess) {
    result.textContent = "Type a number first!";
    return;
  }

  if (guess < 1 || guess > maxRange) {
    result.textContent = `Pick a number between 1 and ${maxRange}!`;
    return;
  }

  guesses.push(guess);
  updateHistory();

  const diff = Math.abs(secret - guess);
  updateTemperature(diff);

  if (guess === secret) {
    result.textContent = "🎉 Correct! New number generated.";
    confetti();
    secret = Math.floor(Math.random() * maxRange) + 1;
    guesses = [];
    history.textContent = "";
    lives = 5;
    updateLives();
    return;
  }

  lives--;
  updateLives();

  if (lives <= 0) {
    result.textContent = `💀 Game Over! The number was ${secret}`;
    return;
  }

  giveFeedback(diff);
  giveHint(guess);
}

function giveFeedback(diff) {
  if (diff <= 3) result.textContent = "🔥 EXTREMELY HOT!";
  else if (diff <= 10) result.textContent = "🔥 Hot!";
  else if (diff <= 25) result.textContent = "🌡️ Warm";
  else if (diff <= 50) result.textContent = "❄️ Cold";
  else result.textContent = "🥶 Freezing!";
}

function giveHint(guess) {
  let hints = [];

  hints.push(secret > guess ? "The number is HIGHER" : "The number is LOWER");
  hints.push(secret % 2 === 0 ? "The number is EVEN" : "The number is ODD");

  const rangeHint = Math.floor(maxRange * 0.15);
  hints.push(`It's within ${rangeHint} of ${secret - rangeHint}–${secret + rangeHint}`);

  hint.textContent = "Hint: " + hints.join(" • ");
}

function updateHistory() {
  history.textContent = "Your guesses: " + guesses.join(", ");
}

function updateTemperature(diff) {
  let percent = 100 - Math.min(diff, 100);
  tempFill.style.height = percent + "%";
}

function confetti() {
  for (let i = 0; i < 30; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti";
    piece.style.position = "fixed";
    piece.style.width = "8px";
    piece.style.height = "8px";
    piece.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
    piece.style.top = "-10px";
    piece.style.left = Math.random() * window.innerWidth + "px";
    piece.style.opacity = 0.9;
    piece.style.transition = "transform 2s ease, opacity 2s ease";

    document.body.appendChild(piece);

    setTimeout(() => {
      piece.style.transform = `translateY(${window.innerHeight}px) rotate(${Math.random() * 360}deg)`;
      piece.style.opacity = 0;
    }, 10);

    setTimeout(() => piece.remove(), 2100);
  }
}