# Achieva — Coding Learning & Progress Tracking Platform

> **Note:** This project was made in our **first year** of college as an early full-stack/web development project to explore Node.js, Express, EJS templating, and responsive UI design.

**Achieva** is a student-built web application designed to help learners track their coding journey, practice DSA problems, explore guided project ideas, monitor course progress, and prepare resumes for placements.

---

## Features

- **Landing Page (`/`)**: Hero section with animated floating code snippets, platform overview, and creator profiles.
- **Authentication UI (`/login`)**: Client-side login, sign-up (with password match validation), and password-reset card transitions.
- **Coding Dashboard (`/dashboard`)**:
  - Summary stats (problems solved, streak, skill level, milestone tracking).
  - Interactive **Chart.js** line chart (problem-solving trends) and skill radar chart.
  - Built-in **Practice Compiler Modal** with multi-language starter templates (C++, Java, Python, JavaScript), copy/reset controls, and simulated test case execution.
- **Industry Project Hub (`/project`)**: Curated project categories (Web Development, Mobile Development, C++ Developer, Backend Development, AI/ML, Data Management) with detailed implementation steps and required skill tags.
- **Course & Skill Progress (`/progress`)**: Track completion across 16 programming and CS courses with a live search filter.
- **CV & Resume Guide (`/resources`)**: ATS/ATI score explanation, scoring formula, improvement tips, and downloadable PDF resume templates (`ep.pdf`, `cc.pdf`, `rg.pdf`).
- **Developer Profile (`/profile`)**: User profile overview, coding goals, upcoming global coding contests, tech trends, and career opportunities.

---

## Tech Stack

- **Backend:** Node.js, Express 5, EJS
- **Frontend:** HTML5, CSS3, Vanilla JavaScript, Bootstrap 5, Chart.js, ApexCharts, Font Awesome 6
- **Utilities:** `dotenv`, `open`, `nodemon`
- **Package Manager:** `pnpm`

---

## Project Structure

```text
Achieva/
├── App.js                  # Express server & route definitions
├── package.json            # Dependencies and npm/pnpm scripts
├── utils/
│   └── network.js          # Helper to resolve local network IPv4 address
├── public/
│   ├── css/                # Page-specific stylesheets
│   ├── images/             # Team member images
│   └── pdf/                # Downloadable resume template PDFs
└── views/
    ├── index.ejs           # Landing page
    ├── partials/
    │   └── head.ejs        # Shared HTML head, fonts, and CDN scripts
    └── pages/
        ├── dashboard.ejs   # Main dashboard & practice compiler modal
        ├── login.ejs       # Login / signup / reset UI
        ├── profile.ejs     # Profile, contests & opportunities
        ├── progress.ejs    # Course progress tracker
        ├── project.ejs     # Industry Project Hub
        └── resume.ejs      # CV & Resume guide + templates
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/en/download) (v18+ recommended)
- [pnpm](https://pnpm.io/) package manager:
  ```bash
  npm install -g pnpm
  ```

### Installation & Running

1. **Clone the repository**
   ```bash
   git clone https://github.com/MadhavK3/Achieva.git
   cd Achieva
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start the server**
   - Development mode (with `nodemon`):
     ```bash
     pnpm start
     ```
   - Standard mode (without `nodemon`):
     ```bash
     pnpm run serve
     ```

4. Open the URL printed in your terminal (for example `http://localhost:3000` or your local network IP). The server automatically opens your default browser unless `OPEN_BROWSER=false` is set.

### Environment Variables (Optional)

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `3000` | Port the Express server listens on |
| `HOST` | Auto-detected LAN IPv4 / `localhost` | Host/IP address to bind the server |
| `OPEN_BROWSER` | `true` | Set to `false` to disable opening the browser automatically on startup |

---

## Routes

| Route | Description |
| --- | --- |
| `/` | Landing page |
| `/login` | Login, sign-up, and forgot-password UI |
| `/dashboard` | Main coding analytics dashboard and practice modal |
| `/project` | Project ideas hub by domain |
| `/progress` | Course completion tracker |
| `/resources` | Resume/ATI guide and downloadable PDF templates |
| `/profile` | User profile, contests, and opportunities |

---

## Creators

Built in our **first year** by:

- **Madhav Khobare** — Lead Developer ([GitHub](https://github.com/MadhavK3))
- **Om Bharambe** — Backend Developer ([GitHub](https://github.com/om29-dev))
- **Atharva Lokhande** — UI/UX Designer ([GitHub](https://github.com/Atharva7475))

---

## License

This project is licensed under the **ISC** License.
