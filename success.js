/**
 * Success Page Controller
 * Generates and animates heart elements for the celebration page
 */

/**
 * Creates a heart element with random properties
 * @returns {HTMLElement} Heart DOM element with random size, color, and position
 */
function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.textContent = '❤️';
  
  // Random size between 1.5rem and 3rem
  const size = Math.random() * 1.5 + 1.5;
  heart.style.fontSize = `${size}rem`;
  
  // Random color from theme: pink, red, or white
  const colors = ['#FFB6C1', '#FF1493', '#FFFFFF'];
  const color = colors[Math.floor(Math.random() * colors.length)];
  heart.style.color = color;
  
  // Random starting horizontal position (0% to 100% of viewport width)
  const startX = Math.random() * 100;
  heart.style.left = `${startX}%`;
  
  // Start at bottom of viewport
  heart.style.bottom = '0';
  
  // Random horizontal drift for animation
  const drift = (Math.random() - 0.5) * 100; // -50px to 50px
  heart.style.setProperty('--drift', `${drift}px`);
  
  return heart;
}

/**
 * Animates a heart element and removes it from DOM after animation completes
 * @param {HTMLElement} heartElement - The heart element to animate
 */
function animateHeart(heartElement) {
  // The CSS animation is already applied via the 'heart' class
  // We just need to remove the element after animation completes
  
  // Animation duration is 4s as defined in CSS
  const animationDuration = 4000;
  
  setTimeout(() => {
    if (heartElement.parentNode) {
      heartElement.parentNode.removeChild(heartElement);
    }
  }, animationDuration);
}

/**
 * Creates multiple hearts on page load with staggered animation start times
 * @param {number} count - Number of hearts to create initially
 */
function initializeHearts(count = 15) {
  const container = document.getElementById('hearts-container');
  
  if (!container) {
    console.error('Hearts container not found');
    return;
  }
  
  for (let i = 0; i < count; i++) {
    // Stagger the creation of hearts over 2 seconds
    const delay = (i / count) * 2000;
    
    setTimeout(() => {
      const heart = createHeart();
      container.appendChild(heart);
      animateHeart(heart);
    }, delay);
  }
}

/**
 * Starts continuous heart creation at regular intervals
 * @param {number} interval - Time in milliseconds between creating new hearts
 */
function startContinuousHearts(interval = 300) {
  const container = document.getElementById('hearts-container');
  
  if (!container) {
    console.error('Hearts container not found');
    return;
  }
  
  setInterval(() => {
    const heart = createHeart();
    container.appendChild(heart);
    animateHeart(heart);
  }, interval);
}

// Initialize hearts when the page loads
document.addEventListener('DOMContentLoaded', () => {
  initializeHearts(15);
  startContinuousHearts(300);
});
