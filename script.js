// ======================================
// PRELOADER
// ======================================
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const preloaderFill = document.getElementById('preloaderFill');
  let progress = 0;

  const interval = setInterval(() => {
    progress += Math.random() * 15;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => {
        preloader.classList.add('done');
        setTimeout(() => {
          preloader.style.display = 'none';
        }, 600);
      }, 300);
    }
    preloaderFill.style.width = `${progress}%`;
  }, 100);
}

// ======================================
// THREE.JS 3D BACKGROUND
// ======================================
function initThreeJS() {
  const canvas = document.getElementById('bg-canvas');
  const scene = new THREE.Scene();
  
  // Camera
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 30;

  // Renderer
  const renderer = new THREE.WebGLRenderer({ 
    canvas: canvas,
    alpha: true,
    antialias: true
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Colors (Peach/Pink theme
  const colors = [
    new THREE.Color(0xF4A08A), // Peach
    new THREE.Color(0xD4647A), // Pink
    new THREE.Color(0xEE826C), // Orange-Peach
    new THREE.Color(0xFFB6A8)  // Light Peach
  ];

  // Create particles
  const particlesGroup = new THREE.Group();
  scene.add(particlesGroup);

  // Floating spheres
  const spheres = [];
  for (let i = 0; i < 6; i++) {
    const geometry = new THREE.IcosahedronGeometry(Math.random() * 3 + 1, 1);
    const material = new THREE.MeshBasicMaterial({
      color: colors[Math.floor(Math.random() * colors.length)],
      wireframe: true,
      transparent: true,
      opacity: 0.15
    });
    const sphere = new THREE.Mesh(geometry, material);
    sphere.position.x = (Math.random() - 0.5) * 60;
    sphere.position.y = (Math.random() - 0.5) * 40;
    sphere.position.z = (Math.random() - 0.5) * 40;
    spheres.push({
      mesh: sphere,
      speedX: (Math.random() - 0.5) * 0.008,
      speedY: (Math.random() - 0.5) * 0.008,
      speedRotX: (Math.random() - 0.5) * 0.005,
      speedRotY: (Math.random() - 0.5) * 0.005,
      speedRotZ: (Math.random() - 0.5) * 0.005
    });
    particlesGroup.add(sphere);
  }

  // Create lots of small particles
  const particleCount = 600;
  const particleGeometry = new THREE.BufferGeometry();
  const particlePositions = new Float32Array(particleCount * 3);
  const particleColors = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    particlePositions[i * 3] = (Math.random() - 0.5) * 100;
    particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 80;
    particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 80;

    const color = colors[Math.floor(Math.random() * colors.length)];
    particleColors[i * 3] = color.r;
    particleColors[i * 3 + 1] = color.g;
    particleColors[i * 3 + 2] = color.b;
  }

  particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
  particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

  const particleMaterial = new THREE.PointsMaterial({
    size: 0.15,
    vertexColors: true,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending
  });

  const particles = new THREE.Points(particleGeometry, particleMaterial);
  particlesGroup.add(particles);

  // Animation loop
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  function animate() {
    requestAnimationFrame(animate);

    targetX = mouseX * 0.001;
    targetY = mouseY * 0.001;

    particlesGroup.rotation.y += (targetX - particlesGroup.rotation.y) * 0.05;
    particlesGroup.rotation.x += (targetY - particlesGroup.rotation.x) * 0.05;

    // Animate spheres
    spheres.forEach(item => {
      item.mesh.rotation.x += item.speedRotX;
      item.mesh.rotation.y += item.speedRotY;
      item.mesh.rotation.z += item.speedRotZ;
      item.mesh.position.x += Math.sin(Date.now() * 0.0005 + item.speedX) * 0.02;
      item.mesh.position.y += Math.cos(Date.now() * 0.0003 + item.speedY) * 0.02;
    });

    // Animate particles
    particles.rotation.y += 0.0005;
    particles.rotation.x += 0.0003;

    renderer.render(scene, camera);
  }

  animate();

  // Mouse move listener for parallax
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX - window.innerWidth / 2;
    mouseY = e.clientY - window.innerHeight / 2;
  });

  // Resize handler
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

// ======================================
// CUSTOM CURSOR
// ======================================
function initCursor() {
  const cursor = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursorRing');
  const cursorLabel = document.getElementById('cursorLabel');

  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;
  let ringX = 0;
  let ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.2;
    cursorY += (mouseY - cursorY) * 0.2;
    ringX += (mouseX - ringX) * 0.1;
    ringY += (mouseY - ringY) * 0.1;

    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;
    cursorLabel.style.left = `${mouseX}px`;
    cursorLabel.style.top = `${mouseY}px`;

    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover effects for links & buttons
  const hoverElements = document.querySelectorAll('a, button, .proj-card, .featured-project');
  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorRing.classList.add('expanded');
    });
    el.addEventListener('mouseleave', () => {
      cursorRing.classList.remove('expanded');
    });
  });
}

// ======================================
// TYPING ANIMATION
// ======================================
function initTypewriter() {
  const texts = [
    "Full Stack Developer",
    "Flutter Mobile Developer",
    "Software Engineer",
    "PHP & CodeIgniter Expert"
  ];
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const twText = document.querySelector('.tw-text');

  function type() {
    const currentText = texts[textIndex];

    if (isDeleting) {
      twText.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      twText.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentText.length) {
      typeSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
  }

  setTimeout(type, 2500);
}

// ======================================
// NAVIGATION & SCROLL
// ======================================
function initNav() {
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  // Nav scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 100;
      const sectionId = section.getAttribute('id');
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });

  // Close mobile nav on link click
  document.querySelectorAll('.mob-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
    });
  });
}

// ======================================
// SCROLL REVEAL ANIMATIONS
// ======================================
function initScrollReveal() {
  const revealElements = document.querySelectorAll('[data-reveal]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

// ======================================
// 3D CARD TILT EFFECT
// ======================================
function initCardTilt() {
  const aboutCard = document.getElementById('aboutCard');
  const cardFace = document.getElementById('cardFace');

  if (aboutCard && cardFace) {
    aboutCard.addEventListener('mousemove', (e) => {
      const rect = aboutCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      cardFace.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    aboutCard.addEventListener('mouseleave', () => {
      cardFace.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  const piaMockups = document.querySelectorAll('#piaPhone .phone-mockup');
  piaMockups.forEach((mockup, index) => {
    mockup.addEventListener('mousemove', (e) => {
      const rect = mockup.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 30;
      const rotateY = (centerX - x) / 30;
      const baseRotateY = index === 0 ? -10 : -10;
      mockup.style.transform = `rotateY(${baseRotateY + rotateY}deg) rotateX(${5 + rotateX}deg) scale(1.05)`;
    });

    mockup.addEventListener('mouseleave', () => {
      const baseRotateY = index === 0 ? -10 : -10;
      mockup.style.transform = `rotateY(${baseRotateY}deg) rotateX(5deg)`;
    });
  });

  const taskMockups = document.querySelectorAll('#taskMockup .phone-mockup');
  taskMockups.forEach((mockup, index) => {
    mockup.addEventListener('mousemove', (e) => {
      const rect = mockup.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 30;
      const rotateY = (centerX - x) / 30;
      const baseRotateY = index === 0 ? -10 : -10;
      mockup.style.transform = `rotateY(${baseRotateY + rotateY}deg) rotateX(${5 + rotateX}deg) scale(1.05)`;
    });

    mockup.addEventListener('mouseleave', () => {
      const baseRotateY = index === 0 ? -10 : -10;
      mockup.style.transform = `rotateY(${baseRotateY}deg) rotateX(5deg)`;
    });
  });
}

// ======================================
// SMOOTH SCROLL
// ======================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ======================================
// INITIALIZE EVERYTHING
// ======================================
window.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initThreeJS();
  initCursor();
  initTypewriter();
  initNav();
  initScrollReveal();
  initCardTilt();
  initSmoothScroll();
});
