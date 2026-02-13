#!/usr/bin/env node

/**
 * Navigation Flow Test Suite - Task 6.1
 * Tests Requirements 2.1, 7.2, 7.3
 */

const fs = require('fs');
const path = require('path');

console.log('🧪 Navigation Flow Test Suite - Task 6.1\n');
console.log('Testing Requirements:');
console.log('  - 2.1: Clicking Yes navigates to success.html');
console.log('  - 7.2: Transition is immediate');
console.log('  - 7.3: Both pages maintain consistent color theme\n');

let passCount = 0;
let failCount = 0;

function pass(message) {
  console.log(`✅ PASS: ${message}`);
  passCount++;
}

function fail(message) {
  console.log(`❌ FAIL: ${message}`);
  failCount++;
}

function info(message) {
  console.log(`ℹ️  INFO: ${message}`);
}

// Test 1: Verify Yes button navigation implementation
console.log('\n📋 Test 1: Yes Button Navigation Implementation');
console.log('─'.repeat(60));

try {
  const questionJs = fs.readFileSync('question.js', 'utf8');
  
  // Check for handleYesClick function
  if (questionJs.includes('function handleYesClick()')) {
    pass('handleYesClick function exists');
  } else {
    fail('handleYesClick function not found');
  }
  
  // Check for navigation to success.html
  if (questionJs.includes('window.location.href') && questionJs.includes('success.html')) {
    pass('Navigation uses window.location.href to success.html');
  } else {
    fail('Navigation to success.html not properly implemented');
  }
  
  // Check for event listener setup
  if (questionJs.includes('addEventListener') && questionJs.includes('click') && questionJs.includes('handleYesClick')) {
    pass('Click event listener attached to Yes button');
  } else {
    fail('Click event listener not properly attached');
  }
  
} catch (error) {
  fail(`Could not read question.js: ${error.message}`);
}

// Test 2: Verify immediate transition (no delays)
console.log('\n📋 Test 2: Immediate Transition Verification');
console.log('─'.repeat(60));

try {
  const questionJs = fs.readFileSync('question.js', 'utf8');
  
  // Check for no setTimeout delays in navigation
  const hasDelayInNavigation = questionJs.match(/setTimeout.*success\.html/) || 
                               questionJs.match(/delay.*success\.html/);
  
  if (!hasDelayInNavigation) {
    pass('No artificial delays detected in navigation code');
  } else {
    fail('Delay mechanism detected - transition is not immediate');
  }
  
  // Verify handleYesClick is simple and direct
  const handleYesClickMatch = questionJs.match(/function handleYesClick\(\)\s*{([^}]*)}/);
  if (handleYesClickMatch) {
    const functionBody = handleYesClickMatch[1].trim();
    const lines = functionBody.split('\n').filter(line => line.trim() && !line.trim().startsWith('//'));
    
    if (lines.length <= 2) {
      pass('handleYesClick function is simple and direct (immediate navigation)');
    } else {
      info(`handleYesClick has ${lines.length} lines - may contain unnecessary logic`);
    }
  }
  
} catch (error) {
  fail(`Could not verify transition timing: ${error.message}`);
}

// Test 3: Verify color theme consistency
console.log('\n📋 Test 3: Color Theme Consistency');
console.log('─'.repeat(60));

try {
  const indexHtml = fs.readFileSync('index.html', 'utf8');
  const successHtml = fs.readFileSync('success.html', 'utf8');
  const stylesCSS = fs.readFileSync('styles.css', 'utf8');
  
  // Check both pages link to same stylesheet
  const indexStyleMatch = indexHtml.match(/<link[^>]*href="([^"]*styles\.css[^"]*)"/);
  const successStyleMatch = successHtml.match(/<link[^>]*href="([^"]*styles\.css[^"]*)"/);
  
  if (indexStyleMatch && successStyleMatch) {
    if (indexStyleMatch[1] === successStyleMatch[1]) {
      pass('Both pages link to the same stylesheet (styles.css)');
    } else {
      fail(`Pages use different stylesheets: ${indexStyleMatch[1]} vs ${successStyleMatch[1]}`);
    }
  } else {
    fail('Could not find stylesheet links in one or both pages');
  }
  
  // Check for color theme variables
  const hasPink = stylesCSS.includes('--pink') && stylesCSS.includes('#FFB6C1');
  const hasRed = stylesCSS.includes('--red') && stylesCSS.includes('#FF1493');
  const hasWhite = stylesCSS.includes('--white') && stylesCSS.includes('#FFFFFF');
  
  if (hasPink && hasRed && hasWhite) {
    pass('Color theme defined with pink (#FFB6C1), red (#FF1493), and white (#FFFFFF)');
  } else {
    fail('Color theme variables not properly defined');
    if (!hasPink) info('  Missing --pink: #FFB6C1');
    if (!hasRed) info('  Missing --red: #FF1493');
    if (!hasWhite) info('  Missing --white: #FFFFFF');
  }
  
  // Check if both pages use the same background
  const usesGradient = stylesCSS.includes('linear-gradient') && 
                      stylesCSS.includes('var(--pink)') && 
                      stylesCSS.includes('var(--red)');
  
  if (usesGradient) {
    pass('Both pages share the same background gradient using color theme');
  } else {
    fail('Background gradient not using color theme variables');
  }
  
  // Check body styling applies to both pages
  const bodyStyleMatch = stylesCSS.match(/body\s*{([^}]*)}/);
  if (bodyStyleMatch && bodyStyleMatch[1].includes('background')) {
    pass('Body background styling applies to both pages');
  } else {
    fail('Body background styling not found');
  }
  
} catch (error) {
  fail(`Could not verify color theme: ${error.message}`);
}

// Test 4: Verify page structure
console.log('\n📋 Test 4: Page Structure Verification');
console.log('─'.repeat(60));

try {
  const indexHtml = fs.readFileSync('index.html', 'utf8');
  const successHtml = fs.readFileSync('success.html', 'utf8');
  
  // Check index.html has Yes button
  if (indexHtml.includes('id="yes-btn"')) {
    pass('Question page has Yes button with correct ID');
  } else {
    fail('Question page missing Yes button with id="yes-btn"');
  }
  
  // Check index.html links to question.js
  if (indexHtml.includes('question.js')) {
    pass('Question page links to question.js');
  } else {
    fail('Question page does not link to question.js');
  }
  
  // Check success.html exists and has proper structure
  if (successHtml.includes('YAYYY')) {
    pass('Success page contains celebration text');
  } else {
    fail('Success page missing celebration text');
  }
  
  // Check both pages have proper DOCTYPE
  if (indexHtml.startsWith('<!DOCTYPE html>') && successHtml.startsWith('<!DOCTYPE html>')) {
    pass('Both pages have proper DOCTYPE declaration');
  } else {
    fail('One or both pages missing DOCTYPE declaration');
  }
  
} catch (error) {
  fail(`Could not verify page structure: ${error.message}`);
}

// Summary
console.log('\n' + '═'.repeat(60));
console.log('📊 Test Summary');
console.log('═'.repeat(60));
console.log(`Total Tests: ${passCount + failCount}`);
console.log(`✅ Passed: ${passCount}`);
console.log(`❌ Failed: ${failCount}`);

if (failCount === 0) {
  console.log('\n🎉 All tests passed! Navigation flow is working correctly.');
  console.log('\n✨ Task 6.1 Requirements Validated:');
  console.log('   ✓ Requirement 2.1: Yes button navigates to success.html');
  console.log('   ✓ Requirement 7.2: Transition is immediate');
  console.log('   ✓ Requirement 7.3: Color theme is consistent across pages');
  process.exit(0);
} else {
  console.log('\n⚠️  Some tests failed. Please review the failures above.');
  process.exit(1);
}
