// ===== Floating Hearts Background =====
function createFloatingHearts() {
  const container = document.getElementById('heartsBg');
  const hearts = ['❤️', '💕', '💖', '💗', '💓', '💘', '💝', '♥️'];

  function spawnHeart() {
    const heart = document.createElement('span');
    heart.classList.add('floating-heart');
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 20 + 14) + 'px';
    heart.style.animationDuration = (Math.random() * 6 + 6) + 's';
    heart.style.animationDelay = '0s';
    container.appendChild(heart);

    // Remove after animation completes
    setTimeout(() => heart.remove(), 12000);
  }

  // Spawn hearts at intervals
  setInterval(spawnHeart, 800);

  // Initial burst
  for (let i = 0; i < 8; i++) {
    setTimeout(spawnHeart, i * 200);
  }
}

// ===== Envelope Interaction =====
function setupEnvelope() {
  const envelope = document.getElementById('envelope');
  const loveLetter = document.getElementById('loveLetter');

  envelope.addEventListener('click', () => {
    if (envelope.classList.contains('opened')) return;

    envelope.classList.add('opened');

    // Show letter after envelope flies away
    setTimeout(() => {
      envelope.style.display = 'none';
      loveLetter.classList.remove('hidden');
      loveLetter.classList.add('show');
    }, 1400);
  });
}

// ===== Valentine Question =====
function setupQuestion() {
  const btnYes = document.getElementById('btnYes');
  const btnNo = document.getElementById('btnNo');
  const responseYes = document.getElementById('responseYes');
  const buttonGroup = document.querySelector('.button-group');
  const questionTitle = document.querySelector('.question-title');

  let noClickCount = 0;
  const noTexts = [
    'Are you sure? 🥺',
    'Really sure? 😢',
    'Think again! 💔',
    'Please? 🙏',
    'Don\'t do this... 😭',
    'I\'ll be sad 💧',
    'Give me a chance? 🌹',
    'Pretty please? 🥹',
  ];

  btnYes.addEventListener('click', () => {
    buttonGroup.classList.add('hidden');
    questionTitle.classList.add('hidden');
    responseYes.classList.remove('hidden');
    launchConfetti();
    createHeartBurst();

    // Show & start the 006 Tetris heart section
    const heartSection = document.getElementById('heartSection');
    heartSection.classList.remove('hidden');
    heartSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    startTetrisHeartAnimation();
  });

  btnNo.addEventListener('click', () => {
    noClickCount++;

    // Make "Yes" button bigger each time
    const currentSize = parseFloat(getComputedStyle(btnYes).fontSize);
    btnYes.style.fontSize = (currentSize + 4) + 'px';
    btnYes.style.padding = `${1 + noClickCount * 0.3}rem ${3 + noClickCount * 0.5}rem`;

    // Make "No" button smaller
    const noSize = parseFloat(getComputedStyle(btnNo).fontSize);
    if (noSize > 6) {
      btnNo.style.fontSize = (noSize - 1) + 'px';
    }

    // Change "No" button text
    if (noClickCount <= noTexts.length) {
      btnNo.textContent = noTexts[noClickCount - 1];
    } else {
      // After too many clicks, just hide the No button
      btnNo.style.display = 'none';
    }
  });
}

// ===== Confetti Effect =====
function launchConfetti() {
  const celebration = document.getElementById('celebration');
  const colors = ['#e74c3c', '#ff6b6b', '#ffb3b3', '#ff8e8e', '#c0392b', '#f39c12', '#e91e63', '#ff4081'];

  for (let i = 0; i < 120; i++) {
    setTimeout(() => {
      const confetti = document.createElement('div');
      confetti.classList.add('confetti');
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
      confetti.style.width = (Math.random() * 10 + 6) + 'px';
      confetti.style.height = (Math.random() * 10 + 6) + 'px';
      confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      celebration.appendChild(confetti);

      setTimeout(() => confetti.remove(), 4000);
    }, i * 30);
  }
}

// ===== Heart Burst on "Yes" =====
function createHeartBurst() {
  const celebration = document.getElementById('celebration');
  const hearts = ['❤️', '💕', '💖', '💗', '💓', '🥰', '😍', '💘'];

  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      const heart = document.createElement('span');
      heart.classList.add('confetti');
      heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      heart.style.left = Math.random() * 100 + '%';
      heart.style.fontSize = (Math.random() * 20 + 16) + 'px';
      heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
      heart.style.background = 'none';
      celebration.appendChild(heart);

      setTimeout(() => heart.remove(), 5000);
    }, i * 100);
  }
}

// ===== Scroll Reveal for Cards =====
function setupScrollReveal() {
  const cards = document.querySelectorAll('.card');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, index * 150);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  cards.forEach((card) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
  });
}

// ===== Initialise Everything =====
document.addEventListener('DOMContentLoaded', () => {
  createFloatingHearts();
  setupEnvelope();
  setupQuestion();
  setupScrollReveal();
});

// ===== Tetris Heart Animation (from 006) =====
function startTetrisHeartAnimation() {
  const blk_pitn = {
    block1: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
    block2: [[0, 1], [0, 0], [-1, 0], [0, -1]],
    block3: [[-1, 1], [0, 0], [-1, 0], [-1, -1]],
    block4: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
    block5: [[-1, 1], [0, 0], [-1, 0], [0, -1]],
    block6: [[0, -1], [0, 0], [-1, 0], [1, -1]],
    block7: [[-1, -1], [0, 0], [-1, 0], [1, 0]],
    block8: [[-1, 1], [0, 0], [-1, 0], [-1, -1]],
    block9: [[0, -1], [0, 0], [-1, 0], [1, 0]],
    block10: [[-1, 1], [0, 0], [-1, 0], [1, 0]],
    block11: [[2, 0], [0, 0], [-1, 0], [1, 0]],
    block12: [[0, 1], [0, 0], [-1, 0], [0, -1]],
    block13: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
    block14: [[1, 1], [0, 0], [-1, 0], [1, 0]],
    block15: [[1, -1], [0, 0], [-1, 0], [1, 0]],
    block16: [[-1, -1], [0, 0], [-1, 0], [1, 0]],
    block17: [[0, 1], [0, 0], [-1, 0], [0, -1]],
    block18: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
    block19: [[0, -1], [0, 0], [-1, 0], [1, 0]],
    block20: [[1, -1], [0, 0], [-1, 0], [1, 0]],
    block21: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
    block22: [[1, 1], [0, 0], [-1, 0], [1, 0]],
    block23: [[0, 2], [0, 0], [0, -1], [0, 1]]
  };

  const offset_pitn = {
    block1: [5, 3],
    block2: [5, 1],
    block3: [3, 4],
    block4: [3, 2],
    block5: [3, -1],
    block6: [2, 5],
    block7: [2, 1],
    block8: [1, -1],
    block9: [1, -3],
    block10: [1, 2],
    block11: [0, 3],
    block12: [0, 0],
    block13: [-1, -4],
    block14: [0, -2],
    block15: [-2, 4],
    block16: [-2, 2],
    block17: [-2, 0],
    block18: [-3, -2],
    block19: [-4, 0],
    block20: [-3, 5],
    block21: [-5, 3],
    block22: [-4, 1],
    block23: [-6, 1]
  };

  // Start border animation immediately
  const footer = document.querySelector('.tetris-footer');
  if (footer) footer.classList.add('animate');

  // Start tetris blocks after border top finishes (~8s)
  setTimeout(() => {
    startTetrisAnimation(blk_pitn, offset_pitn);
  }, 8000);
}

function startTetrisAnimation(blk_pitn, offset_pitn) {
  const love = document.querySelector('.love006');
  if (!love) return;

  const blocks = love.getElementsByClassName('block006');
  const block = blocks[0];
  let timer = null;
  let index = 0;

  block.style.top = '50%';
  block.style.left = '50%';
  block.style.margin = '-20px 0 0 -20px';

  const block_left = parseFloat(window.getComputedStyle(block, null).left.slice(0, -2));
  const block_top = parseFloat(window.getComputedStyle(block, null).top.slice(0, -2));

  function Next() {
    if (++index >= 24) {
      clearInterval(timer);
      Rise();
      return;
    }

    block.style.visibility = 'visible';
    block.style.left = block_left + 40 * offset_pitn['block' + index][0] + 'px';
    block.style.top = block_top - 40 * offset_pitn['block' + index][1] + 'px';

    for (let i = 0; i < block.children.length; i++) {
      block.children[i].style.left = blk_pitn['block' + index][i][0] * -40 + 'px';
      block.children[i].style.top = blk_pitn['block' + index][i][1] * -40 + 'px';
    }

    const clone_block = block.cloneNode(true);
    love.appendChild(clone_block);

    if (love.children.length >= 24) {
      blocks[blocks.length - 1].children[2].style.display = 'none';
      block.style.display = 'none';
    }
  }

  function Rise() {
    let timer2 = null;
    let distance = 0;
    const target = 80;
    const speed = 1;
    const love_top = parseFloat(window.getComputedStyle(love, null).top.slice(0, -2));

    timer2 = setInterval(() => {
      distance += speed;
      if (distance >= target) {
        clearInterval(timer2);
      }
      love.style.top = (love_top - distance) + 'px';
    }, 22);
  }

  timer = setInterval(Next, 300);
}
