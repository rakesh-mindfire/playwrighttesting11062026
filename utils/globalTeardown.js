import { exec } from 'child_process';

export default async function globalTeardown() {
  exec('allure serve allure-results');
}
