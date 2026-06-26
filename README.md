# CyberCell Pakistan

**Pakistan's Digital Defense Force** — A student-led cybersecurity awareness and victim support platform built to help Pakistani citizens report, recover from, and protect themselves against cybercrime.

> **Live at:** [https://cybercellpakistan.netlify.app](https://cybercellpakistan.netlify.app)

---

## What is this?

CyberCellPakistan is a free, open-source web application that provides:

- **Cybercrime victim support** — step-by-step guides for reporting and recovering
- **Interactive security tools** — password checker, phishing detector, device audit, network scanner
- **Emergency contacts** — FIA, NCCIA, police, banks, rescue services, mental health helplines
- **Educational content** — 13+ awareness topics on digital safety
- **Emotional support** — crisis contacts, coping resources, self-care checklists
- **24/7 WhatsApp support** — direct link to our team

Built with React, TypeScript, Tailwind CSS, and deployed on Netlify. Fully client-side, no backend needed.

---

## Quick Start

### Prerequisites

Make sure you have these installed:

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)

Check your versions:

```bash
node --version
npm --version
```

### 1. Clone the Repository

```bash
git clone https://github.com/haideralio73/CyberCellPakistan.git
cd CyberCellPakistan
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

The app will be running at `http://localhost:5173` (or the next available port). Open that URL in your browser.

### 4. Build for Production

```bash
npm run build
```

Production files will be generated in the `/dist` folder.

### 5. Preview Production Build

```bash
npm run preview
```

---

## Available Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Create a production build in `/dist` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint to check code quality |
| `npm run test` | Run all tests |
| `npm run test:watch` | Run tests in watch mode (re-runs on file changes) |
| `npm run test:coverage` | Run tests with code coverage report |
| `npm run test:ci` | Run tests in CI mode (no watch) |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Language | TypeScript |
| Build Tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Routing | React Router DOM 7 |
| Animations | Framer Motion |
| Icons | Lucide React |
| Password Analysis | zxcvbn |
| PWA | vite-plugin-pwa |
| Testing | Jest + React Testing Library |
| Linting | ESLint 9 |
| Deployment | Netlify |

---

## Project Structure

```
CyberCellPakistan/
├── public/                  # Static assets (favicon, manifest, sitemap)
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Layout.tsx
│   │   ├── MatrixBackground.tsx
│   │   ├── WhatsAppFloat.tsx
│   │   ├── SplashScreen.tsx
│   │   └── ...
│   ├── pages/               # Route pages
│   │   ├── HomePage.tsx
│   │   ├── ToolsPage.tsx
│   │   ├── EmergencyPage.tsx
│   │   ├── GuidesPage.tsx
│   │   ├── AwarenessPage.tsx
│   │   ├── EmotionalSupportPage.tsx
│   │   ├── ContactPage.tsx
│   │   ├── AboutPage.tsx
│   │   └── TermsPage.tsx
│   ├── contexts/            # React contexts (responsive detection)
│   ├── hooks/               # Custom hooks
│   ├── utils/               # Utility functions
│   ├── __tests__/           # Test files
│   ├── App.tsx              # Root component with routing
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── jest.config.cjs
```

---

## Features

### Interactive Security Tools

- **Password Strength Checker** — Analyze password strength with real-time feedback and crack time estimates
- **Phishing Email Detector** — Paste an email to get a risk score (LOW / MEDIUM / HIGH / CRITICAL)
- **Device Security Checklist** — 20+ items across 6 categories to audit your device security
- **Network Security Scanner** — Assess your WiFi/router security configuration

### Cybercrime Response Guides

16 detailed guides covering:

Online blackmailing, financial fraud, sextortion, cyberbullying, account hacking, impersonation, shopping scams, mobile scams, data breaches, gaming scams, crypto scams, deepfakes, BEC attacks, phishing, social engineering, and privacy violations.

Each guide includes: What to Do, What NOT to Do, Evidence to Collect, and Where to Report.

### Emergency Directory

- FIA Cybercrime Wing & NCCIA (phone, email, online portals)
- FIA Regional Offices (8 cities)
- Police & Rescue services
- Women & Children Protection helplines
- Bank Scam Hotlines (7 major banks + SBP)
- Provincial Police Helplines

### Awareness Center

13 educational topics: phishing, password security, job/romance scams, social media safety, mobile security, online banking, digital privacy, family safety, media literacy, workplace security, IoT security, ransomware, and cloud security.

### Emotional Support

Crisis contacts, immediate action steps, professional resource directory, self-care checklists, and anonymous reporting guidance.

### PWA Support

Install the app on your phone or desktop for offline access and a native app experience.

---

## Deployment

This project is configured for [Netlify](https://www.netlify.com/).

### Deploy your own copy:

1. Fork this repository
2. Connect your GitHub repo to [Netlify](https://app.netlify.com/)
3. Set build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Deploy — Netlify handles the rest

The `_redirects` file in `/public` ensures SPA routing works correctly on Netlify.

---

## Contributing

Contributions are welcome! Here's how:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes
4. Run tests: `npm run test`
5. Run lint: `npm run lint`
6. Commit your changes: `git commit -m "Add your feature"`
7. Push to the branch: `git push origin feature/your-feature`
8. Open a Pull Request

---

## Disclaimer

This tool is developed for educational purposes. The creators are not responsible for any misuse. Use it responsibly and ethically.

---

## Credits

Created with the collaboration of:

- **Haider Ali** — [haideralio73](https://github.com/haideralio73)
- **Nauman Shah** — [naumanshah1710-crypto](https://github.com/naumanshah1710-crypto)

---

## Support

- **WhatsApp:** [+92 321 9848276](https://wa.me/92321984276)
- **Instagram:** [@cybercell_pakistan](https://instagram.com/cybercell_pakistan)
- **Live Site:** [https://cybercellpakistan.netlify.app](https://cybercellpakistan.netlify.app)

---

## License

This project is open source. Use it freely for educational and awareness purposes.

---

**Made with care for a safer digital Pakistan.**
