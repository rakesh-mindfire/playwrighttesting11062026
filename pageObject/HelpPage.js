import logger from '../utils/Logger.js';

export class HelpPage {
  constructor(page) {
    this.page = page;
    this.adminUserGuideButton = page.locator(
      '//span[normalize-space()="Admin User Guide"]//parent::a'
    );
    this.employeeUserGuideButton = page.locator('//span[normalize-space()="Employee User Guide"]');
    this.mobileAppbutton = page.locator('//span[normalize-space()="Mobile App"]');
    this.awsGuideButton = page.locator('//span[normalize-space()="AWS Guide"]');
    this.faqsButton = page.locator('//span[normalize-space()="FAQs"]');
  }

  /**
   * Navigating to Admin User Guide Page
   */
  async navigatesToAdminUserGuidePage() {
    logger.info('Navigates to Admin User Guide page');
    try {
      await this.adminUserGuideButton.click();
      await this.page.waitForURL(/categories\/\d+-Admin-User-Guide/, { timeout: 10000 });
      logger.info('Successfully navigates to Admin User Guide page.');
    } catch (error) {
      logger.error('Failed to navigates to Admin UserGuide  page.');
      throw error;
    }
  }
  /**
   * Navigating to Employee User Guide Page
   */
  async navigatesToEmployeeUserguidePage() {
    logger.info('Navigates to Employee User Guide page');
    try {
      await this.employeeUserGuideButton.click();
      await this.page.waitForURL(/categories\/\d+-Employee-User-Guide/, { timeout: 10000 });
      logger.info('Successfully navigates to Employee User Guide page.');
    } catch (error) {
      logger.error('Failed to navigates to Employee User Guide page.');
      throw error;
    }
  }
  /**
   * Navigating to Mobile App Page
   */
  async navigatesToMobileAppPage() {
    logger.info('Navigates to Mobile App page');
    try {
      await this.mobileAppbutton.click();
      await this.page.waitForURL(/categories\/\d+-Mobile-App/, { timeout: 10000 });
      logger.info('Successfully navigates to Mobile App page.');
    } catch (error) {
      logger.error('Failed to navigates to Mobile App page.');
      throw error;
    }
  }
  /**
   * Navigating to AWS guide Page
   */
  async navigatesToAwsGuidePage() {
    logger.info('Navigates to AWS guide page');
    try {
      await this.awsGuideButton.click();
      await this.page.waitForURL(/categories\/\d+-AWS-Guide/, { timeout: 10000 });
      logger.info('Successfully navigates to AWS guide page.');
    } catch (error) {
      logger.error('Failed to navigates to AWS guide page.');
      throw error;
    }
  }
  /**
   * Navigating to FAQs Page
   */
  async navigatesToFaqsPage() {
    logger.info('Navigates to FAQs page');
    try {
      await this.faqsButton.click();
      await this.page.waitForURL(/categories\/\d+-FAQs/, { timeout: 10000 });
      logger.info('Successfully navigates to FAQs page.');
    } catch (error) {
      logger.error('Failed to navigates to FAQs page.');
      throw error;
    }
  }
}
