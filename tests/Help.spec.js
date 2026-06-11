import { test, expect } from '../utils/BaseTest';

test('help', async ({ pm }) => {
  const helpPage = await pm.getHomePage().navigatesToHelpPage();
  await helpPage.navigatesToAdminUserGuidePage();
  await expect(helpPage.page).toHaveURL(/categories\/\d+-Admin-User-Guide/);
  helpPage.page.goBack();
  await helpPage.navigatesToEmployeeUserguidePage();
  await expect(helpPage.page).toHaveURL(/categories\/\d+-Employee-User-Guide/);
  helpPage.page.goBack();
  await helpPage.navigatesToMobileAppPage();
  await expect(helpPage.page).toHaveURL(/categories\/\d+-Mobile-App/);
  helpPage.page.goBack();
  await helpPage.navigatesToAwsGuidePage();
  await expect(helpPage.page).toHaveURL(/categories\/\d+-AWS-Guide/);
  helpPage.page.goBack();
  await helpPage.navigatesToFaqsPage();
  await expect(helpPage.page).toHaveURL(/categories\/\d+-FAQs/);
});
