# Playwright POM Automation Project

## About the Project

This repository contains my hands-on practice of **Playwright Automation Testing using TypeScript and the Page Object Model (POM) design pattern**.

The project focuses on creating reusable page classes, organizing test scripts, and automating signup and login functionalities on a demo web application.

## Technologies Used

- Playwright
- TypeScript
- JavaScript
- Node.js
- Visual Studio Code

## Application Under Test

Website: https://www.demoblaze.com/

## What is Page Object Model (POM)?

Page Object Model is a design pattern used in test automation to maintain reusable and organized test code.

In POM:
- Each web page has a separate page class.
- Page elements and actions are maintained in page classes.
- Test scripts call methods from these classes.
- Code duplication is reduced and maintenance becomes easier.

## Project Structure

```text
POM_PRACTICE/
│
├── tests/
│   ├── pages/
│   │   ├── addtocart.ts
│   │   ├── cart.ts
│   │   ├── homepage.ts
│   │   ├── loginpage.ts
│   │   ├── product.ts
│   │   └── signuppage.ts
│   │
│   └── test.spec.ts
│
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.ts
```

## Concepts Practiced

- Page Object Model implementation
- Creating reusable page classes
- Signup page automation
- Login page automation
- Test hooks using beforeEach
- Test organization using test.describe
- Serial test execution
- Locators and assertions
- Reusable methods for web interactions

## How to Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/deepthi4448/Playwright-POM.git
```

### 2. Navigate to the project folder

```bash
cd Playwright-POM
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install Playwright browsers (if required)

```bash
npx playwright install
```

### 5. Execute tests

```bash
npx playwright test
```

### 6. View the HTML report

```bash
npx playwright show-report
```

## Learning Outcomes

Through this project, I am gaining practical experience in:

- Structuring automation frameworks using POM.
- Writing maintainable test scripts.
- Reusing page methods across test cases.
- Automating web application workflows.
- Understanding Playwright test execution.

## Author

**Deepthi Dandetikar**

GitHub: https://github.com/deepthi4448

---

*This project is part of my continuous learning and practice in Software Testing and QA Automation.*
