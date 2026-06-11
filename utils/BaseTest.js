import { test as base, expect } from '@playwright/test';
import { PageManager } from '../pageObject/PageManager';
import logger, { setBrowserName } from './Logger';

export const test = base.extend({
  pm: async ({ page }, use, testInfo) => {
    const browserName = testInfo.project.name;
    setBrowserName(browserName); // Set browser name before logging
    logger.info(`==== TEST START: ${testInfo.title} in project ${browserName} ====`);
    await page.goto('/');
    page.goto('/');
    //await page.goto('https://opensource-demo.orangehrmlive.com');
    const pm = new PageManager(page);
    //pm.getLoginPage().login(process.env.ADMIN_USERNAME, process.env.ADMIN_PASSWORD)
    await use(pm);
    logger.info(`==== TEST END: ${testInfo.title} in project ${browserName} ====`);
  },
});

export { expect, logger };
