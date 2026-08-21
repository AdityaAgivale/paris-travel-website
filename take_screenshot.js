import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Desktop
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: 'scratch/desktop.png', fullPage: true });

  // Mobile
  await page.setViewport({ width: 375, height: 667, isMobile: true });
  await page.reload({ waitUntil: 'networkidle0' });
  await page.screenshot({ path: 'scratch/mobile.png', fullPage: true });

  await browser.close();
  console.log('Screenshots saved.');
})();
