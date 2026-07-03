# 🚀 OPHC Playwright Automation Framework

A scalable End-to-End (E2E) automation framework built using **Playwright** with **JavaScript** following the **Page Object Model (POM)** design pattern.

This framework is designed to automate the OPHC Patient application with clean architecture, reusable components, reporting, logging, screenshots, and best practices used in real-world automation projects.

---

# 📌 Tech Stack

- Playwright
- JavaScript (Node.js)
- Page Object Model (POM)
- Allure Report
- HTML Report
- Git & GitHub
- VS Code

---
//all test case run at time npx playwright test --project=chromium
# 📂 Project Structure

ophc-playwright-framework
│
├── .env
├── .gitignore
├── package.json
├── playwright.config.js
│
├── config
│   ├── env.js
│   └── constants.js
│
├── reports
├── screenshots
├── logs
│
└── src
    │
    ├── pages
    │   ├── HomePage.js
    │   ├── LoginPage.js
    │   ├── RegisterPage.js
    │   ├── OtpPage.js
    │   ├── ProfilePage.js
    │   │
    │   ├── AppointmentPage.js        (Future)
    │   ├── DoctorPage.js             (Future)
    │   ├── PaymentPage.js            (Future)
    │   └── DashboardPage.js          (Future)
    │
    ├── tests
    │   │
    │   ├── authentication
    │   │   ├── login.spec.js
    │   │   ├── register.spec.js
    │   │   ├── invalidOtp.spec.js
    │   │   ├── registerValidation.spec.js
    │   │   └── forgotPassword.spec.js
    │   │
    │   ├── profile
    │   │   ├── logout.spec.js
    │   │   ├── updateProfile.spec.js
    │   │   └── changePassword.spec.js
    │   │
    │   ├── appointment
    │   │   ├── bookAppointment.spec.js
    │   │   ├── cancelAppointment.spec.js
    │   │   └── rescheduleAppointment.spec.js
    │   │
    │   ├── doctor
    │   │   ├── searchDoctor.spec.js
    │   │   └── filterDoctor.spec.js
    │   │
    │   └── payment
    │       ├── payment.spec.js
    │       └── refund.spec.js
    │
    ├── testdata
    │   ├── loginData.js
    │   ├── registerData.js
    │   ├── appointmentData.js
    │   └── paymentData.js
    │
    ├── fixtures
    │   └── baseFixture.js
    │
    ├── utils
    │   ├── screenshotHelper.js
    │   ├── logger.js
    │   ├── randomData.js
    │   ├── excelReader.js
    │   └── apiHelper.js
    │
    ├── api
    │   ├── authApi.js
    │   └── patientApi.js
    │
    └── constants
        └── messages.js

---

# ✨ Framework Features

- ✅ Page Object Model (POM)
- ✅ Reusable Page Methods
- ✅ Modular Test Design
- ✅ HTML Report
- ✅ Allure Report
- ✅ Screenshot on Failure
- ✅ Logging
- ✅ Environment Configuration
- ✅ Cross Browser Execution
- ✅ Parallel Execution
- ✅ Data Driven Testing (JSON)
- ✅ API Automation Support
- ✅ Easy Maintenance

---

# ⚙️ Prerequisites

Install the following software before running the framework.

- Node.js (18+)
- Visual Studio Code
- Git
- Playwright

Verify installation

```bash
node -v
npm -v
git --version
```

---

# 📥 Clone Project

```bash
git clone <repository-url>
```

Move into project

```bash
cd ophc-playwright-framework
```

---

# 📦 Install Dependencies

```bash
npm install
```

---

# 🌐 Install Playwright Browsers

```bash
npx playwright install
```

---

# ▶️ Run All Tests

```bash
npx playwright test
```

---

# ▶️ Run Authentication Tests

```bash
npx playwright test src/tests/authentication
```

---

# ▶️ Run Login Test

```bash
npx playwright test src/tests/authentication/login.spec.js
```

---

# ▶️ Run Register Test

```bash
npx playwright test src/tests/authentication/register.spec.js
```

---

# ▶️ Run Validation Tests

```bash
npx playwright test src/tests/authentication/registerValidation.spec.js
```

---

# ▶️ Run Specific Test

```bash
npx playwright test -g "Login with Valid OTP"
```

---

# ▶️ Run Headed Mode

```bash
npx playwright test --headed
```

---

# ▶️ Run Debug Mode

```bash
npx playwright test --debug
```

---

# 🌍 Run Chromium Only

```bash
npx playwright test --project=chromium
```

---

# 📊 View HTML Report

```bash
npx playwright show-report
```

---

# 📈 Generate Allure Report

```bash
allure serve allure-results
```

---

# 📸 Screenshots

Failure screenshots are automatically saved inside

```text
screenshots/
```

---

# 📄 Reports

```text
reports/
```

Contains

- HTML Report
- Allure Report
- Trace Files

---

# 📝 Logs

Execution logs are stored in

```text
logs/
```

---

# 🔧 Environment Configuration

Create a `.env` file.

Example

```env
BASE_URL=https://stg-patient.ophc.in

MOBILE_NUMBER=9999999999

OTP=123456
```

---

# 🧪 Test Data

Test data is stored inside

```text
src/testdata
```

Example

- loginData.js
- registerData.js
- patientData.js

---

# 🏗 Design Pattern

This framework follows the **Page Object Model (POM)**.

```
Test

↓

Page Object

↓

Playwright Actions

↓

Browser
```

Benefits

- Easy Maintenance
- Reusable Code
- Better Readability
- Scalable Framework

---

# 🚀 Future Enhancements

- Playwright Fixtures
- API Testing
- Database Validation
- Docker Integration
- GitHub Actions
- Jenkins CI/CD
- Excel Data Provider
- Parallel Execution
- Retry Mechanism
- Slack Notifications

---

# 👨‍💻 Author

**Shiv Suryavanshi**

Automation Test Engineer

---

# 📄 License

This project is intended for learning and automation practice purposes.






 📋 Automated Test Scenarios

## Authentication

### Login

- ✅ Login with valid mobile number and OTP
- ✅ Login with invalid OTP
- ✅ Verify OTP validation message
- ✅ Verify successful login redirects to Profile page

---

### Registration

- ✅ Register new user
- ✅ Register with Same as Mobile option
- ✅ Register page mandatory field validation
- ✅ Verify Full Name validation
- ✅ Verify Email validation
- ✅ Verify Mobile Number validation
- ✅ Verify WhatsApp Number validation
- ✅ Verify Terms & Conditions validation
- ✅ Verify invalid email format
- ✅ Verify invalid mobile number
- ✅ Verify successful registration redirects to OTP page

---

### Profile

- 🚧 Update Profile
- 🚧 Logout

---

### Appointment

- 🚧 Book Appointment
- 🚧 Cancel Appointment
- 🚧 Reschedule Appointment

---

### Doctor

- 🚧 Search Doctor
- 🚧 Filter Doctor


| TC ID | Test Case                    | Expected Result                                                                                               |
| ----- | ---------------------------- | ------------------------------------------------------------------------------------------------------------- |
| TC01  | Verify Home Page URL         | `https://stg-patient.ophc.in/landing/Homepage` should open successfully                                       |
| TC02  | Verify One Power Logo        | Logo should be visible                                                                                        |
| TC03  | Verify **About** menu        | "About" text should be visible                                                                                |
| TC04  | Verify **Find Doctors** menu | "Find Doctors" text should be visible                                                                         |
| TC05  | Verify **Services** menu     | "Services" text should be visible                                                                             |
| TC06  | Verify **Health Hub** menu   | "Health Hub" text should be visible                                                                           |
| TC07  | Verify **Reports** menu      | "Reports" text should be visible                                                                              |
| TC08  | Verify Hero Heading          | "Your Health, Our Priority" should be visible                                                                 |
| TC09  | Verify Hero Subtitle         | "Consult experienced and verified doctors anytime, anywhere from the comfort of your home." should be visible |






Login Page UI Test Cases  

| TC ID    | Test Case                                                         | Expected Result                                                          |
| -------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------ |
| TC01     | Verify Login page URL                                             | Login page opens successfully                                            |
| TC02     | Verify One Power logo is visible                                  | Logo is displayed                                                        |
| TC03     | Verify Patient Login heading                                      | Heading is displayed                                                     |
| TC04     | Verify Login subtitle                                             | Subtitle is displayed                                                    |
| TC05     | Verify Email/Phone label                                          | Label is displayed                                                       |
| TC06     | Verify Mobile input field                                         | Input field is displayed                                                 |
| TC07     | Verify Login button                                               | Login button is displayed                                                |
| TC08     | Verify Register link                                              | Register link is displayed                                               |
| TC09     | Verify Register text                                              | Register text is displayed                                               |
| TC10     | Verify invalid mobile validation                                  | Validation message is displayed                                          |
| TC11     | Verify Register navigation                                        | Register page opens                                                      |
| TC12     | Verify browser back navigation                                    | Login page opens                                                         |
| **TC13** | **Verify clicking the One Power logo navigates to the Home page** | **User is redirected to `https://stg-patient.ophc.in/landing/Homepage`** |

Register Page UI Test Cases 
| TC No | Verification                                 | Expected Result                                                       |
| ----- | -------------------------------------------- | --------------------------------------------------------------------- |
| TC01  | Verify Register Page URL                     | `https://stg-patient.ophc.in/auth/register`                           |
| TC02  | Verify One Power Logo                        | Logo is displayed                                                     |
| TC03  | Verify "Patient Register" heading            | Text is exactly **Patient Register**                                  |
| TC04  | Verify subtitle                              | **Let's get you all set up so you can access your personal account.** |
| TC05  | Verify Full Name label                       | **Full Name *** is displayed                                          |
| TC06  | Verify Email Address label                   | **Email Address *** is displayed                                      |
| TC07  | Verify Phone Number label                    | **Phone Number *** is displayed                                       |
| TC08  | Verify WhatsApp label                        | **WhatsApp *** is displayed                                           |
| TC09  | Verify "Same as mobile" text                 | Text is displayed                                                     |
| TC10  | Verify Same as Mobile checkbox               | Checkbox is visible                                                   |
| TC11  | Verify Same as Mobile checkbox functionality | Checkbox can be checked and unchecked                                 |
| TC12  | Verify Terms & Privacy text                  | **I agree to all the Terms and Privacy Policies*** is displayed       |
| TC13  | Verify Terms checkbox                        | Checkbox is visible                                                   |
| TC14  | Verify Terms checkbox functionality          | Checkbox can be checked and unchecked                                 |
| TC15  | Verify Sign Up button                        | Button is visible                                                     |
| TC16  | Verify "Already have an account?" text       | Text is displayed                                                     |
| TC17  | Verify Login link                            | Login link is visible                                                 |
| TC18  | Verify Login navigation                      | Click Login → Login page opens                                        |
| TC19  | Verify Browser Back                          | Browser Back → Register page opens again                              |  





Industry Standard 

| UI Testing           | Functional Testing  |
| -------------------- | ------------------- |
| Verify visibility    | Click buttons       |
| Verify labels        | Submit forms        |
| Verify text          | Navigation          |
| Verify colors/icons  | Business logic      |
| Verify alignment     | API interaction     |
| Verify button exists | Database validation |
