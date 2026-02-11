const gameScreen = document.getElementById('game');
const envelopeScreen = document.getElementById('envelope-screen');
const envelope = document.getElementById('envelope');
const boxesContainer = document.getElementById('boxes');
const envelopeTextBox = document.querySelector('.envelope-text');
const heartsContainer = document.querySelector('.hearts-container');

/* JUEGO */
function createGame() {
  boxesContainer.innerHTML = "";

  const positions = [false, true, false];
  positions.sort(() => Math.random() - 0.5);

  positions.forEach(win => {
    const box = document.createElement('div');
    box.className = "box";
    box.textContent = "🎁";

    box.addEventListener('click', () => {
      if (win) {
        gameScreen.classList.remove('active');
        envelopeScreen.classList.add('active');
      } else {
        box.style.opacity = "0.4";
        box.style.transform = "scale(0.8)";
      }
    });

    boxesContainer.appendChild(box);
  });
}

createGame();

/* LLUVIA INFINITA */
function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.textContent = '❤️';

  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = (16 + Math.random() * 18) + 'px';
  heart.style.animationDuration = (4 + Math.random() * 4) + 's';

  heartsContainer.appendChild(heart);

  setTimeout(() => heart.remove(), 8000);
}

setInterval(createHeart, 250);

/* EXPLOSIÓN DE CORAZONES */
function heartExplosion() {
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = '❤️';

    heart.style.left = 50 + (Math.random() * 30 - 15) + 'vw';
    heart.style.fontSize = (20 + Math.random() * 20) + 'px';
    heart.style.animationDuration = (2 + Math.random() * 2) + 's';

    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 5000);
  }
}

/* SOBRE */
envelope.addEventListener('click', () => {
  envelope.classList.add('open');

  envelopeTextBox.style.opacity = '0';
  envelopeTextBox.style.transform = 'translateY(-20px)';

  setTimeout(() => {
    envelopeTextBox.style.display = 'none';
  }, 800);

  heartExplosion();
});