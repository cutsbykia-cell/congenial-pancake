function openLetter() {
  document.querySelector(".envelope").style.display = "none";
  document.querySelector(".letter").classList.remove("hidden");
  window.addEventListener("scroll", revealSections);
}
document.getElementById("openLetter").addEventListener("click", () => {
  document.getElementById("letter").classList.remove("hidden");
});
function revealSections() {
  let scrollY = window.scrollY;
  if (scrollY > 200) document.querySelector(".memories").classList.remove("hidden");
  if (scrollY > 600) document.querySelector(".playlist").classList.remove("hidden");
  if (scrollY > 1000) document.querySelector(".game").classList.remove("hidden");
}

// ================= GAME ===================
let canvas = document.getElementById("gameCanvas");
let ctx = canvas.getContext("2d");
let basket = { x: 140, y: 460, width: 80, height: 20 };
let hearts = [];
let score = 0;
let gameRunning = false;
let heartInterval;

function startGame() {
  document.getElementById("startBtn").style.display = "none";
  canvas.style.display = "block";
  score = 0;
  hearts = [];
  gameRunning = true;
  heartInterval = setInterval(spawnHeart, 1000);
  gameLoop();
}

function drawBasket() {
  ctx.fillStyle = "#ff4d6d";
  ctx.fillRect(basket.x, basket.y, basket.width, basket.height);
}

function drawHearts() {
  ctx.font = "30px sans-serif";
  hearts.forEach(h => ctx.fillText(h.type === "good" ? "💖" : "💔", h.x, h.y));
}

function updateHearts() {
  for (let i = 0; i < hearts.length; i++) {
    hearts[i].y += 3;
    if (
      hearts[i].y > basket.y &&
      hearts[i].x > basket.x &&
      hearts[i].x < basket.x + basket.width
    ) {
      score += hearts[i].type === "good" ? 1 : -1;
      hearts.splice(i, 1);
    } else if (hearts[i].y > canvas.height) {
      hearts.splice(i, 1);
    }
  }
}

function drawScore() {
  document.getElementById("score").innerText = "Score: " + score;
}

function gameLoop() {
  if (!gameRunning) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBasket();
  drawHearts();
  updateHearts();
  drawScore();
  requestAnimationFrame(gameLoop);
}

function spawnHeart() {
  if (!gameRunning) return;
  let type = Math.random() < 0.7 ? "good" : "bad";
  let x = Math.random() * (canvas.width - 30);
  hearts.push({ x, y: 0, type });
}

// Controls
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" && basket.x > 0) basket.x -= 20;
  if (e.key === "ArrowRight" && basket.x < canvas.width - basket.width) basket.x += 20;
});

// Touch Controls
canvas.addEventListener("touchmove", (e) => {
  let rect = canvas.getBoundingClientRect();
  let touchX = e.touches[0].clientX - rect.left;
  basket.x = touchX - basket.width / 2;
  if (basket.x < 0) basket.x = 0;
  if (basket.x > canvas.width - basket.width) basket.x = canvas.width - basket.width;
  e.preventDefault();
});document.getElementById("openEnvelope").addEventListener("click", function() {
  document.getElementById("envelopeSection").style.display = "none";
  document.getElementById("letterSection").style.display = "block";
  window.scrollTo({ top: 0, behavior: 'smooth' });
});// Open envelope to show letter
document.getElementById("openEnvelope").addEventListener("click", function() {
  document.getElementById("envelopeSection").style.display = "none";
  document.getElementById("letterSection").style.display = "block";
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Game
const gameBtn = document.getElementById("startGame");
const gameArea = document.getElementById("gameArea");

let gameInterval; // store interval so we can reset

gameBtn.addEventListener("click", () => {
  // reset
  clearInterval(gameInterval);
  gameArea.innerHTML = "";
  let score = 0;

  function dropHeart() {
    const heart = document.createElement("div");
    heart.textContent = Math.random() < 0.8 ? "💖" : "💔";
    heart.style.position = "absolute";
    heart.style.fontSize = "30px";
    heart.style.left = Math.random() * (gameArea.clientWidth - 30) + "px";
    heart.style.top = "0px";
    gameArea.appendChild(heart);

    let fall = setInterval(() => {
      heart.style.top = parseInt(heart.style.top) + 5 + "px";

      if (parseInt(heart.style.top) > gameArea.clientHeight - 40) {
        clearInterval(fall);
        heart.remove();
      }
    }, 50);

    // click or tap to collect
    heart.addEventListener("click", () => {
      if (heart.textContent === "💖") {
        score++;
      } else {
        score--;
      }
      heart.remove();
      console.log("Score:", score);
    });
  }

  // spawn a heart every second
  gameInterval = setInterval(dropHeart, 1000);
});