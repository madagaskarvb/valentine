// Question Page Controller
// Handles Yes button click navigation and No button evasion logic

// Constants for evasion behavior
const MIN_DISTANCE = 150; // Minimum distance from cursor in pixels
const VIEWPORT_PADDING = 20; // Padding from viewport edges

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  const yesBtn = document.getElementById('yes-btn');
  const noBtn = document.getElementById('no-btn');
  const valentineImage = document.querySelector('.valentine-image');
  
  // Initialize No button position
  if (noBtn && yesBtn) {
    initializeNoButtonPosition(noBtn, yesBtn);
  }
  
  // Set up event listener for Yes button click
  if (yesBtn) {
    yesBtn.addEventListener('click', handleYesClick);
  }
  
  // Set up event listener for No button hover (evasion)
  if (noBtn) {
    noBtn.addEventListener('mouseenter', handleNoHover);
  }
  
  // Set up image error handling
  if (valentineImage) {
    valentineImage.addEventListener('error', handleImageError);
  }
});

/**
 * Initialize No button position next to Yes button
 * @param {HTMLElement} noBtn - The No button element
 * @param {HTMLElement} yesBtn - The Yes button element
 */
function initializeNoButtonPosition(noBtn, yesBtn) {
  const yesBtnRect = yesBtn.getBoundingClientRect();
  const noBtnRect = noBtn.getBoundingClientRect();
  
  // Position No button to the right of Yes button with gap
  const gap = 32; // 2rem gap
  const initialLeft = yesBtnRect.right + gap;
  const initialTop = yesBtnRect.top;
  
  noBtn.style.left = `${initialLeft}px`;
  noBtn.style.top = `${initialTop}px`;
}

/**
 * Handle Yes button click - navigate to success page
 * Validates: Requirements 2.1
 */
function handleYesClick() {
  window.location.href = 'success.html';
}

/**
 * Handle image loading error - gracefully hide image
 * Validates: Requirements 6.2
 * @param {Event} event - The error event
 */
function handleImageError(event) {
  const image = event.target;
  // Hide the image gracefully to prevent broken image icon
  image.style.display = 'none';
  // Ensure page continues functioning normally
  console.log('Image failed to load, continuing without image');
}

/**
 * Handle No button hover - move button away from cursor
 * Validates: Requirements 3.1, 3.5
 * @param {MouseEvent} event - The mouse event
 */
function handleNoHover(event) {
  const noBtn = event.target;
  const cursorX = event.clientX;
  const cursorY = event.clientY;
  
  // Calculate new position away from cursor
  const newPosition = getRandomPosition(noBtn, cursorX, cursorY);
  
  // Apply new position
  noBtn.style.left = `${newPosition.x}px`;
  noBtn.style.top = `${newPosition.y}px`;
}

/**
 * Calculate a random safe position away from the cursor
 * Validates: Requirements 3.1, 3.3, 3.5
 * @param {HTMLElement} buttonElement - The button element
 * @param {number} cursorX - Cursor X position
 * @param {number} cursorY - Cursor Y position
 * @returns {{x: number, y: number}} New position coordinates
 */
function getRandomPosition(buttonElement, cursorX, cursorY) {
  const buttonRect = buttonElement.getBoundingClientRect();
  const buttonWidth = buttonRect.width;
  const buttonHeight = buttonRect.height;

  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;

  // Calculate safe boundaries
  const maxX = viewportWidth - buttonWidth - VIEWPORT_PADDING;
  const maxY = viewportHeight - buttonHeight - VIEWPORT_PADDING;

  let newX, newY;
  let attempts = 0;
  const maxAttempts = 50;

  // Try to find a safe position away from cursor
  do {
    newX = Math.random() * maxX + VIEWPORT_PADDING;
    newY = Math.random() * maxY + VIEWPORT_PADDING;
    attempts++;
  } while (!isPositionSafe(newX, newY, cursorX, cursorY, MIN_DISTANCE) && attempts < maxAttempts);

  // If we couldn't find a safe position, place it opposite to cursor
  if (attempts >= maxAttempts) {
    // Place button on opposite side of viewport from cursor
    newX = cursorX < viewportWidth / 2 ? maxX : VIEWPORT_PADDING;
    newY = cursorY < viewportHeight / 2 ? maxY : VIEWPORT_PADDING;
  }

  // Ensure position is constrained to viewport boundaries
  return constrainToViewport(newX, newY, buttonWidth, buttonHeight);
}

/**
 * Check if a position is safe (far enough from cursor)
 * Validates: Requirements 3.5
 * @param {number} x - Candidate X position
 * @param {number} y - Candidate Y position
 * @param {number} cursorX - Cursor X position
 * @param {number} cursorY - Cursor Y position
 * @param {number} minDistance - Minimum safe distance
 * @returns {boolean} True if position is safe
 */
function isPositionSafe(x, y, cursorX, cursorY, minDistance) {
  const distance = Math.sqrt(Math.pow(x - cursorX, 2) + Math.pow(y - cursorY, 2));
  return distance >= minDistance;
}
/**
 * Constrain button position to viewport boundaries
 * Validates: Requirements 3.3
 * @param {number} x - Candidate X position
 * @param {number} y - Candidate Y position
 * @param {number} buttonWidth - Button width
 * @param {number} buttonHeight - Button height
 * @returns {{x: number, y: number}} Constrained position coordinates
 */
function constrainToViewport(x, y, buttonWidth, buttonHeight) {
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;

  // Calculate maximum allowed positions
  const maxX = viewportWidth - buttonWidth - VIEWPORT_PADDING;
  const maxY = viewportHeight - buttonHeight - VIEWPORT_PADDING;

  // Handle edge case: viewport smaller than button + padding
  // In this case, center the button
  if (maxX < VIEWPORT_PADDING || maxY < VIEWPORT_PADDING) {
    return {
      x: Math.max(0, (viewportWidth - buttonWidth) / 2),
      y: Math.max(0, (viewportHeight - buttonHeight) / 2)
    };
  }

  // Clamp position to viewport bounds with padding
  const constrainedX = Math.max(VIEWPORT_PADDING, Math.min(x, maxX));
  const constrainedY = Math.max(VIEWPORT_PADDING, Math.min(y, maxY));

  return { x: constrainedX, y: constrainedY };
}
