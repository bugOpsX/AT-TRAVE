// Navbar Scroll Effect
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;
  const elementVisible = 100;

  revealElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    if (elementTop < windowHeight - elementVisible) {
      element.classList.add('active');
    }
  });
};

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Trigger on load

// Parallax Clouds
const clouds = document.querySelectorAll('.parallax-bg');

window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  clouds.forEach(cloud => {
    const speed = cloud.getAttribute('data-speed');
    cloud.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

// Interactive Bus Mascot Animation
const busMascot = document.getElementById('bus-mascot-container');
const exhaustContainer = document.getElementById('exhaust');
const htmlBody = document.body;

let isScrolling;

window.addEventListener('scroll', () => {
  // Clear timeout to prevent idle animation while scrolling
  window.clearTimeout(isScrolling);

  // Activate exhaust while moving
  exhaustContainer.classList.add('active');

  // Calculate scroll percentage
  const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
  
  // Calculate bus path
  // The bus moves from left to right as you scroll down
  const maxLeft = window.innerWidth - 150; // Bus width is 120 + some padding
  const currentLeft = Math.min(Math.max(-50, scrollPercent * maxLeft), maxLeft);
  
  // The bus moves along a subtle sine wave path vertically relative to viewport
  const wave = Math.sin(scrollPercent * Math.PI * 4) * 20; 
  
  // Adjust base top position based on section
  let baseTop = 70; // percentage of viewport height
  
  if (scrollPercent < 0.1) {
    // In hero section, keep it lower
    baseTop = 80;
  } else if (scrollPercent > 0.9) {
    // Near footer, move it into view nicely
    baseTop = 85;
  }
  
  // Apply transformations
  busMascot.style.left = `${currentLeft}px`;
  busMascot.style.top = `calc(${baseTop}vh + ${wave}px)`;
  
  // Add a slight rotation based on scroll direction (simulating acceleration/braking)
  const rotation = Math.sin(scrollPercent * Math.PI * 8) * 5;
  busMascot.style.transform = `translateY(-50%) rotate(${rotation}deg)`;

  // Set timeout to detect scroll stop
  isScrolling = setTimeout(() => {
    // Remove exhaust when stopped
    exhaustContainer.classList.remove('active');
    
    // Return to horizontal idle state
    busMascot.style.transform = `translateY(-50%) rotate(0deg)`;
  }, 150);
});

// Initial position on load
window.dispatchEvent(new Event('scroll'));
