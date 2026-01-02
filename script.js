// ========================================
// MODERN PORTFOLIO JAVASCRIPT
// Antonio Thornton - Software Developer
// ========================================

// ========================================
// REVEAL ANIMATIONS ON SCROLL
// ========================================

function reveal() {
  const reveals = document.querySelectorAll('.reveal');

  reveals.forEach(element => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 100;

    if (elementTop < windowHeight - elementVisible) {
      element.classList.add('active');
    }
  });
}

window.addEventListener('scroll', reveal);
window.addEventListener('load', reveal);

// ========================================
// SCROLL PROGRESS BAR
// ========================================

function updateScrollProgress() {
  const scrollProgress = document.getElementById('scroll-progress');
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = window.scrollY;
  const progress = (scrolled / scrollableHeight) * 100;

  if (scrollProgress) {
    scrollProgress.style.width = progress + '%';
  }
}

window.addEventListener('scroll', updateScrollProgress);

// ========================================
// HEADER SCROLL EFFECT
// ========================================

const header = document.querySelector('.main-header');

function handleHeaderScroll() {
  const scrollPos = window.scrollY;

  if (scrollPos > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleHeaderScroll);

// ========================================
// MOBILE MENU
// ========================================

const menuBtn = document.getElementById('menu-btn');
const navLinks = document.querySelectorAll('.nav-links a');

// Close menu when clicking a link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (menuBtn) {
      menuBtn.checked = false;
    }
  });
});

// ========================================
// SMOOTH SCROLL
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');

    // Skip if it's just "#"
    if (href === '#') {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return;
    }

    const target = document.querySelector(href);

    if (target) {
      e.preventDefault();
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ========================================
// ANIMATED COUNTER
// ========================================

function animateCounter(element) {
  const target = parseInt(element.getAttribute('data-target'));
  const duration = 2000; // 2 seconds
  const steps = 60;
  const stepValue = target / steps;
  const stepDuration = duration / steps;
  let current = 0;

  const timer = setInterval(() => {
    current += stepValue;

    if (current >= target) {
      element.textContent = target + (target === 100 ? '+' : '');
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, stepDuration);
}

// Trigger counters when they come into view
const statNumbers = document.querySelectorAll('.stat-number');
let countersAnimated = false;

function checkCounters() {
  if (countersAnimated) return;

  statNumbers.forEach(stat => {
    const rect = stat.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    if (rect.top < windowHeight - 100) {
      countersAnimated = true;
      statNumbers.forEach(animateCounter);
    }
  });
}

window.addEventListener('scroll', checkCounters);
window.addEventListener('load', checkCounters);

// ========================================
// SKILL BARS ANIMATION
// ========================================

function animateSkillBars() {
  const skillBars = document.querySelectorAll('.skill-progress');

  skillBars.forEach(bar => {
    const rect = bar.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    if (rect.top < windowHeight - 100 && !bar.classList.contains('active')) {
      const progress = bar.getAttribute('data-progress');
      bar.style.width = progress + '%';
      bar.classList.add('active');
    }
  });
}

window.addEventListener('scroll', animateSkillBars);
window.addEventListener('load', animateSkillBars);

// ========================================
// PARTICLES BACKGROUND
// ========================================

function createParticles() {
  const particlesContainer = document.getElementById('particles');

  if (!particlesContainer) return;

  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    // Random position
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';

    // Random size
    const size = Math.random() * 3 + 1;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';

    // Random animation duration
    const duration = Math.random() * 20 + 10;
    particle.style.animation = `particleFloat ${duration}s infinite`;

    // Random delay
    particle.style.animationDelay = Math.random() * 5 + 's';

    // Styling
    particle.style.position = 'absolute';
    particle.style.background = 'rgba(255, 255, 255, 0.5)';
    particle.style.borderRadius = '50%';
    particle.style.pointerEvents = 'none';

    particlesContainer.appendChild(particle);
  }
}

// Add particle animation keyframes dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes particleFloat {
    0% {
      transform: translateY(0) translateX(0);
      opacity: 0;
    }
    10% {
      opacity: 1;
    }
    90% {
      opacity: 1;
    }
    100% {
      transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

window.addEventListener('load', createParticles);

// ========================================
// TYPING EFFECT
// ========================================

function typingEffect() {
  const typingText = document.querySelector('.typing-text');

  if (!typingText) return;

  const text = 'Software Developer';
  const alternatives = ['Full Stack Developer', 'Problem Solver', 'Code Enthusiast'];
  let currentIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let currentText = text;

  function type() {
    if (isDeleting) {
      typingText.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingText.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentText.length) {
      typeSpeed = 2000; // Pause at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      currentIndex = (currentIndex + 1) % (alternatives.length + 1);
      currentText = currentIndex === 0 ? text : alternatives[currentIndex - 1];
      typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
  }

  // Start typing after a short delay
  setTimeout(type, 1000);
}

window.addEventListener('load', typingEffect);

// ========================================
// BACK TO TOP BUTTON
// ========================================

const backToTopBtn = document.getElementById('back-to-top');

function handleBackToTop() {
  if (window.scrollY > 300) {
    backToTopBtn?.classList.remove('hidden');
  } else {
    backToTopBtn?.classList.add('hidden');
  }
}

backToTopBtn?.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Initially hide the button
backToTopBtn?.classList.add('hidden');

window.addEventListener('scroll', handleBackToTop);

// ========================================
// PROJECT CARDS TILT EFFECT
// ========================================

function addTiltEffect() {
  const cards = document.querySelectorAll('.project-card, .skill-category');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

window.addEventListener('load', addTiltEffect);

// ========================================
// LAZY LOADING IMAGES
// ========================================

function lazyLoadImages() {
  const images = document.querySelectorAll('img[data-src]');

  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  });

  images.forEach(img => imageObserver.observe(img));
}

window.addEventListener('load', lazyLoadImages);

// ========================================
// SCROLL DIRECTION DETECTION
// ========================================

let lastScrollTop = 0;

function handleScrollDirection() {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  if (scrollTop > lastScrollTop && scrollTop > 100) {
    // Scrolling down
    header.style.transform = 'translateY(-100%)';
  } else {
    // Scrolling up
    header.style.transform = 'translateY(0)';
  }

  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}

// Uncomment to enable auto-hide header on scroll down
// window.addEventListener('scroll', handleScrollDirection);

// ========================================
// PRELOADER (Optional)
// ========================================

function hidePreloader() {
  const preloader = document.getElementById('preloader');

  if (preloader) {
    setTimeout(() => {
      preloader.style.opacity = '0';
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 300);
    }, 500);
  }
}

window.addEventListener('load', hidePreloader);

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================

// Debounce function for scroll events
function debounce(func, wait = 10) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Apply debounce to scroll-heavy functions
const debouncedReveal = debounce(reveal, 10);
const debouncedScrollProgress = debounce(updateScrollProgress, 10);

window.removeEventListener('scroll', reveal);
window.removeEventListener('scroll', updateScrollProgress);

window.addEventListener('scroll', debouncedReveal);
window.addEventListener('scroll', debouncedScrollProgress);

// ========================================
// CONSOLE MESSAGE
// ========================================

console.log('%c👋 Hello Developer!', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%cInterested in the code? Check out my GitHub!', 'color: #ec4899; font-size: 14px;');
console.log('%chttps://github.com/AntonioT04', 'color: #14b8a6; font-size: 14px;');

// ========================================
// INITIALIZE ALL FEATURES
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  console.log('Portfolio initialized successfully! 🚀');

  // Run initial checks
  reveal();
  updateScrollProgress();
  handleHeaderScroll();
  checkCounters();
  animateSkillBars();
});
