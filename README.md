# Coffee Challenge Quiz

A sleek, responsive, and dynamic web application that tests your coffee knowledge! Built with React, Vite, and an Art Deco inspired UI, this quiz app offers a seamless desktop and mobile experience. The quiz is powered by a Google Apps Script backend that allows for easy question management via Google Sheets.

## Features
- **Dynamic Questions**: Pulls randomized questions securely from a Google Apps Script backend.
- **Score Tracking**: Grades user choices on the server side and returns a detailed result summary.
- **Review System**: Displays missed questions (without revealing the correct answers) so users know what to study next.
- **Local SVGs & Boss Avatars**: Uses a pool of local SVGs hosted out of the `public/` directory for unique visual flair on every question.
- **Mobile-Responsive UI**: Clean, accessible CSS with carefully crafted layouts ensuring buttons and text are optimized for both desktop and mobile devices.

## Tech Stack
- **Frontend Framework**: [React 18](https://react.dev/)
- **Routing**: `react-router-dom` (using `HashRouter` for GitHub Pages compatibility)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: TypeScript
- **Styling**: Vanilla CSS with structural and component-level organization
- **Backend / Database**: Google Apps Script & Google Sheets

## Prerequisites & Local Setup

### 1. Clone & Install
```bash
git clone https://github.com/<your-username>/coffee-quiz.git
cd coffee-quiz
npm install
```

### 2. Environment Variables
Create a file named `.env` in the root directory and add your Google Apps Script URL as well as your game configuration. You can copy the structure from `.env.example`:

```env
VITE_GOOGLE_APP_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
VITE_PASS_THRESHOLD=6
VITE_QUESTION_COUNT=10
```

### 3. Development Server
To launch the app locally with Vite's Hot Module Replacement (HMR):
```bash
npm run dev
```
Open `http://localhost:5173/coffee-quiz/` in your browser.

### 4. Production Build
To create a production-ready build:
```bash
npm run build
```
The compiled files will be output to the `dist/` folder.

## Deployment to GitHub Pages

This project is configured right out of the box for continuous deployment to GitHub Pages via GitHub Actions!

Whenever you push to the `main` branch, the `.github/workflows/deploy.yml` workflow will:
1. Check out your code
2. Run `npm install` and `npm run build`
3. Automatically deploy the `dist/` bundle to your GitHub Pages site

### Important Setup:
For the Action to build successfully, you **must** add your environment variables as Repository Secrets:
1. Go to your GitHub Repository **Settings** > **Secrets and variables** > **Actions**
2. Add the following secrets:
   - `VITE_GOOGLE_APP_SCRIPT_URL`
   - `VITE_PASS_THRESHOLD`
   - `VITE_QUESTION_COUNT`
3. Under **Settings** > **Pages**, ensure the **Source** is set to **GitHub Actions**.

---
*Happy Brewing and Good Luck on the Quiz! ☕️*
