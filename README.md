# Playwright TypeScript Test Automation Framework

A comprehensive test automation framework built with Playwright and TypeScript, supporting UI testing, API testing, and visual testing.

## 🚀 Features

- **Multiple Test Types**
  - UI Testing with Page Object Model
  - API Testing
  - Visual Testing
  - Performance Testing capabilities

- **Framework Capabilities**
  - Multi-environment support (dev, uat, prod)
  - Cross-browser testing (Chrome, Firefox, WebKit)
  - Parallel test execution
  - Custom fixtures and hooks
  - Allure reporting
  - Visual regression testing
  - API request intercepting
  - Winston logging integration
  - Data encryption support
  - Environment-specific configurations

## 🗂 Project Structure

```
├── allure-report/          # Allure test reports
├── allure-results/         # Raw test results for Allure
├── data/                   # Test data files
│   ├── api-data/          # API test data
│   └── ui-data/           # UI test data
├── env-files/             # Environment configuration files
├── fixtures/              # Custom Playwright fixtures
│   ├── common-fixture.ts
│   ├── hooks-fixture.ts
│   └── page-fixture.ts
├── logs/                  # Test execution logs
├── pages/                 # Page Object Model classes
├── playwright/           # Playwright configuration
├── tests/
│   ├── api-tests/        # API test specs
│   └── ui-tests/         # UI test specs
└── utils/                # Utility functions
```

## 🛠 Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables in `env-files/.env.[environment]`

## 🏃‍♂️ Running Tests

### UI Tests

```bash
# Run tests in development environment
npm run test_dev

# Run tests in headless Chrome
npm run test_dev_cr_hd

# Run last failed tests in Chrome
npm run test_dev_cr_hd_lf

# Run tests in Firefox
npm run test_dev_ff_hd

# Run tests with UI mode
npm run test_dev_ui

# Run tests in UAT
npm run test_uat

# Run tests in production
npm run test_prod
```

### API Tests

```bash
# Run API tests in development
npm run test_api_dev

# Run API tests in UAT
npm run test_api_uat

# Run API tests in production
npm run test_api_prod
```

### Generate Test Report

```bash
npm run generate-allure
```

## 📊 Test Reports

- **Allure Reports**: Detailed test execution reports with screenshots, logs, and test steps
- **Playwright HTML Report**: Built-in reporter showing test results and traces
- **Console Logs**: Winston logger integration for detailed logging

## 🔧 Configuration

### playwright.config.ts
- Timeout settings
- Reporter configuration
- Browser configurations
- Test retry logic
- Screenshot and video capture settings
- Project-specific settings for different test types

### Environment Variables
Create environment-specific `.env` files in `env-files/` directory:
- `.env.dev` - Development environment
- `.env.uat` - UAT environment
- `.env.prod` - Production environment

## 🧪 Test Examples

### UI Test
```typescript
test("Login with valid credentials", {
    tag: ['@smoke'],
    annotation: {
        type: 'ISSUE-123',
        description: 'Login with valid credentials'
    }
}, async ({ page, gotoUrl }) => {
    console.log(await page.title());
});
```

### API Test
```typescript
test('Get Booking Information', async ({ request }) => {
    const bookingInfo = await request.get(`${apiPath['restful-booker'].booking}/${bookingId}`);
    expect(bookingInfo.status()).toBe(200);
    expect(bookingInfo.statusText()).toBe('OK');
});
```

### Visual Test
```typescript
test('Visual regression test', {
    tag: ['@regression', '@visual']
}, async ({ leftNavigationPage }) => {
    await expect(leftNavigationPage.logo).toHaveScreenshot('logo.png');
});
```

## 🔒 Best Practices

1. **Page Object Model**: Maintain separate page classes for UI elements and actions
2. **Data-Driven Testing**: Use external data files in JSON format
3. **Custom Fixtures**: Utilize Playwright's fixture mechanism for reusable setup/teardown
4. **Tagging**: Use tags to categorize and run specific test suites
5. **Error Handling**: Implement proper error handling and logging
6. **Visual Testing**: Maintain baseline screenshots in version control
7. **Security**: Use environment variables for sensitive data

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a new Pull Request

## 📝 License

ISC

## 👤 Author

Arvind Balakrishna
