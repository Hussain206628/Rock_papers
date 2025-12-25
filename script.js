const choices = document.querySelectorAll('.choice');
const playerDisplay = document.getElementById('player-display');
const computerDisplay = document.getElementById('computer-display');
const resultText = document.getElementById('result-text');
const playerScoreEl = document.getElementById('player-score');
const computerScoreEl = document.getElementById('computer-score');
const resetBtn = document.getElementById('reset-btn');
const modal = document.getElementById('game-over-modal');
const winnerText = document.getElementById('winner-text');
const playAgainBtn = document.getElementById('play-again-btn');
const themeBtn = document.getElementById('theme-btn');
const confettiCanvas = document.getElementById('confetti-canvas');

let playerScore = 0;
let computerScore = 0;
const options = ['rock', 'paper', 'scissors'];
const emojiMap = { rock: '✊', paper: '✋', scissors: '✌️' };

const clickSound = new Audio('sounds/click.mp3');
const winSound = new Audio('sounds/win.mp3');
const loseSound = new Audio('sounds/lose.mp3');

// Confetti setup
const ctx = confettiCanvas.getContext('2d');
confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;

let confettiParticles = [];

function createConfetti() {
  confettiParticles = Array.from({ length: 80 }, () => ({
    x: Math.random() * confettiCanvas.width,
    y: Math.random() * confettiCanvas.height - confettiCanvas.height,
    color: `hsl(${Math.random() * 360}, 100%, 70%)`,
    size: Math.random() * 6 + 2,
    speed: Math.random() * 3 + 1
  }));
}

function renderConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiParticles.forEach(p => {
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.size, p.size);
    p.y += p.speed;
    if (p.y > confettiCanvas.height) p.y = -10;
  });
  requestAnimationFrame(renderConfetti);
}

choices.forEach(choice => {
  choice.addEventListener('click', () => {
    clickSound.play();
    const playerChoice = choice.dataset.choice;
    const computerChoice = options[Math.floor(Math.random() * 3)];
    playRound(playerChoice, computerChoice);
  });
});

function playRound(player, computer) {
  playerDisplay.innerText = emojiMap[player];
  computerDisplay.innerText = '⏳';
  playerDisplay.classList.add('animate');

  setTimeout(() => {
    computerDisplay.innerText = emojiMap[computer];
    computerDisplay.classList.add('animate');
    determineWinner(player, computer);
  }, 600);

  setTimeout(() => {
    playerDisplay.classList.remove('animate');
    computerDisplay.classList.remove('animate');
  }, 1200);
}

function determineWinner(player, computer) {
  if (player === computer) {
    resultText.innerText = "🤝 It's a tie!";
    resultText.style.color = '#ccc';
  } else if (
    (player === 'rock' && computer === 'scissors') ||
    (player === 'paper' && computer === 'rock') ||
    (player === 'scissors' && computer === 'paper')
  ) {
    playerScore++;
    playerScoreEl.textContent = playerScore;
    resultText.innerText = `🎉 You win! ${player} beats ${computer}`;
    resultText.style.color = '#00ffab';
    winSound.play();
    triggerConfetti();
  } else {
    computerScore++;
    computerScoreEl.textContent = computerScore;
    resultText.innerText = `💀 You lose! ${computer} beats ${player}`;
    resultText.style.color = '#ff4b5c';
    loseSound.play();
  }

  if (playerScore === 5 || computerScore === 5) {
    setTimeout(showGameOver, 1000);
  }
}

function triggerConfetti() {
  createConfetti();
  renderConfetti();
  setTimeout(() => (confettiParticles = []), 3000);
}

function showGameOver() {
  modal.style.display = 'flex';
  winnerText.textContent = playerScore === 5 ? '🏆 You Won the Match!' : '💀 AI Won the Match!';
}

playAgainBtn.addEventListener('click', () => {
  resetGame();
  modal.style.display = 'none';
});

resetBtn.addEventListener('click', resetGame);

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  playerScoreEl.textContent = '0';
  computerScoreEl.textContent = '0';
  playerDisplay.innerText = '❔';
  computerDisplay.innerText = '❔';
  resultText.innerText = 'Make your move!';
  resultText.style.color = '#00ffab';
}

// Theme Toggle
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  themeBtn.textContent = document.body.classList.contains('light-mode') ? '☀️' : '🌙';
});
