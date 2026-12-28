import { test, expect } from '@playwright/test';

test.use({
  baseURL: 'http://127.0.0.1:5173',
  reducedMotion: 'reduce',
});

test('desktop archive interactions and rendering', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('平行轨迹');
  await expect(page.locator('.timeline-item').first()).toBeVisible();
  await expect(page.locator('.track-row').first()).toBeVisible();

  const allEventCount = await page.locator('.timeline-item').count();
  await page.locator('[data-filter="official"]').click();
  const officialEventCount = await page.locator('.timeline-item').count();
  expect(officialEventCount).toBeGreaterThan(0);
  expect(officialEventCount).toBeLessThanOrEqual(allEventCount);
  await page.locator('[data-filter="all"]').click();
  await expect(page.locator('.timeline-item')).toHaveCount(allEventCount);

  const trackRows = page.locator('.track-row');
  const trackCount = await trackRows.count();
  await page.locator('[data-track-filter="简介明示"]').click();
  await expect(trackRows).toHaveCount(1);
  await page.locator('[data-track-filter="all"]').click();
  await expect(trackRows).toHaveCount(trackCount);

  if (trackCount > 1) {
    const secondTitle = await trackRows.nth(1).locator('.track-title strong').textContent();
    await trackRows.nth(1).locator('.track-select').click();
    await expect(page.locator('[data-now-title]')).toHaveText(secondTitle);
    await expect(trackRows.nth(1).locator('.track-select')).toHaveAttribute('aria-pressed', 'true');
  }

  await page.locator('[data-track-search]').fill('不存在的歌曲关键词');
  await expect(page.locator('#track-empty')).toBeVisible();
  await page.locator('[data-track-search]').fill('');
  await expect(page.locator('.track-row')).toHaveCount(trackCount);

  const sourceHref = await page.locator('.track-source').first().getAttribute('href');
  expect(sourceHref).toMatch(/^https?:\/\//);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
  expect(pageErrors).toEqual([]);

  await page.screenshot({ path: '/tmp/pel-desktop.png', fullPage: true });
});

test('mobile navigation and layout', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.locator('.menu-toggle')).toBeVisible();
  await page.locator('.menu-toggle').click();
  await expect(page.locator('#mobile-nav')).toBeVisible();
  await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded', 'true');
  await page.locator('#mobile-nav a[href="#playlist"]').click();
  await expect(page.locator('#mobile-nav')).toBeHidden();
  await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded', 'false');

  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
  await page.screenshot({ path: '/tmp/pel-mobile.png', fullPage: true });
});
