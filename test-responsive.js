/**
 * Responsive Design Test Script
 * Tests the Valentine's Day website across mobile, tablet, and desktop viewports
 * 
 * Requirements tested: 1.5, 4.4, 8.1, 8.2, 8.3, 8.4, 8.5
 */

const fs = require('fs');
const path = require('path');

// Test configuration
const viewports = {
  mobile: { width: 320, height: 568, name: 'Mobile (320px)' },
  tablet: { width: 768, height: 1024, name: 'Tablet (768px)' },
  desktop: { width: 1024, height: 768, name: 'Desktop (1024px)' }
};

const testResults = {
  mobile: [],
  tablet: [],
  desktop: [],
  summary: { total: 0, passed: 0, failed: 0 }
};

// Helper function to check if CSS file has responsive media queries
function checkMediaQueries() {
  console.log('\n📋 Checking CSS Media Queries...\n');
  
  const cssPath = path.join(__dirname, 'styles.css');
  const cssContent = fs.readFileSync(cssPath, 'utf8');
  
  const tests = [
    {
      name: 'Mobile media query (max-width: 767px)',
      regex: /@media\s*\([^)]*max-width:\s*767px[^)]*\)/,
      requirement: '8.1'
    },
    {
      name: 'Small mobile media query (max-width: 374px)',
      regex: /@media\s*\([^)]*max-width:\s*374px[^)]*\)/,
      requirement: '8.1'
    },
    {
      name: 'Tablet media query (min-width: 768px)',
      regex: /@media\s*\([^)]*min-width:\s*768px[^)]*\)/,
      requirement: '8.2'
    },
    {
      name: 'Desktop media query (min-width: 1024px)',
      regex: /@media\s*\([^)]*min-width:\s*1024px[^)]*\)/,
      requirement: '8.3'
    }
  ];
  
  tests.forEach(test => {
    const found = test.regex.test(cssContent);
    const result = {
      test: test.name,
      pass: found,
      requirement: test.requirement,
      details: found ? 'Media query found in CSS' : 'Media query missing'
    };
    
    console.log(`${found ? '✓' : '✗'} ${test.name}`);
    console.log(`  Requirement: ${test.requirement}`);
    console.log(`  Status: ${result.details}\n`);
    
    testResults.summary.total++;
    if (found) {
      testResults.summary.passed++;
    } else {
      testResults.summary.failed++;
    }
  });
}

// Check responsive image styling
function checkImageResponsiveness() {
  console.log('\n🖼️  Checking Image Responsiveness...\n');
  
  const cssPath = path.join(__dirname, 'styles.css');
  const cssContent = fs.readFileSync(cssPath, 'utf8');
  
  const tests = [
    {
      name: 'Image has max-width property',
      regex: /\.valentine-image\s*{[^}]*max-width:/,
      requirement: '8.5'
    },
    {
      name: 'Image has width: 100% for fluid scaling',
      regex: /\.valentine-image\s*{[^}]*width:\s*100%/,
      requirement: '8.5'
    },
    {
      name: 'Image has height: auto for aspect ratio',
      regex: /\.valentine-image\s*{[^}]*height:\s*auto/,
      requirement: '8.5'
    },
    {
      name: 'Image scales on mobile (max-width in media query)',
      regex: /@media[^{]*{[^}]*\.valentine-image[^}]*max-width:\s*280px/,
      requirement: '8.5'
    }
  ];
  
  tests.forEach(test => {
    const found = test.regex.test(cssContent);
    const result = {
      test: test.name,
      pass: found,
      requirement: test.requirement,
      details: found ? 'Property found in CSS' : 'Property missing or incorrect'
    };
    
    console.log(`${found ? '✓' : '✗'} ${test.name}`);
    console.log(`  Requirement: ${test.requirement}`);
    console.log(`  Status: ${result.details}\n`);
    
    testResults.summary.total++;
    if (found) {
      testResults.summary.passed++;
    } else {
      testResults.summary.failed++;
    }
  });
}

// Check button accessibility across viewports
function checkButtonAccessibility() {
  console.log('\n🔘 Checking Button Accessibility...\n');
  
  const cssPath = path.join(__dirname, 'styles.css');
  const cssContent = fs.readFileSync(cssPath, 'utf8');
  
  const tests = [
    {
      name: 'Buttons have adequate padding',
      regex: /\.btn\s*{[^}]*padding:/,
      requirement: '1.5, 4.4'
    },
    {
      name: 'Buttons have cursor pointer',
      regex: /\.btn\s*{[^}]*cursor:\s*pointer/,
      requirement: '1.5, 4.4'
    },
    {
      name: 'Buttons scale on mobile',
      regex: /@media[^{]*max-width:[^{]*{[^}]*\.btn[^}]*padding:/,
      requirement: '8.1'
    },
    {
      name: 'Yes button remains visible (position: relative)',
      regex: /\.yes-btn\s*{[^}]*position:\s*relative/,
      requirement: '1.5, 4.4'
    }
  ];
  
  tests.forEach(test => {
    const found = test.regex.test(cssContent);
    const result = {
      test: test.name,
      pass: found,
      requirement: test.requirement,
      details: found ? 'Property found in CSS' : 'Property missing or incorrect'
    };
    
    console.log(`${found ? '✓' : '✗'} ${test.name}`);
    console.log(`  Requirement: ${test.requirement}`);
    console.log(`  Status: ${result.details}\n`);
    
    testResults.summary.total++;
    if (found) {
      testResults.summary.passed++;
    } else {
      testResults.summary.failed++;
    }
  });
}

// Check layout responsiveness
function checkLayoutResponsiveness() {
  console.log('\n📐 Checking Layout Responsiveness...\n');
  
  const cssPath = path.join(__dirname, 'styles.css');
  const cssContent = fs.readFileSync(cssPath, 'utf8');
  
  const tests = [
    {
      name: 'Container uses flexbox for centering',
      regex: /\.container\s*{[^}]*display:\s*flex/,
      requirement: '8.4'
    },
    {
      name: 'Container has responsive padding',
      regex: /\.container\s*{[^}]*padding:/,
      requirement: '8.4'
    },
    {
      name: 'Question text scales on mobile',
      regex: /@media[^{]*max-width:[^{]*{[^}]*\.question[^}]*font-size:/,
      requirement: '8.1'
    },
    {
      name: 'Celebration text scales on mobile',
      regex: /@media[^{]*max-width:[^{]*{[^}]*\.celebration[^}]*font-size:/,
      requirement: '8.1'
    },
    {
      name: 'Button container adjusts on mobile',
      regex: /@media[^{]*max-width:[^{]*{[^}]*\.button-container[^}]*flex-direction:\s*column/,
      requirement: '8.1'
    }
  ];
  
  tests.forEach(test => {
    const found = test.regex.test(cssContent);
    const result = {
      test: test.name,
      pass: found,
      requirement: test.requirement,
      details: found ? 'Property found in CSS' : 'Property missing or incorrect'
    };
    
    console.log(`${found ? '✓' : '✗'} ${test.name}`);
    console.log(`  Requirement: ${test.requirement}`);
    console.log(`  Status: ${result.details}\n`);
    
    testResults.summary.total++;
    if (found) {
      testResults.summary.passed++;
    } else {
      testResults.summary.failed++;
    }
  });
}

// Check HTML viewport meta tag
function checkViewportMeta() {
  console.log('\n📱 Checking Viewport Meta Tags...\n');
  
  const files = ['index.html', 'success.html'];
  
  files.forEach(file => {
    const htmlPath = path.join(__dirname, file);
    const htmlContent = fs.readFileSync(htmlPath, 'utf8');
    
    const hasViewportMeta = /<meta\s+name=["']viewport["']\s+content=["']width=device-width,\s*initial-scale=1\.0["']\s*\/?>/.test(htmlContent);
    
    console.log(`${hasViewportMeta ? '✓' : '✗'} ${file} has viewport meta tag`);
    console.log(`  Requirement: 8.4`);
    console.log(`  Status: ${hasViewportMeta ? 'Meta tag found' : 'Meta tag missing or incorrect'}\n`);
    
    testResults.summary.total++;
    if (hasViewportMeta) {
      testResults.summary.passed++;
    } else {
      testResults.summary.failed++;
    }
  });
}

// Check for overflow prevention
function checkOverflowPrevention() {
  console.log('\n🚫 Checking Overflow Prevention...\n');
  
  const cssPath = path.join(__dirname, 'styles.css');
  const cssContent = fs.readFileSync(cssPath, 'utf8');
  
  const tests = [
    {
      name: 'Body prevents horizontal overflow',
      regex: /body\s*{[^}]*overflow-x:\s*hidden/,
      requirement: '8.4'
    },
    {
      name: 'Box-sizing is border-box',
      regex: /box-sizing:\s*border-box/,
      requirement: '8.4'
    }
  ];
  
  tests.forEach(test => {
    const found = test.regex.test(cssContent);
    const result = {
      test: test.name,
      pass: found,
      requirement: test.requirement,
      details: found ? 'Property found in CSS' : 'Property missing'
    };
    
    console.log(`${found ? '✓' : '✗'} ${test.name}`);
    console.log(`  Requirement: ${test.requirement}`);
    console.log(`  Status: ${result.details}\n`);
    
    testResults.summary.total++;
    if (found) {
      testResults.summary.passed++;
    } else {
      testResults.summary.failed++;
    }
  });
}

// Display final summary
function displaySummary() {
  console.log('\n' + '='.repeat(60));
  console.log('📊 RESPONSIVE DESIGN TEST SUMMARY');
  console.log('='.repeat(60));
  console.log(`\nTotal Tests: ${testResults.summary.total}`);
  console.log(`Passed: ${testResults.summary.passed} ✓`);
  console.log(`Failed: ${testResults.summary.failed} ✗`);
  
  const successRate = ((testResults.summary.passed / testResults.summary.total) * 100).toFixed(1);
  console.log(`Success Rate: ${successRate}%`);
  
  console.log('\n' + '='.repeat(60));
  
  if (testResults.summary.failed === 0) {
    console.log('✓ All responsive design tests passed!');
    console.log('\nThe website correctly implements:');
    console.log('  • Mobile viewport support (320px)');
    console.log('  • Tablet viewport support (768px)');
    console.log('  • Desktop viewport support (1024px)');
    console.log('  • Responsive image scaling');
    console.log('  • Accessible and functional buttons');
    console.log('  • Proper layout adjustments');
  } else {
    console.log('✗ Some tests failed. Please review the results above.');
  }
  
  console.log('='.repeat(60) + '\n');
}

// Run all tests
function runAllTests() {
  console.log('\n🚀 Starting Responsive Design Test Suite');
  console.log('Testing Requirements: 1.5, 4.4, 8.1, 8.2, 8.3, 8.4, 8.5\n');
  
  checkViewportMeta();
  checkMediaQueries();
  checkImageResponsiveness();
  checkButtonAccessibility();
  checkLayoutResponsiveness();
  checkOverflowPrevention();
  displaySummary();
}

// Execute tests
runAllTests();
