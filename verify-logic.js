#!/usr/bin/env node

/**
 * Simple verification script for Question Page logic
 * Tests the core functions without requiring a browser
 */

// Mock window object for testing
global.window = {
  innerWidth: 1024,
  innerHeight: 768
};

// Load the question.js functions
const fs = require('fs');
const questionJs = fs.readFileSync('question.js', 'utf8');

// Extract and evaluate the functions (excluding DOM-dependent code)
const MIN_DISTANCE = 150;
const VIEWPORT_PADDING = 20;

// Extract function definitions using eval (for testing purposes only)
eval(questionJs.match(/function isPositionSafe[\s\S]*?^}/m)[0]);
eval(questionJs.match(/function constrainToViewport[\s\S]*?^}/m)[0]);

console.log('🧪 Running Question Page Logic Tests\n');

let passCount = 0;
let failCount = 0;

function test(name, condition) {
  if (condition) {
    console.log(`✅ PASS: ${name}`);
    passCount++;
  } else {
    console.log(`❌ FAIL: ${name}`);
    failCount++;
  }
}

// Test Suite 1: isPositionSafe
console.log('📋 Test Suite 1: isPositionSafe Function\n');

test(
  'Position far from cursor is safe',
  isPositionSafe(0, 0, 200, 200, 150) === true
);

test(
  'Position close to cursor is not safe',
  isPositionSafe(100, 100, 110, 110, 150) === false
);

test(
  'Position exactly at min distance is safe',
  isPositionSafe(0, 0, 150, 0, 150) === true
);

test(
  'Position just under min distance is not safe',
  isPositionSafe(0, 0, 149, 0, 150) === false
);

test(
  'Position at diagonal distance is calculated correctly',
  isPositionSafe(0, 0, 107, 107, 150) === true // sqrt(107^2 + 107^2) ≈ 151.3 > 150
);

// Test Suite 2: constrainToViewport
console.log('\n📋 Test Suite 2: constrainToViewport Function\n');

const buttonWidth = 150;
const buttonHeight = 60;

test(
  'Normal position stays unchanged',
  (() => {
    const pos = constrainToViewport(100, 100, buttonWidth, buttonHeight);
    return pos.x === 100 && pos.y === 100;
  })()
);

test(
  'Negative X is clamped to VIEWPORT_PADDING',
  (() => {
    const pos = constrainToViewport(-50, 100, buttonWidth, buttonHeight);
    return pos.x === VIEWPORT_PADDING;
  })()
);

test(
  'Negative Y is clamped to VIEWPORT_PADDING',
  (() => {
    const pos = constrainToViewport(100, -50, buttonWidth, buttonHeight);
    return pos.y === VIEWPORT_PADDING;
  })()
);

test(
  'X beyond viewport is clamped to max allowed',
  (() => {
    const pos = constrainToViewport(2000, 100, buttonWidth, buttonHeight);
    const maxX = window.innerWidth - buttonWidth - VIEWPORT_PADDING;
    return pos.x === maxX;
  })()
);

test(
  'Y beyond viewport is clamped to max allowed',
  (() => {
    const pos = constrainToViewport(100, 2000, buttonWidth, buttonHeight);
    const maxY = window.innerHeight - buttonHeight - VIEWPORT_PADDING;
    return pos.y === maxY;
  })()
);

test(
  'Button right edge stays within viewport',
  (() => {
    const pos = constrainToViewport(window.innerWidth - 10, 100, buttonWidth, buttonHeight);
    return pos.x + buttonWidth <= window.innerWidth;
  })()
);

test(
  'Button bottom edge stays within viewport',
  (() => {
    const pos = constrainToViewport(100, window.innerHeight - 10, buttonWidth, buttonHeight);
    return pos.y + buttonHeight <= window.innerHeight;
  })()
);

// Test Suite 3: Edge Cases
console.log('\n📋 Test Suite 3: Edge Cases\n');

test(
  'Small viewport centers button',
  (() => {
    // Temporarily change viewport size
    const originalWidth = window.innerWidth;
    const originalHeight = window.innerHeight;
    window.innerWidth = 100;
    window.innerHeight = 100;
    
    const pos = constrainToViewport(50, 50, buttonWidth, buttonHeight);
    const expectedX = Math.max(0, (window.innerWidth - buttonWidth) / 2);
    const expectedY = Math.max(0, (window.innerHeight - buttonHeight) / 2);
    
    // Restore viewport
    window.innerWidth = originalWidth;
    window.innerHeight = originalHeight;
    
    return pos.x === expectedX && pos.y === expectedY;
  })()
);

test(
  'Zero-sized button is handled',
  (() => {
    const pos = constrainToViewport(100, 100, 0, 0);
    return pos.x === 100 && pos.y === 100;
  })()
);

test(
  'Position at exact viewport boundary is valid',
  (() => {
    const maxX = window.innerWidth - buttonWidth - VIEWPORT_PADDING;
    const maxY = window.innerHeight - buttonHeight - VIEWPORT_PADDING;
    const pos = constrainToViewport(maxX, maxY, buttonWidth, buttonHeight);
    return pos.x === maxX && pos.y === maxY;
  })()
);

// Summary
console.log('\n' + '='.repeat(50));
console.log(`📊 Test Results: ${passCount} passed, ${failCount} failed`);
console.log('='.repeat(50));

if (failCount === 0) {
  console.log('\n🎉 All tests passed! Question Page logic is working correctly.\n');
  process.exit(0);
} else {
  console.log('\n⚠️  Some tests failed. Please review the implementation.\n');
  process.exit(1);
}
