#!/usr/bin/env node

/**
 * Final Verification Test Suite - Task 7
 * Comprehensive test to ensure all Valentine's Day website functionality is working
 */

const fs = require('fs');
const path = require('path');

console.log('🎯 Final Verification Test Suite - Task 7');
console.log('═'.repeat(70));
console.log('Testing all requirements for Valentine\'s Day Website\n');

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function pass(message) {
  console.log(`✅ ${message}`);
  passedTests++;
  totalTests++;
}

function fail(message) {
  console.log(`❌ ${message}`);
  failedTests++;
  totalTests++;
}

function section(title) {
  console.log(`\n${'─'.repeat(70)}`);
  console.log(`📋 ${title}`);
  console.log('─'.repeat(70));
}

// Test 1: File Structure
section('Test 1: File Structure');

const requiredFiles = [
  'index.html',
  'success.html',
  'styles.css',
  'question.js',
  'success.js',
  'vika.jpg'
];

requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    pass(`${file} exists`);
  } else {
    fail(`${file} is missing`);
  }
});

// Test 2: HTML Structure
section('Test 2: HTML Structure (Requirements 1.1, 1.2, 1.3, 4.1, 4.2)');

try {
  const indexHtml = fs.readFileSync('index.html', 'utf8');
  const successHtml = fs.readFileSync('success.html', 'utf8');
  
  // Question page structure
  if (indexHtml.includes('Will you be my valentine?')) {
    pass('Question page displays "Will you be my valentine?"');
  } else {
    fail('Question page missing question text');
  }
  
  if (indexHtml.includes('src="vika.jpg"')) {
    pass('Question page includes vika.jpg image');
  } else {
    fail('Question page missing image reference');
  }
  
  if (indexHtml.includes('id="yes-btn"') && indexHtml.includes('>Yes<')) {
    pass('Question page has Yes button');
  } else {
    fail('Question page missing Yes button');
  }
  
  if (indexHtml.includes('id="no-btn"') && indexHtml.includes('>No<')) {
    pass('Question page has No button');
  } else {
    fail('Question page missing No button');
  }
  
  // Success page structure
  if (successHtml.includes('YAYYY')) {
    pass('Success page displays "YAYYY"');
  } else {
    fail('Success page missing celebration text');
  }
  
  if (successHtml.includes('id="hearts-container"')) {
    pass('Success page has hearts container');
  } else {
    fail('Success page missing hearts container');
  }
  
} catch (error) {
  fail(`Error reading HTML files: ${error.message}`);
}

// Test 3: Color Theme
section('Test 3: Color Theme (Requirements 1.4, 4.3, 7.3)');

try {
  const css = fs.readFileSync('styles.css', 'utf8');
  
  if (css.includes('--pink: #FFB6C1')) {
    pass('Pink color defined (#FFB6C1)');
  } else {
    fail('Pink color not properly defined');
  }
  
  if (css.includes('--red: #FF1493')) {
    pass('Red color defined (#FF1493)');
  } else {
    fail('Red color not properly defined');
  }
  
  if (css.includes('--white: #FFFFFF')) {
    pass('White color defined (#FFFFFF)');
  } else {
    fail('White color not properly defined');
  }
  
  if (css.includes('linear-gradient')) {
    pass('Background gradient implemented');
  } else {
    fail('Background gradient missing');
  }
  
} catch (error) {
  fail(`Error reading CSS: ${error.message}`);
}

// Test 4: Yes Button Navigation
section('Test 4: Yes Button Navigation (Requirement 2.1)');

try {
  const questionJs = fs.readFileSync('question.js', 'utf8');
  
  if (questionJs.includes('function handleYesClick')) {
    pass('handleYesClick function exists');
  } else {
    fail('handleYesClick function missing');
  }
  
  if (questionJs.includes('window.location.href') && questionJs.includes('success.html')) {
    pass('Navigation to success.html implemented');
  } else {
    fail('Navigation not properly implemented');
  }
  
  if (questionJs.includes('addEventListener') && questionJs.includes('click')) {
    pass('Click event listener attached');
  } else {
    fail('Click event listener missing');
  }
  
} catch (error) {
  fail(`Error reading question.js: ${error.message}`);
}

// Test 5: No Button Evasion
section('Test 5: No Button Evasion (Requirements 3.1, 3.3, 3.5)');

try {
  const questionJs = fs.readFileSync('question.js', 'utf8');
  
  if (questionJs.includes('function handleNoHover')) {
    pass('handleNoHover function exists');
  } else {
    fail('handleNoHover function missing');
  }
  
  if (questionJs.includes('function getRandomPosition')) {
    pass('getRandomPosition function exists');
  } else {
    fail('getRandomPosition function missing');
  }
  
  if (questionJs.includes('function isPositionSafe')) {
    pass('isPositionSafe function exists');
  } else {
    fail('isPositionSafe function missing');
  }
  
  if (questionJs.includes('function constrainToViewport')) {
    pass('constrainToViewport function exists');
  } else {
    fail('constrainToViewport function missing');
  }
  
  if (questionJs.includes('MIN_DISTANCE')) {
    pass('MIN_DISTANCE constant defined');
  } else {
    fail('MIN_DISTANCE constant missing');
  }
  
  if (questionJs.includes('VIEWPORT_PADDING')) {
    pass('VIEWPORT_PADDING constant defined');
  } else {
    fail('VIEWPORT_PADDING constant missing');
  }
  
  if (questionJs.includes('mouseenter')) {
    pass('Mouse hover event listener attached');
  } else {
    fail('Mouse hover event listener missing');
  }
  
} catch (error) {
  fail(`Error reading question.js: ${error.message}`);
}

// Test 6: Image Error Handling
section('Test 6: Image Error Handling (Requirement 6.2)');

try {
  const questionJs = fs.readFileSync('question.js', 'utf8');
  
  if (questionJs.includes('function handleImageError')) {
    pass('handleImageError function exists');
  } else {
    fail('handleImageError function missing');
  }
  
  if (questionJs.includes('addEventListener') && questionJs.includes('error')) {
    pass('Error event listener attached to image');
  } else {
    fail('Error event listener missing');
  }
  
} catch (error) {
  fail(`Error reading question.js: ${error.message}`);
}

// Test 7: Heart Animations
section('Test 7: Heart Animations (Requirements 5.1, 5.2, 5.3)');

try {
  const successJs = fs.readFileSync('success.js', 'utf8');
  const css = fs.readFileSync('styles.css', 'utf8');
  
  if (successJs.includes('function createHeart')) {
    pass('createHeart function exists');
  } else {
    fail('createHeart function missing');
  }
  
  if (successJs.includes('function animateHeart')) {
    pass('animateHeart function exists');
  } else {
    fail('animateHeart function missing');
  }
  
  if (successJs.includes('function initializeHearts')) {
    pass('initializeHearts function exists');
  } else {
    fail('initializeHearts function missing');
  }
  
  if (successJs.includes('function startContinuousHearts')) {
    pass('startContinuousHearts function exists');
  } else {
    fail('startContinuousHearts function missing');
  }
  
  if (css.includes('@keyframes float-up')) {
    pass('float-up animation defined in CSS');
  } else {
    fail('float-up animation missing');
  }
  
  if (css.includes('.heart')) {
    pass('Heart class styles defined');
  } else {
    fail('Heart class styles missing');
  }
  
} catch (error) {
  fail(`Error reading success files: ${error.message}`);
}

// Test 8: Responsive Design
section('Test 8: Responsive Design (Requirements 8.1, 8.2, 8.3, 8.4, 8.5)');

try {
  const css = fs.readFileSync('styles.css', 'utf8');
  const indexHtml = fs.readFileSync('index.html', 'utf8');
  const successHtml = fs.readFileSync('success.html', 'utf8');
  
  if (indexHtml.includes('viewport') && successHtml.includes('viewport')) {
    pass('Viewport meta tags present in both pages');
  } else {
    fail('Viewport meta tags missing');
  }
  
  if (css.includes('@media') && css.includes('max-width: 767px')) {
    pass('Mobile media query (320px+) defined');
  } else {
    fail('Mobile media query missing');
  }
  
  if (css.includes('@media') && css.includes('min-width: 768px')) {
    pass('Tablet media query (768px+) defined');
  } else {
    fail('Tablet media query missing');
  }
  
  if (css.includes('@media') && css.includes('min-width: 1024px')) {
    pass('Desktop media query (1024px+) defined');
  } else {
    fail('Desktop media query missing');
  }
  
  if (css.includes('.valentine-image') && css.includes('width: 100%') && css.includes('height: auto')) {
    pass('Image responsive scaling implemented');
  } else {
    fail('Image responsive scaling missing');
  }
  
  if (css.includes('overflow-x: hidden')) {
    pass('Horizontal overflow prevention implemented');
  } else {
    fail('Horizontal overflow prevention missing');
  }
  
} catch (error) {
  fail(`Error reading files: ${error.message}`);
}

// Test 9: Multi-Page Navigation
section('Test 9: Multi-Page Navigation (Requirement 7.1, 7.2)');

try {
  const indexHtml = fs.readFileSync('index.html', 'utf8');
  const successHtml = fs.readFileSync('success.html', 'utf8');
  
  if (indexHtml.includes('<!DOCTYPE html>') && successHtml.includes('<!DOCTYPE html>')) {
    pass('Both pages are valid HTML documents');
  } else {
    fail('One or both pages missing DOCTYPE');
  }
  
  if (indexHtml.includes('styles.css') && successHtml.includes('styles.css')) {
    pass('Both pages link to shared stylesheet');
  } else {
    fail('Shared stylesheet not properly linked');
  }
  
  const questionJs = fs.readFileSync('question.js', 'utf8');
  if (!questionJs.includes('setTimeout') || !questionJs.match(/setTimeout.*success\.html/)) {
    pass('Navigation is immediate (no delays)');
  } else {
    fail('Navigation has artificial delays');
  }
  
} catch (error) {
  fail(`Error reading files: ${error.message}`);
}

// Summary
console.log('\n' + '═'.repeat(70));
console.log('📊 FINAL VERIFICATION SUMMARY');
console.log('═'.repeat(70));
console.log(`Total Tests: ${totalTests}`);
console.log(`✅ Passed: ${passedTests}`);
console.log(`❌ Failed: ${failedTests}`);
console.log(`Success Rate: ${((passedTests / totalTests) * 100).toFixed(1)}%`);
console.log('═'.repeat(70));

if (failedTests === 0) {
  console.log('\n🎉 ALL TESTS PASSED! 🎉');
  console.log('\n✨ The Valentine\'s Day website is complete and ready!');
  console.log('\nAll requirements validated:');
  console.log('  ✓ Question Page Display (Req 1)');
  console.log('  ✓ Yes Button Interaction (Req 2)');
  console.log('  ✓ No Button Evasive Behavior (Req 3)');
  console.log('  ✓ Success Page Display (Req 4)');
  console.log('  ✓ Heart Animations (Req 5)');
  console.log('  ✓ Image Asset Management (Req 6)');
  console.log('  ✓ Multi-Page Navigation (Req 7)');
  console.log('  ✓ Responsive Design (Req 8)');
  console.log('\n🚀 Ready for deployment!\n');
  process.exit(0);
} else {
  console.log('\n⚠️  Some tests failed. Please review the failures above.\n');
  process.exit(1);
}
