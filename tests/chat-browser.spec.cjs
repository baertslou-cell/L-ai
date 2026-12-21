// Browser regression tests; no model downloads or external services.
const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
test.beforeEach(async ({ page }) => {
  await page.route('**/*', route => route.request().url() === 'http://localhost:8765/' ? route.fulfill({contentType:'text/html',body:html}) : route.abort());
  await page.addInitScript(() => { Object.defineProperty(globalThis, 'LanguageModel', {value:undefined, configurable:true}); });
  await page.goto('http://localhost:8765/');
});
test('composer, plus menu and escape', async ({page}) => {
  await expect(page.locator('#question')).toBeVisible();
  await page.locator('.chat-composer button').first().click();
  await expect(page.locator('#menu')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#menu')).toBeHidden();
});
test('offline fallback, separate conversations and reload', async ({page}) => {
  await page.locator('#question').fill('Eerste testbericht');
  await page.locator('#runButton').click();
  await expect(page.locator('#result')).toContainText('Geen ingebouwd model');
  await page.locator('#newChat').click();
  await expect(page.locator('#result')).not.toContainText('Eerste testbericht');
  await page.locator('#question').fill('Tweede testbericht');
  await page.locator('#runButton').click();
  await expect(page.locator('#result')).toContainText('Geen ingebouwd model');
  await page.reload();
  await page.locator('#recent').getByRole('button',{name:'Eerste testbericht',exact:true}).click();
  await expect(page.locator('#result')).toContainText('Eerste testbericht');
  await expect(page.locator('#result')).not.toContainText('Tweede testbericht');
});
test('user HTML remains text', async ({page}) => {
  await page.locator('#question').fill('<img src=x onerror=alert(1)>');
  await page.locator('#runButton').click();
  await expect(page.locator('#result')).toContainText('<img src=x onerror=alert(1)>');
  await expect(page.locator('#result img')).toHaveCount(0);
});

test('storage failure preserves in-memory chat and warns', async ({page}) => {
  await page.evaluate(() => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function(key, value) {
      if (key === 'conversationsV1') throw new DOMException('Full', 'QuotaExceededError');
      return original.call(this, key, value);
    };
  });
  await page.locator('#question').fill('Opslagtest');
  await page.locator('#runButton').click();
  await expect(page.locator('#result')).toContainText('Geen ingebouwd model');
  await expect(page.locator('#storageWarning')).toContainText('Gesprekken niet opgeslagen');
  await expect(page.locator('#storageWarning')).not.toHaveAttribute('hidden', '');
  await page.locator('#newChat').click();
  await page.locator('#recent').getByRole('button',{name:'Opslagtest',exact:true}).click();
  await expect(page.locator('#result')).toContainText('Opslagtest');
});
