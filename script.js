/*
  EDITABLE PART:
  Change these memories to your own titles, dates, messages, and photo paths.

  PHOTO FIT OPTIONS:
  photoFit: "contain"  = shows the whole photo, best for portrait/vertical photos
  photoFit: "cover"    = fills the frame, may crop parts of the photo
  photoPosition: "center" or "top" or "bottom" = adjusts focus area
*/

const memories = [
  {
    title: "First Light",
    date: "July 24,2025",
    text: "I didn't know it then, but a small moment with you would become a light I kept looking for.",
    photo: "1.jpg",
    photoFit: "contain",
    photoPosition: "center",
    x: 18,
    y: 62
  },
  {
    title: "The Smile I Miss",
    date: "January 10, 2026",
    text: "There are smiles that stay with a person. Your smile became one of mine.",
    photo: "4.jpg",
    photoFit: "contain",
    photoPosition: "center",
    x: 30,
    y: 45
  },
  {
    title: "A Quiet Memory",
    date: "October 1, 2025",
    text: "Not every beautiful memory was loud. Some were soft enough to stay in my heart quietly.",
    photo: "6.jpg",
    photoFit: "contain",
    photoPosition: "center",
    x: 43,
    y: 49
  },
  {
    title: "When We Felt Close",
    date: "December 8, 2025",
    text: "I miss the version of us that did not need too many words to feel connected.",
    photo: "2.jpg",
    photoFit: "contain",
    photoPosition: "center",
    x: 53,
    y: 32
  },
  {
    title: "The Distance",
    date: "April 10, 2026",
    text: "There were days when I felt far away from you, even when my heart was still reaching.",
    photo: "9.jpg",
    photoFit: "contain",
    photoPosition: "center",
    x: 65,
    y: 58
  },
  {
    title: "What I Learned",
    date: "February 20, 2026",
    text: "I learned that love also asks for patience, gentleness, and the courage to understand before reacting.",
    photo: "8.jpg",
    photoFit: "contain",
    photoPosition: "center",
    x: 55,
    y: 76
  },
  {
    title: "Still Here",
    date: "December 19, 2025",
    text: "Even in the confusing parts, a quiet part of me still believes there's a way back to us.",
    photo: "10.jpg",
    photoFit: "contain",
    photoPosition: "center",
    x: 72,
    y: 38
  },
  {
    title: "Same Sky",
    date: "December 9, 2025",
    text: "Maybe we are different stars with different paths, but I hope we can still share the same sky.",
    photo: "11.jpg",
    photoFit: "contain",
    photoPosition: "center",
    x: 84,
    y: 65
  }
];

// Gemini and Cancer are stylized for emotional website design, not scientific star-map accuracy.
// You can move points by changing x and y numbers.
const zodiac = {
  gemini: {
    label: "Gemini",
    points: [
      [130, 130], [215, 95], [305, 120], [385, 82],
      [155, 235], [245, 210], [335, 240], [405, 195],
      [215, 95], [245, 210], [305, 120], [335, 240]
    ],
    lines: [[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[1,9],[2,10]]
  },
  cancer: {
    label: "Cancer",
    points: [
      [595, 260], [670, 210], [755, 240], [835, 170], [905, 120],
      [755, 240], [810, 315], [890, 360], [940, 435]
    ],
    lines: [[0,1],[1,2],[2,3],[3,4],[2,6],[6,7],[7,8]]
  },
  bridge: [[405, 195], [500, 245], [595, 260]]
};

const sections = document.querySelectorAll('.section');
const beginBtn = document.getElementById('beginBtn');
const distanceBtn = document.getElementById('distanceBtn');
const backToSkyBtn = document.getElementById('backToSkyBtn');
const revealBtn = document.getElementById('revealBtn');
const restartBtn = document.getElementById('restartBtn');
const memoryStars = document.getElementById('memoryStars');
const memoryLines = document.getElementById('memoryLines');
const zodiacLines = document.getElementById('zodiacLines');
const zodiacLabels = document.getElementById('zodiacLabels');
const progressText = document.getElementById('progressText');
const modal = document.getElementById('memoryModal');
const closeModal = document.getElementById('closeModal');
const returnSky = document.getElementById('returnSky');
const modalNumber = document.getElementById('modalNumber');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const modalDate = document.getElementById('modalDate');
const modalImage = document.getElementById('modalImage');
const finalZodiac = document.getElementById('finalZodiac');

let viewed = new Set();

function showSection(id) {
  sections.forEach(section => section.classList.remove('active-section'));
  document.getElementById(id).classList.add('active-section');
}

function createMemoryStars() {
  memoryStars.innerHTML = '';

  memories.forEach((memory, index) => {
    const btn = document.createElement('button');
    btn.className = 'star-btn';
    btn.style.left = `${memory.x}%`;
    btn.style.top = `${memory.y}%`;
    btn.dataset.title = memory.title;
    btn.setAttribute('aria-label', memory.title);
    btn.addEventListener('click', () => openMemory(index));
    memoryStars.appendChild(btn);
  });
}

function openMemory(index) {
  const memory = memories[index];
  viewed.add(index);

  modalNumber.textContent = `Memory Star ${index + 1}`;
  modalTitle.textContent = memory.title;
  modalText.textContent = memory.text;
  modalDate.textContent = memory.date;

  modalImage.classList.remove('has-photo');
  modalImage.innerHTML = '<span class="empty-star">✦</span>';

  if (memory.photo) {
    modalImage.classList.add('has-photo');
    modalImage.innerHTML = '';

    const img = document.createElement('img');
    img.src = memory.photo;
    img.alt = memory.title;
    img.loading = 'lazy';
    img.style.objectFit = memory.photoFit || 'contain';
    img.style.objectPosition = memory.photoPosition || 'center';

    modalImage.appendChild(img);
  }

  modal.classList.remove('hidden');
  updateProgress();
  drawMemoryLines();
}

function closeMemory() {
  modal.classList.add('hidden');
}

function updateProgress() {
  progressText.textContent = `Memories Found: ${viewed.size} / ${memories.length}`;

  document.querySelectorAll('.star-btn').forEach((star, index) => {
    star.classList.toggle('viewed', viewed.has(index));
  });

  if (viewed.size === memories.length) {
    revealBtn.classList.remove('hidden');
  }
}

function drawMemoryLines() {
  memoryLines.innerHTML = '';
  const sorted = [...viewed].sort((a, b) => a - b);

  for (let i = 0; i < sorted.length - 1; i++) {
    const a = memories[sorted[i]];
    const b = memories[sorted[i + 1]];
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', a.x * 10);
    line.setAttribute('y1', a.y * 5.6);
    line.setAttribute('x2', b.x * 10);
    line.setAttribute('y2', b.y * 5.6);
    line.setAttribute('class', 'memory-line');
    memoryLines.appendChild(line);
  }
}

function drawZodiac(svgTarget) {
  svgTarget.innerHTML = `
    <defs>
      <filter id="zodiacGlow">
        <feGaussianBlur stdDeviation="4" result="coloredBlur" />
        <feMerge>
          <feMergeNode in="coloredBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  `;

  const drawLine = (p1, p2) => {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', p1[0]);
    line.setAttribute('y1', p1[1]);
    line.setAttribute('x2', p2[0]);
    line.setAttribute('y2', p2[1]);
    line.setAttribute('class', 'zodiac-line');
    svgTarget.appendChild(line);
  };

  const drawStar = point => {
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', point[0]);
    circle.setAttribute('cy', point[1]);
    circle.setAttribute('r', 6);
    circle.setAttribute('class', 'zodiac-star');
    svgTarget.appendChild(circle);
  };

  zodiac.gemini.lines.forEach(([a, b]) => drawLine(zodiac.gemini.points[a], zodiac.gemini.points[b]));
  zodiac.cancer.lines.forEach(([a, b]) => drawLine(zodiac.cancer.points[a], zodiac.cancer.points[b]));
  drawLine(zodiac.bridge[0], zodiac.bridge[1]);
  drawLine(zodiac.bridge[1], zodiac.bridge[2]);

  [...zodiac.gemini.points, ...zodiac.cancer.points, zodiac.bridge[1]].forEach(drawStar);

  const heart = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  heart.setAttribute('x', 492);
  heart.setAttribute('y', 255);
  heart.setAttribute('fill', '#ffffff');
  heart.setAttribute('font-size', '34');
  heart.setAttribute('filter', 'url(#zodiacGlow)');
  heart.textContent = '♡';
  svgTarget.appendChild(heart);

  const geminiLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  geminiLabel.setAttribute('x', 220);
  geminiLabel.setAttribute('y', 470);
  geminiLabel.setAttribute('class', 'zodiac-label');
  geminiLabel.textContent = 'GEMINI ♊';
  svgTarget.appendChild(geminiLabel);

  const cancerLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  cancerLabel.setAttribute('x', 690);
  cancerLabel.setAttribute('y', 470);
  cancerLabel.setAttribute('class', 'zodiac-label');
  cancerLabel.textContent = 'CANCER ♋';
  svgTarget.appendChild(cancerLabel);
}

function revealZodiac() {
  drawZodiac(finalZodiac);
  showSection('final');
}

beginBtn.addEventListener('click', () => showSection('sky'));
document.getElementById('opening').addEventListener('click', event => {
  if (event.target === beginBtn) return;
  showSection('sky');
});
distanceBtn.addEventListener('click', () => showSection('distance'));
backToSkyBtn.addEventListener('click', () => showSection('sky'));
revealBtn.addEventListener('click', revealZodiac);
restartBtn.addEventListener('click', () => location.reload());
closeModal.addEventListener('click', closeMemory);
returnSky.addEventListener('click', closeMemory);

createMemoryStars();
updateProgress();

/* Animated background stars */
const canvas = document.getElementById('starCanvas');
const ctx = canvas.getContext('2d');
let bgStars = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  bgStars = Array.from({ length: Math.floor((canvas.width * canvas.height) / 7500) }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.4 + 0.2,
    speed: Math.random() * 0.22 + 0.04,
    opacity: Math.random() * 0.8 + 0.2
  }));
}

function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const gradient = ctx.createRadialGradient(canvas.width * 0.5, canvas.height * 0.2, 0, canvas.width * 0.5, canvas.height * 0.2, canvas.width * 0.7);
  gradient.addColorStop(0, 'rgba(42, 60, 112, 0.28)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  bgStars.forEach(star => {
    star.y += star.speed;
    if (star.y > canvas.height) {
      star.y = 0;
      star.x = Math.random() * canvas.width;
    }

    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${star.opacity})`;
    ctx.fill();
  });

  requestAnimationFrame(animateStars);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
animateStars();
