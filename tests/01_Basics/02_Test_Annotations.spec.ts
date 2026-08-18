
import { test, expect } from '@playwright/test'


//skip test

test.skip('skipped test', async ({ page }) => {
    //This test is skipped
});

test.only('Focused test', async ({ page }) => {
    //Run this test only
});

test.fail('Fail this test', async ({ page }) => {
    //Fail this test
});

test.slow('Slow Test', async ({ page }) => {
    // Extended Timeout
});

test('skip particular test case', async ({ page, browserName }) => {
    test.skip(browserName === 'Firefox', 'Not supported in Firefox')
});