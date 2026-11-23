# Learning Playwright Fundamentals 🎭

A comprehensive, hands-on repository dedicated to learning and mastering end-to-end (E2E) web automation using **[Playwright](https://playwright.dev/)** and **TypeScript**.

---

## 📌 Features & Highlights

- **Modern E2E Testing**: Cross-browser testing with Chromium, Firefox, and WebKit.
- **TypeScript First**: Full type safety, autocompletion, and robust assertions.
- **Advanced Locator Strategies**: Role-based locators (`getByRole`), text, test IDs, CSS selectors, and sequential typing.
- **Complex UI Interactions**: Mouse hover, drag-and-drop, custom mouse actions (Kanban board), and context menus (right-click).
- **Frames & Multi-Frame Automation**: Handling single, multiple, and nested iframes.
- **Dialogs & Alerts**: Native handling for JavaScript alerts, confirmations, and prompts.
- **Session & State Reuse**: Saving and reusing session storage to bypass repetitive logins.
- **Web Tables**: Parsing both static and dynamic table data.
- **Rich Reporting**: Automated Playwright HTML reports and Allure reporting integration.
- **Debugging Tools**: Interactive UI Mode (`--ui`), Playwright Inspector (`--debug`), and tracing.
- **CI/CD Ready**: Configured with GitHub Actions workflow for automated test runs.

---

## 📁 Repository Structure

```text
.
├── .github/
│   └── workflows/
│       └── playwright.yml             # GitHub Actions CI workflow
├── tests/
│   ├── 01_Basics/                     # Navigation, assertions, and test annotations (skip, only, slow)
│   │   ├── 01_basic.spec.ts
│   │   └── 02_Test_Annotations.spec.ts
│   ├── 02_FirstTests/                 # Browser contexts, manual contexts, and page reuse
│   │   ├── Browser_Context_Pages.spec.ts
│   │   ├── FirstRunningTest.spec.ts
│   │   ├── ManualContext.spec.ts
│   │   └── contextReuse.spec.ts
│   ├── 03_Locators_Commands/          # Locators, getByRole, CSS, sequential typing, cookies
│   │   ├── 03_Commands.spec.ts
│   │   ├── 04_Common_Referrer_Command.spec.ts
│   │   ├── 05_Automation_VWO.com.spec.ts
│   │   ├── 06_Redirect.heroku.spec.ts
│   │   ├── 07_GetByRole_VWO.com.spec.ts
│   │   ├── 08_CSS_Locators.spec.ts
│   │   ├── 09_PressSequentially.spec.ts
│   │   ├── 10_Cookies.spec.ts
│   │   └── 11_VWO.com_InvalidMail.spec.ts
│   ├── 04_Session_Storage/            # Capturing and reusing session storage
│   │   ├── 12_Session.spec.ts
│   │   └── 13_Login.spec.ts
│   ├── 05_Allure_Reporting/           # Allure report integration and annotations
│   │   └── Login.spec.ts
│   ├── 06_Multiple_Elements/          # Handling collections of elements
│   │   └── MultipleElements.spec.ts
│   ├── 07_WebTables/                  # Static and dynamic web tables validation
│   │   ├── 16_WebTable_Basic.spec.ts
│   │   └── 17_WebTable_Dynamic.spec.ts
│   ├── 08_Web_SelectFrame_IFrame/     # Select dropdowns, multi-select, and advanced select options
│   │   ├── 18_Web.spec.ts
│   │   ├── 19_Select_Frames_Web.spec.ts
│   │   ├── 20_Advance_SelectFramework2.spec.ts
│   │   ├── 21_Advance_MultiSelect.spec.ts
│   │   └── 22_Advance_Type_select.spec.ts
│   ├── 09_Frame_iFrame/               # Single, multiple, and nested iframes
│   │   ├── 18_Single_IFrame.spec.ts
│   │   ├── 19_Multiple_IFrame.spec.ts
│   │   └── 20_iFrame_within_iFrame.spec.ts
│   ├── 10_Keyboard/                   # Keyboard actions, hover, drag-and-drop, and right-click
│   │   ├── 21_Keyboard_Press.spec.ts
│   │   ├── 23_Spicejet_Hover.spec.ts
│   │   ├── 24_Drag_and_Drop.spec.ts
│   │   ├── 25_Drag_Drop_Advance_Kanban.spec.ts
│   │   └── 26_Right_Click.spec.ts
│   ├── 11_JS_Alerts/                  # JavaScript alert, confirm, and prompt dialog handling
│   │   └── 22_JS_Alerts.spec.ts
│   ├── 12_Handle_SVG/                 # Handling SVG elements and icons
│   │   └── 27_SVG_Project.spec.ts
│   ├── Projects/                      # End-to-end practical automation scenarios
│   │   ├── Project_06_WebTable.spec.ts
│   │   ├── Project_O7_Hover.spec.ts
│   │   └── Project_08_Flipkart_Search.spec.ts
│   └── example.spec.ts                # Default starter test suite
├── playwright.config.ts               # Playwright test runner configuration
├── tsconfig.json                      # TypeScript configuration
├── package.json                       # Project metadata & dependencies
└── README.md                          # Project documentation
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

### Run a specific test suite or module
```bash
# Run keyboard & mouse action tests
npx playwright test tests/10_Keyboard/

# Run alerts tests
npx playwright test tests/11_JS_Alerts/

# Run project scenarios
npx playwright test tests/Projects/
```

### Run a specific test file
```bash
npx playwright test tests/10_Keyboard/26_Right_Click.spec.ts
```

### Run tests on a specific browser (e.g. Chromium)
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
npx playwright test tests/10_Keyboard/26_Right_Click.spec.ts --debug
```

### 3. Pause via Code
Add `await page.pause()` directly inside any test function to pause execution and inspect the live page state.

---

## 📊 Viewing Test Reports

### Playwright HTML Report
After running tests, generate and view the interactive HTML report:
```bash
npx playwright show-report
```

### Allure Report
Generate and open the Allure report:
```bash
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
```

---

## ⚙️ Configuration

- Test execution settings, timeouts, reporters, and browser profiles are configured in [`playwright.config.ts`](playwright.config.ts).
- TypeScript settings are defined in [`tsconfig.json`](tsconfig.json).
- Code formatting rules are specified in [`.prettierrc`](.prettierrc).

---

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
