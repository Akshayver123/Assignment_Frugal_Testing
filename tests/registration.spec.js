import { test, expect } from '@playwright/test';

test.describe('Intelligent Registration System', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Automation Flow A - Negative Scenario', async ({ page }) => {
    console.log('=== NEGATIVE SCENARIO TEST ===');
    
    // 1. Launch the web page and get URL + Title
    const url = page.url();
    const title = await page.title();
    console.log(`Page URL: ${url}`);
    console.log(`Page Title: ${title}`);
    
    // 2. Fill the form with incomplete data
    await page.fill('#firstName', 'John');
    // Skip Last Name (required field)
    await page.fill('#email', 'john.doe@example.com');
    await page.fill('#phone', '+1234567890');
    
    // Check gender
    await page.check('input[name="gender"][value="male"]');
    
    // Fill other required fields
    await page.fill('#password', 'StrongPass123!');
    await page.fill('#confirmPassword', 'StrongPass123!');
    await page.check('#terms');
    
    // 3. Click Submit
    await page.click('#submitBtn');
    
    // 4. Validate error states
    // Check for error message for missing Last Name
    const lastNameError = page.locator('#lastName').locator('~ .error-message');
    await expect(lastNameError).toContainText('Last name is required');
    
    // Check that the field is highlighted in red
    await expect(page.locator('#lastName')).toHaveClass(/error/);
    
    // Check that submit button is still disabled
    await expect(page.locator('#submitBtn')).toBeDisabled();
    
    // 5. Capture screenshot
    await page.screenshot({ path: 'error-state.png', fullPage: true });
    console.log('Screenshot captured: error-state.png');
    
    // Additional validations
    // Verify that valid fields are marked as valid
    await expect(page.locator('#firstName')).toHaveClass(/valid/);
    await expect(page.locator('#email')).toHaveClass(/valid/);
    await expect(page.locator('#phone')).toHaveClass(/valid/);
    
    console.log('✅ Negative scenario test completed successfully');
  });

  test('Automation Flow B - Positive Scenario', async ({ page }) => {
    console.log('=== POSITIVE SCENARIO TEST ===');
    
    // 1. Fill the form with all valid fields
    await page.fill('#firstName', 'Jane');
    await page.fill('#lastName', 'Smith');
    await page.fill('#email', 'jane.smith@example.com');
    await page.fill('#phone', '+1987654321');
    await page.fill('#age', '25');
    
    // Check gender
    await page.check('input[name="gender"][value="female"]');
    
    // Fill address fields
    await page.fill('#address', '123 Main Street, Apt 4B');
    await page.selectOption('#country', 'us');
    await page.waitForSelector('#state:not([disabled])');
    await page.selectOption('#state', 'ca');
    await page.waitForSelector('#city:not([disabled])');
    await page.selectOption('#city', 'los-angeles');
    
    // Fill password fields (matching)
    await page.fill('#password', 'SecurePass123!@');
    await page.fill('#confirmPassword', 'SecurePass123!@');
    
    // Check terms
    await page.check('#terms');
    
    // 2. Verify password strength
    const strengthText = page.locator('.strength-text');
    await expect(strengthText).toContainText('Strong');
    
    // 3. Ensure submit button is enabled
    await expect(page.locator('#submitBtn')).toBeEnabled();
    
    // 4. Submit the form
    await page.click('#submitBtn');
    
    // 5. Validate success message
    const formMessage = page.locator('#form-message');
    await expect(formMessage).toContainText('Registration Successful!');
    await expect(formMessage).toHaveClass(/success/);
    
    // 6. Verify form reset
    await expect(page.locator('#firstName')).toHaveValue('');
    await expect(page.locator('#lastName')).toHaveValue('');
    await expect(page.locator('#email')).toHaveValue('');
    await expect(page.locator('#phone')).toHaveValue('');
    await expect(page.locator('#terms')).not.toBeChecked();
    
    // 7. Capture screenshot
    await page.screenshot({ path: 'success-state.png', fullPage: true });
    console.log('Screenshot captured: success-state.png');
    
    console.log('✅ Positive scenario test completed successfully');
  });

  test('Automation Flow C - Form Logic Validation', async ({ page }) => {
    console.log('=== FORM LOGIC VALIDATION TEST ===');
    
    // 1. Test Country → State → City dropdown logic
    await page.selectOption('#country', 'us');
    
    // Verify states are populated and dropdown is enabled
    await expect(page.locator('#state')).toBeEnabled();
    const stateOptions = await page.locator('#state option').count();
    expect(stateOptions).toBeGreaterThan(1); // Should have more than just "Select State"
    
    // Select a state
    await page.selectOption('#state', 'ca');
    
    // Verify cities are populated and dropdown is enabled
    await expect(page.locator('#city')).toBeEnabled();
    const cityOptions = await page.locator('#city option').count();
    expect(cityOptions).toBeGreaterThan(1); // Should have more than just "Select City"
    
    // Test changing country resets state and city
    await page.selectOption('#country', 'ca');
    await expect(page.locator('#state')).toHaveValue('');
    await expect(page.locator('#city')).toHaveValue('');
    await expect(page.locator('#city')).toBeDisabled();
    
    // 2. Test Password Strength Validation
    await page.fill('#password', 'weak');
    const strengthText = page.locator('.strength-text');
    await expect(strengthText).toContainText('Weak');
    await expect(page.locator('.strength-bar')).toHaveClass(/weak/);
    
    await page.fill('#password', 'MediumPass123');
    await expect(strengthText).toContainText('Medium');
    await expect(page.locator('.strength-bar')).toHaveClass(/medium/);
    
    await page.fill('#password', 'StrongPass123!@#');
    await expect(strengthText).toContainText('Strong');
    await expect(page.locator('.strength-bar')).toHaveClass(/strong/);
    
    // 3. Test Wrong Confirm Password
    await page.fill('#confirmPassword', 'DifferentPass123');
    const confirmPasswordError = page.locator('#confirmPassword').locator('~ .error-message');
    await expect(confirmPasswordError).toContainText('Passwords do not match');
    await expect(page.locator('#confirmPassword')).toHaveClass(/error/);
    
    // Fix confirm password
    await page.fill('#confirmPassword', 'StrongPass123!@#');
    await expect(confirmPasswordError).toBeEmpty();
    await expect(page.locator('#confirmPassword')).toHaveClass(/valid/);
    
    // 4. Test Submit Button State
    // Initially disabled
    await expect(page.locator('#submitBtn')).toBeDisabled();
    
    // Fill required fields one by one and check button state
    await page.fill('#firstName', 'Test');
    await page.fill('#lastName', 'User');
    await page.fill('#email', 'test.user@example.com');
    await page.fill('#phone', '+1122334455');
    await page.check('input[name="gender"][value="other"]');
    await page.check('#terms');
    
    // Button should be enabled now
    await expect(page.locator('#submitBtn')).toBeEnabled();
    
    // Clear one required field and verify button is disabled
    await page.fill('#lastName', '');
    await expect(page.locator('#submitBtn')).toBeDisabled();
    
    // 5. Test Disposable Email Validation
    await page.fill('#lastName', 'User');
    await page.fill('#email', 'test@tempmail.com');
    await page.blur('#email');
    const emailError = page.locator('#email').locator('~ .error-message');
    await expect(emailError).toContainText('Disposable email addresses are not allowed');
    await expect(page.locator('#email')).toHaveClass(/error/);
    
    // Use valid email
    await page.fill('#email', 'test.user@legitimate.com');
    await expect(emailError).toBeEmpty();
    await expect(page.locator('#email')).toHaveClass(/valid/);
    
    // 6. Test Phone Number Validation
    await page.fill('#phone', '123'); // Too short
    await page.blur('#phone');
    const phoneError = page.locator('#phone').locator('~ .error-message');
    await expect(phoneError).toContainText('Phone number must be at least 10 digits');
    
    await page.fill('#phone', '+1234567890'); // Valid
    await expect(phoneError).toBeEmpty();
    await expect(page.locator('#phone')).toHaveClass(/valid/);
    
    console.log('✅ Form logic validation test completed successfully');
  });

  test('Additional Edge Cases', async ({ page }) => {
    console.log('=== EDGE CASES TEST ===');
    
    // Test multiple gender selection (should only allow one)
    await page.check('input[name="gender"][value="male"]');
    await page.check('input[name="gender"][value="female"]');
    
    // Verify only one is checked
    const checkedGenders = await page.locator('input[name="gender"]:checked').count();
    expect(checkedGenders).toBe(1);
    
    // Test form reset functionality
    await page.fill('#firstName', 'Reset');
    await page.fill('#lastName', 'Test');
    await page.fill('#email', 'reset@test.com');
    await page.fill('#phone', '+1111111111');
    await page.check('input[name="gender"][value="male"]');
    await page.fill('#password', 'ResetPass123!');
    await page.fill('#confirmPassword', 'ResetPass123!');
    await page.check('#terms');
    
    // Click reset button
    await page.click('#resetBtn');
    
    // Verify all fields are cleared
    await expect(page.locator('#firstName')).toHaveValue('');
    await expect(page.locator('#lastName')).toHaveValue('');
    await expect(page.locator('#email')).toHaveValue('');
    await expect(page.locator('#phone')).toHaveValue('');
    await expect(page.locator('input[name="gender"]:checked')).toHaveCount(0);
    await expect(page.locator('#password')).toHaveValue('');
    await expect(page.locator('#confirmPassword')).toHaveValue('');
    await expect(page.locator('#terms')).not.toBeChecked();
    
    // Verify submit button is disabled
    await expect(page.locator('#submitBtn')).toBeDisabled();
    
    console.log('✅ Edge cases test completed successfully');
  });

  test('Responsive Design Test', async ({ page }) => {
    console.log('=== RESPONSIVE DESIGN TEST ===');
    
    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(1000); // Allow for responsive adjustments
    
    // Verify form is still functional on mobile
    await page.fill('#firstName', 'Mobile');
    await page.fill('#lastName', 'User');
    await page.fill('#email', 'mobile@user.com');
    await page.fill('#phone', '+9999999999');
    await page.check('input[name="gender"][value="female"]');
    await page.fill('#password', 'MobilePass123!');
    await page.fill('#confirmPassword', 'MobilePass123!');
    await page.check('#terms');
    
    // Submit should work on mobile
    await expect(page.locator('#submitBtn')).toBeEnabled();
    await page.click('#submitBtn');
    
    // Verify success message
    await expect(page.locator('#form-message')).toContainText('Registration Successful!');
    
    // Capture mobile screenshot
    await page.screenshot({ path: 'mobile-success.png', fullPage: true });
    console.log('Mobile screenshot captured: mobile-success.png');
    
    console.log('✅ Responsive design test completed successfully');
  });
});
