import { chromium, devices } from 'playwright';

async function main() {
  const browser = await chromium.launch({ 
    headless: true 
  });

  const context = await browser.newContext({
    ...devices['Pixel 7'],
    locale: 'en-US',
    timezoneId: 'Asia/Karachi',
  });

  // Add your X cookies
  await context.addCookies([
    {
      name: 'auth_token',
      value: process.env.X_AUTH_TOKEN,
      domain: '.x.com',
      path: '/'
    },
    {
      name: 'ct0',
      value: process.env.X_CT0,
      domain: '.x.com',
      path: '/'
    }
  ]);

  const page = await context.newPage();

  try {
    console.log('Opening X...');
    await page.goto('https://x.com/home', { waitUntil: 'networkidle' });

    // Click compose button
    await page.click('[data-testid="SideNav_NewTweet_Button"]', { timeout: 10000 });

    // Wait for tweet composer
    await page.waitForSelector('[data-testid="tweetTextarea_0"]', { timeout: 15000 });

    const postText = `Wataa\nhttps://pex.teentoday.cfd/xMFB7q`;
    await page.fill('[data-testid="tweetTextarea_0"]', postText);

    // Wait for link preview (social card) to load
    await page.waitForTimeout(5000);

    // Click Post button
    await page.click('[data-testid="tweetButton"]');

    console.log('✅ Post successfully sent!');
  } catch (error) {
    console.error('❌ Failed:', error.message);
    await page.screenshot({ path: 'error.png' }).catch(() => {});
    throw error;
  } finally {
    await browser.close();
  }
}

main().catch(console.error);
