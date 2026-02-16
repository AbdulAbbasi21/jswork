// DOM Elements
const gameArea = document.getElementById("gameArea");
const arrow = document.getElementById("arrow");
const target = document.getElementById("target");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const gameOverText = document.getElementById("gameOver");
const restartBtn = document.getElementById("restartBtn");

// Game State
let score = 0;
let timeLeft = 30;
let gameOver = false;
let targetSpeed = 2;
let targetDirection = 1;
let timerInterval;
let targetInterval;

// Move Target
const moveTarget = () => {
  let top = target.offsetTop;

  if (top <= 0 || top + target.offsetHeight >= gameArea.offsetHeight) {
    targetDirection *= -1;
  }

  target.style.top = top + targetSpeed * targetDirection + "px";
};

// Shoot Arrow
const shootArrow = () => {
  if (gameOver || arrow.style.display === "block") return;

  arrow.style.display = "block";
  let arrowX = arrow.offsetLeft;

  const arrowInterval = setInterval(() => {
    arrowX += 10;
    arrow.style.left = arrowX + "px";

    if (checkCollision()) {
      updateScore();
      resetArrow();
      clearInterval(arrowInterval);
    }

    if (arrowX > gameArea.offsetWidth) {
      resetArrow();
      clearInterval(arrowInterval);
    }
  }, 20);
};

// Collision Detection
const checkCollision = () => {
  const arrowRect = arrow.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();

  return !(
    arrowRect.right < targetRect.left ||
    arrowRect.left > targetRect.right ||
    arrowRect.bottom < targetRect.top ||
    arrowRect.top > targetRect.bottom
  );
};

// Update Score
const updateScore = () => {
  score++;
  scoreDisplay.textContent = score;
  increaseDifficulty();
};

// Increase Difficulty
const increaseDifficulty = () => {
  if (score % 3 === 0) {
    targetSpeed += 1;
    target.style.width = target.offsetWidth - 5 + "px";
    target.style.height = target.offsetHeight - 5 + "px";
  }
};

// Reset Arrow
const resetArrow = () => {
  arrow.style.display = "none";
  arrow.style.left = "40px";
};

// Start Timer
const startTimer = () => {
  timerInterval = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = timeLeft;

    if (timeLeft === 0) {
      endGame();
    }
  }, 1000);
};

// End Game
const endGame = () => {
  gameOver = true;
  clearInterval(timerInterval);
  clearInterval(targetInterval);
  gameOverText.classList.remove("hidden");
};

// Restart Game
const restartGame = () => {
  score = 0;
  timeLeft = 30;
  targetSpeed = 2;
  gameOver = false;

  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;
  gameOverText.classList.add("hidden");

  target.style.width = "60px";
  target.style.height = "60px";

  resetArrow();

  startTimer();
  targetInterval = setInterval(moveTarget, 20);
};

// Event Listeners
gameArea.addEventListener("click", shootArrow);
restartBtn.addEventListener("click", restartGame);

// Start Game
startTimer();
targetInterval = setInterval(moveTarget, 20);
