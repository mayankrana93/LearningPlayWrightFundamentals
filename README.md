# Learning Playwright Fundamentals 🎭

A hands-on repository dedicated to learning and mastering end-to-end (E2E) testing with **[Playwright](https://playwright.dev/)** and **TypeScript**.

---

## 📌 Features & Highlights

- **Modern E2E Testing**: Cross-browser testing with Chromium, Firefox, and WebKit.
- **TypeScript First**: Type-safe test scripts and assertions.
- **Test Annotations**: Demonstrations of `test.skip`, `test.only`, `test.fail`, `test.slow`, and conditional skips.
- **Rich Debugging**: Support for Playwright Inspector (`--debug`), UI Mode (`--ui`), and step-by-step test execution.
- **HTML Reporting**: Automated, interactive test execution reports.
- **CI/CD Ready**: Configured with GitHub Actions workflow for automated test runs.

---

## 📁 Repository Structure

```text
.
├── .github/
│   └── workflows/
│       └── playwright.yml         # GitHub Actions CI workflow
├── tests/
│   ├── 01_Basics/
│   │   ├── 01_basic.spec.ts       # Basic navigation & assertions
│   │   └── 02_Test_Annotations.spec.ts  # Test annotations (skip, only, fail, slow)
│   └── example.spec.ts            # Default starter test suite
├── playwright.config.ts           # Playwright configuration
├── package.json                   # Project metadata & dependencies
└── README.md                      # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18 or higher) installed.

### 1. Clone the Repository
```bash
git clone https://github.com/mayankrana93/LearningPlayWrightFundamentals.git
cd LearningPlayWrightFundamentals
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Install Playwright Browsers
```bash
npx playwright install --with-deps
```

---

## 🧪 Running Tests

### Run all tests (Headless mode)
```bash
npx playwright test
```

### Run tests in Headed mode (Browser visible)
```bash
npx playwright test --headed
```

### Run a specific test file
```bash
npx playwright test tests/01_Basics/01_basic.spec.ts
```

### Run tests inside a specific folder
```bash
npx playwright test tests/01_Basics/
```

### Run tests on a specific browser project (e.g. Chromium)
```bash
npx playwright test --project=chromium
```

---

## 🛠️ Debugging & Interactive Modes

### 1. Interactive UI Mode (Recommended)
Time-travel debugging, watch mode, locator picker, and network inspector:
```bash
npx playwright test --ui
```

### 2. Playwright Inspector / Step-by-Step Debugging
Step through test actions line-by-line:
```bash
npx playwright test tests/01_Basics/01_basic.spec.ts --debug
```

### 3. Pause via Code
Add `await page.pause()` directly in your test function to pause execution and inspect state.

---

## 📊 Viewing Test Reports

After running tests, generate and view the interactive HTML report:
```bash
npx playwright show-report
```

---

## ⚙️ Configuration

Test execution settings, timeouts, reporters, and browser profiles are configured in [`playwright.config.ts`](playwright.config.ts).

---

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
