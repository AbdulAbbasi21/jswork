
const bowImage = document.getElementById("half");
const arrow = document.getElementById("arrow");
const target = document.getElementById("target");
const scoreDisplay = document.getElementById("score");

let score = 0;
let arrowMoving = false;
let gameOver = false;

let bowAngle = 0;
let arrowDX = 0;
let arrowDY = 0;

let targetDirection = 1;
let targetSpeed = 4;

/* =======================
   TARGET MOVEMENT
======================= */
function moveTarget() {
  let top = target.offsetTop;

  if (top <= 0 || top >= window.innerHeight - target.offsetHeight) {
    targetDirection *= -1;
  }

  target.style.top = top + targetSpeed * targetDirection + "px";
}

/* =======================
   BOW ROTATION
======================= */
document.addEventListener("mousemove", (e) => {
  const rect = bowImage.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  const dx = e.clientX - cx;
  const dy = e.clientY - cy;

  bowAngle = Math.atan2(dy, dx);

  if (dx > 0) {
    bowImage.style.transform = `rotate(${bowAngle * 180 / Math.PI}deg)`;
  }
});

/* =======================
   SHOOT ARROW
======================= */
function shootArrow() {
  if (arrowMoving || gameOver) return;

  arrowMoving = true;
  arrow.style.display = "block";

  arrow.style.left = "80px";
  arrow.style.top = bowImage.getBoundingClientRect().top + 20 + "px";

  arrowDX = Math.cos(bowAngle);
  arrowDY = Math.sin(bowAngle);

  const arrowInterval = setInterval(() => {
    arrow.style.left = arrow.offsetLeft + arrowDX * 20 + "px";
    arrow.style.top = arrow.offsetTop + arrowDY * 20 + "px";

    if (checkCollision()) {
      score++;
      scoreDisplay.textContent = "Score: " + score;
      resetArrow();
      clearInterval(arrowInterval);
    }

    if (
      arrow.offsetLeft > window.innerWidth ||
      arrow.offsetTop < 0 ||
      arrow.offsetTop > window.innerHeight
    ) {
      resetArrow();
      clearInterval(arrowInterval);
    }
  }, 20);
}

/* =======================
   COLLISION
======================= */
function checkCollision() {
  return (
    arrow.offsetLeft + arrow.offsetWidth >= target.offsetLeft &&
    arrow.offsetTop >= target.offsetTop &&
    arrow.offsetTop <= target.offsetTop + target.offsetHeight
  );
}

/* =======================
   RESET ARROW
======================= */
function resetArrow() {
  arrowMoving = false;
  arrow.style.display = "none";
}

/* =======================
   MOUSE PRESS / RELEASE
======================= */
document.addEventListener("mousedown", () => {
  bowImage.src = "2.png";
});

document.addEventListener("mouseup", () => {
  bowImage.src = "1.png";
  shootArrow();
});

/* =======================
   GAME START
======================= */
setInterval(moveTarget, 40);
