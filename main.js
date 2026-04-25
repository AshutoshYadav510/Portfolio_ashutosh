// Intersection Observer for scroll animations
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Optional: Stop observing once visible if you only want it to animate once
      // observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Elements to animate
document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll('.fade-in, .fade-in-delay, .slide-up, .slide-up-delay');
  
  animatedElements.forEach(el => {
    observer.observe(el);
  });

  // Parallax effect for background text
  const bgText = document.querySelector('.bg-outlined-text');
  
  window.addEventListener('scroll', () => {
    if (bgText) {
      const scrollY = window.scrollY;
      bgText.style.transform = `translate(-50%, calc(-50% - ${scrollY * 0.1}px))`;
    }
  });
});
