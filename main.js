// --- Custom Cursor ---
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
  const posX = e.clientX;
  const posY = e.clientY;

  cursorDot.style.left = `${posX}px`;
  cursorDot.style.top = `${posY}px`;

  // Slight delay for the outline to create a trail effect
  cursorOutline.animate({
    left: `${posX}px`,
    top: `${posY}px`
  }, { duration: 500, fill: "forwards" });
});

// Add hover effect to clickable elements
const interactables = document.querySelectorAll('a, button, input, textarea, .project-card, .pill');
interactables.forEach(el => {
  el.addEventListener('mouseenter', () => {
    document.body.classList.add('cursor-hover');
  });
  el.addEventListener('mouseleave', () => {
    document.body.classList.remove('cursor-hover');
  });
});


// --- Typewriter Effect ---
const words = ["Full-Stack Developer", "AI/ML Builder", "Game Developer", "Open Source Builder"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typewriterElement = document.getElementById("typewriter");
const typeSpeed = 100;
const deleteSpeed = 50;
const delayBetweenWords = 2000;

function type() {
  const currentWord = words[wordIndex];
  
  if (isDeleting) {
    typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? deleteSpeed : typeSpeed;

  if (!isDeleting && charIndex === currentWord.length) {
    speed = delayBetweenWords;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 500; // Delay before typing next word
  }

  setTimeout(type, speed);
}

// Start typing on load
document.addEventListener('DOMContentLoaded', () => {
  if (typewriterElement) setTimeout(type, 1000);
});


// --- Scroll Reveal with Intersection Observer ---
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show-element');
      observer.unobserve(entry.target); // Optional: only animate once
    }
  });
}, observerOptions);

document.querySelectorAll('.hidden-element').forEach((el) => {
  observer.observe(el);
});

// Update active nav link on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= (sectionTop - sectionHeight / 3)) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').includes(current)) {
      link.classList.add('active');
    }
  });
});


// --- Particle Canvas Background ---
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

let particlesArray;

// Set canvas size
function setCanvasSize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
setCanvasSize();
window.addEventListener('resize', setCanvasSize);

// Particle Object
class Particle {
  constructor(x, y, directionX, directionY, size, color) {
    this.x = x;
    this.y = y;
    this.directionX = directionX;
    this.directionY = directionY;
    this.size = size;
    this.color = color;
  }

  // Draw particle
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
    ctx.fillStyle = this.color;
    ctx.fill();
  }

  // Update position
  update() {
    if (this.x > canvas.width || this.x < 0) {
      this.directionX = -this.directionX;
    }
    if (this.y > canvas.height || this.y < 0) {
      this.directionY = -this.directionY;
    }

    this.x += this.directionX;
    this.y += this.directionY;
    this.draw();
  }
}

// Create particle array
function initParticles() {
  particlesArray = [];
  let numberOfParticles = (canvas.height * canvas.width) / 15000;
  
  for (let i = 0; i < numberOfParticles; i++) {
    let size = (Math.random() * 2) + 0.5;
    let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
    let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
    let directionX = (Math.random() * 0.4) - 0.2;
    let directionY = (Math.random() * 0.4) - 0.2;
    // Interstellar colors: blue to violet variations
    let color = Math.random() > 0.5 ? 'rgba(0, 200, 255, 0.4)' : 'rgba(123, 97, 255, 0.4)';

    particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
  }
}

// Animation loop
function animateParticles() {
  requestAnimationFrame(animateParticles);
  ctx.clearRect(0, 0, innerWidth, innerHeight);

  for (let i = 0; i < particlesArray.length; i++) {
    particlesArray[i].update();
  }
}

initParticles();
animateParticles();

window.addEventListener('resize', () => {
    initParticles();
});

// --- Modal Logic ---
const modal = document.getElementById('project-modal');
const modalClose = document.querySelector('.modal-close');
const modalTitle = document.getElementById('modal-title');
const modalTech = document.getElementById('modal-tech');
const modalDesc = document.getElementById('modal-desc');
const modalLink = document.getElementById('modal-link');

const projectDetails = {
  "Fairy Ludo": {
    title: "Fairy Ludo",
    fullDescription: "An antigravity-themed 4-player Ludo game built entirely from scratch in a single HTML file. It features custom pathing logic, a futuristic neon aesthetic, and zero external dependencies. This project demonstrates strong foundational skills in Vanilla JavaScript and DOM manipulation.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    link: "https://github.com/mansi123400"
  },
  "NeuropPrompt": {
    title: "NeuropPrompt",
    fullDescription: "A futuristic AI learning platform designed to teach Generative AI, Prompt Engineering, and RAG architectures. It features an interactive, dark-mode glassmorphism UI with real-time feedback and dynamic learning modules.",
    tech: ["Generative AI", "Prompt Engineering", "RAG", "UI/UX"],
    link: "https://github.com/mansi123400"
  },
  "ModerashieldAI": {
    title: "ModerashieldAI",
    fullDescription: "An advanced AI content moderation system that analyzes text for toxicity, hate speech, and harassment. It provides severity scoring and features a real-time analytics dashboard to track moderation metrics.",
    tech: ["React.js", "Node.js", "Express.js", "AI Moderation API"],
    link: "https://github.com/mansi123400"
  },
  "Stock Market Dashboard": {
    title: "Stock Market Dashboard",
    fullDescription: "A professional-grade real-time stock analysis dashboard. It fetches live market data and displays interactive candlestick charts overlaid with technical indicators like RSI, MACD, and Bollinger Bands using 100% free open-source APIs.",
    tech: ["Python", "Streamlit", "yfinance", "Plotly", "Pandas"],
    link: "https://github.com/mansi123400"
  },
  "Vibe Checker": {
    title: "Vibe Checker",
    fullDescription: "A Machine Learning application that predicts the profitability of sneaker and apparel reseller flips. By analyzing historical data and market trends, the Random Forest model classifies potential flips as a 'Big W' or 'Major L'.",
    tech: ["Python", "Scikit-learn", "Random Forest", "Streamlit"],
    link: "https://github.com/mansi123400"
  },
  "AuraCinema": {
    title: "AuraCinema",
    fullDescription: "An AI-powered movie discovery platform. Users can type in a specific 'vibe' or mood, and the system uses NLP and Cosine Similarity to recommend movies, fetching posters, ratings, and genres dynamically from the TMDB API.",
    tech: ["Python", "Streamlit", "TMDB API", "Cosine Similarity"],
    link: "https://github.com/mansi123400"
  },
  "CampusSphere": {
    title: "CampusSphere",
    fullDescription: "A comprehensive full-stack campus event management platform. It handles student registrations, dynamic certificate generation, team formations, and provides a powerful analytics dashboard for event organizers.",
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
    link: "https://github.com/mansi123400"
  },
  "AI Language Detector": {
    title: "AI Language Detector",
    fullDescription: "A Natural Language Processing (NLP) system designed to detect and filter inappropriate language in real-time. It uses machine learning classification to maintain safe and clean environments in chat systems and forums.",
    tech: ["Python", "NLP", "Machine Learning", "Content Moderation"],
    link: "https://github.com/mansi123400"
  },
  "Microplastic Detector": {
    title: "Microplastic Detector",
    fullDescription: "An innovative Machine Learning image analysis tool designed to detect the presence of microplastics in food packet imagery. It utilizes computer vision techniques to identify anomalous particles.",
    tech: ["Python", "Image Processing", "AI/ML"],
    link: "https://github.com/mansi123400"
  },
  "Gesture Recognition Glove": {
    title: "Gesture Recognition Glove",
    fullDescription: "A wearable hardware project that translates hand gestures into speech. By utilizing flex sensors attached to a glove and an Arduino microcontroller, the system interprets sign language and outputs corresponding audio via a Python script.",
    tech: ["Arduino", "Flex Sensors", "Python", "Embedded Systems"],
    link: "https://github.com/mansi123400"
  }
};

document.querySelectorAll('.project-card').forEach(card => {
  const linkBtn = card.querySelector('.project-link');
  const title = card.querySelector('h3').textContent;
  
  // Also open modal when clicking the card itself
  card.addEventListener('click', (e) => {
    // If they clicked the link specifically, prevent default
    if(e.target.closest('.project-link')) {
        e.preventDefault();
    }
    
    const data = projectDetails[title];
    if(data) {
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.fullDescription;
      
      modalTech.innerHTML = '';
      data.tech.forEach(tech => {
        const span = document.createElement('span');
        span.className = 'tech-tag';
        span.textContent = tech;
        modalTech.appendChild(span);
      });
      
      modalLink.href = data.link;
      modal.classList.add('active');
      document.body.style.overflow = 'hidden'; // prevent background scrolling
    }
  });
});

function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

if (modalClose) {
    modalClose.addEventListener('click', closeModal);
}

if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
}

