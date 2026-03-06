<img src="./form/src/assets/logo.png" alt="Logo" width="100" height="100" align="left" style="margin-top: 15px; margin-right: 20px;">

# Bob's MoMo — Hiring Form

A mobile-first, multi-step hiring form built for Bob's MoMo QSR to collect applications for their Social Media Manager role. Submissions are stored directly in Google Sheets via Google Apps Script — no backend server required.

---

## 🚀 Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI component architecture |
| **Vite** | Lightning-fast dev server and build tool |
| **Tailwind CSS v3** | Utility-first styling and responsive design |
| **shadcn/ui** | Accessible, unstyled UI primitives (AlertDialog) |
| **Google Apps Script** | Serverless backend to write data to Google Sheets |
| **Google Sheets** | Database for storing applicant responses |

---

## 📁 Project Structure

```
src/
├── App.jsx                        ← Main entry: state, navigation, submit logic
├── constants/
│   └── index.js                   ← STEPS, RESPONSIBILITIES, APPS_SCRIPT_URL, EMPTY_DATA
├── utils/
│   └── validate.js                ← All validation logic per step
└── components/
    ├── ProgressBar.jsx            ← Step indicator at the top
    ├── SuccessScreen.jsx          ← Shown after submission
    ├── pages/
    │   ├── Page1.jsx              ← Name, Phone, Email
    │   ├── Page2.jsx              ← Status, Experience, Why Join, Past Work
    │   └── Page3.jsx              ← Responsibilities + AlertDialog confirmation
    └── ui/
        ├── Label.jsx              ← Reusable form label
        ├── Input.jsx              ← Reusable text input
        ├── Textarea.jsx           ← Reusable textarea
        └── FieldError.jsx         ← Reusable inline error message
```

---

## 🔗 Google Sheets Integration

This project uses **Google Apps Script** as a free, serverless backend — no Express, no Firebase, no cost.

**How it works:**
1. The user fills out the form and confirms submission via an AlertDialog
2. The React app sends a `POST` request to a deployed Google Apps Script Web App URL
3. The Apps Script receives the JSON payload and appends a new row to the linked Google Sheet
4. The success screen is shown to the user

**Why `mode: no-cors`?**
Google Apps Script URLs don't return CORS headers, so the fetch is sent in `no-cors` mode. This means we can't read the response — but since we only need to *write* data (not read it back), this works perfectly fine.

**Setting it up:**
1. Create a Google Sheet with the required column headers
2. Open **Extensions → Apps Script** and paste the `doPost` function
3. Deploy as a **Web App** (Execute as: Me, Access: Anyone)
4. Copy the deployment URL into your `.env` file:
```
VITE_APPS_SCRIPT_URL=your_deployment_url_here
```

---

## 🛠️ Running Locally

```bash
# 1. Clone the repo
git clone https://github.com/your-username/hiring-form.git
cd hiring-form

# 2. Install dependencies
npm install

# 3. Set up environment variable
cp .env.example .env
# Paste your Google Apps Script URL into .env

# 4. Start the dev server
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 📋 Form Structure

The form is split into 3 steps:

**Step 1 — The Basics 👋**
- Full Name
- Phone Number (fixed +91 prefix, 10-digit validation)
- Email Address

**Step 2 — About You 🎬**
- Current Status (Working / Student toggle)
- Years of Experience
- Why do you want to join us? (300 character limit)
- Past Work Link (optional, validated as URL)

**Step 3 — The Deal 📋**
- 4 responsibility checkboxes (all must be accepted)
- AlertDialog confirmation before final submission

---

## ✅ What You Can Learn By Building This Project

**React Fundamentals**
- Breaking a large UI into small, reusable components
- Lifting state up — managing all form data in `App.jsx` and passing it down as props
- Controlled inputs — every field is driven by React state, not the DOM

**Multi-Step Form Logic**
- Splitting a form across pages while keeping all data in a single state object
- Per-step validation — only validating fields relevant to the current step before advancing
- Navigation guards — preventing the user from proceeding until the current step is valid

**Tailwind CSS**
- Mobile-first responsive design using utility classes
- Custom theme extension (brand colors) instead of hardcoding hex values everywhere
- Using built-in animation utilities like `animate-spin` and `animate-pulse`

**shadcn/ui**
- Installing and using headless UI components
- Overriding default shadcn styles using Tailwind classes
- Using controlled `open` state on dialogs instead of relying on trigger wrappers

**Google Apps Script as a Backend**
- Deploying a `doPost` function as a Web App to receive HTTP POST requests
- Parsing JSON payloads and writing rows to Google Sheets without any backend server
- Understanding `no-cors` mode and why it's necessary for Apps Script URLs

**Environment Variables in Vite**
- Storing sensitive URLs in `.env` using the `VITE_` prefix
- Accessing them via `import.meta.env` instead of `process.env`
- Keeping secrets out of version control using `.gitignore`

**Git & GitHub Best Practices**
- Using `.gitignore` to exclude sensitive files
- Using `git rm --cached` to unstage already-tracked files
- Providing a `.env.example` so collaborators know what variables are needed

---

## 🔐 Security Note

The Google Apps Script deployment URL is stored as an environment variable and is **never committed to the repository**. If you fork this project, create your own `.env` file using `.env.example` as a reference and deploy your own Apps Script.

---

## 📄 License

This project was built for internal use by Bob's MoMo. Not licensed for redistribution.