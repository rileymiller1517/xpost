const { chromium, devices } = require('playwright');

async function postToX() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    ...devices['Pixel 7'], // Or iPhone 13, etc. for mobile-like
    locale: 'en-US',
    timezoneId: 'Asia/Karachi', // Your timezone
  });

  // Inject cookies
  await context.addCookies([
    { name: 'auth_token', value: process.env.X_AUTH_TOKEN, domain: '.x.com', path: '/' },
    { name: 'ct0', value: process.env.X_CT0, domain: '.x.com', path: '/' },
    // Add more cookies as needed
  ]);

  const page = await context.newPage();

  await page.goto('https://x.com/compose/tweet'); // Or home and click compose

  // Wait for composer
  await page.waitForSelector('[data-testid="tweetTextarea_0"]');

  await page.fill('[data-testid="tweetTextarea_0"]', 'Wataa\nhttps://pex.teentoday.cfd/xMFB7q');

  // Optional: Wait for link preview to load (social card)
  await page.waitForTimeout(3000); // Or better selector wait

  // Click Post
  await page.click('[data-testid="tweetButton"]');

  console.log('Posted!');
  await browser.close();
}

postToX().catch(console.error);
