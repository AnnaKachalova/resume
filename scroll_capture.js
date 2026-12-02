const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const context = await browser.createContext();
  const page = await context.newPage();
  
  await page.goto('http://localhost:5173');
  
  // Set viewport
  await page.setViewportSize({ width: 1024, height: 768 });
  
  // Get scroll height
  const scrollHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  console.log('Total scroll height:', scrollHeight);
  
  // Take screenshot at top
  await page.screenshot({ path: './screenshot-top.png', fullPage: false });
  console.log('Screenshot at top saved');
  
  // Scroll to middle
  await page.evaluate(() => window.scrollTo(0, 400));
  await page.waitForTimeout(300);
  await page.screenshot({ path: './screenshot-middle.png', fullPage: false });
  console.log('Screenshot at middle saved');
  
  // Scroll to bottom
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(300);
  await page.screenshot({ path: './screenshot-bottom.png', fullPage: false });
  console.log('Screenshot at bottom saved');
  
  await browser.close();
})();
