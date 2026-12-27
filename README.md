# SUJITH S. — Interactive 3D Developer Portfolio

A cinematic, interactive 3D developer portfolio built for **Sujith S.** (Full Stack Developer — PHP & MERN Stack) using React, Vite, Tailwind CSS, Three.js / React Three Fiber, Drei, GSAP ScrollTrigger, and Lucide React.

## Tech Stack

- **React 18 + Vite** — Fast development server and optimized production bundling
- **Tailwind CSS** — Responsive layouts and utility styling with CSS variable theming
- **Three.js + React Three Fiber + @react-three/drei** — Real-time floating chamfered 3D cubes, glowing orange/pink sphere with Fresnel + additive bloom-like lighting, ambient dust motes, mouse parallax, and smooth theme transitions
- **GSAP + ScrollTrigger** — Hero reveals, scroll progress bar, clip-path project image reveals, staggered cards, and animated vertical timeline
- **Lucide React** — Minimal crisp icons

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the local development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

## Optional Configuration

### Contact Form Backend
The contact form validates all fields client-side and supports direct POST submission to any backend endpoint (such as Formspree, a custom Node/Express API, or a PHP mailer).

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Set `VITE_CONTACT_ENDPOINT`:
   ```env
   VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
   ```
If `VITE_CONTACT_ENDPOINT` is not set, the form honestly notifies visitors that direct submission is not yet configured and provides a pre-filled `mailto:` fallback to `sujith.7121@gmail.com` instead of displaying a fake success state.

### Resume PDF
A formatted two-page resume matching your supplied PDF is included at `public/Sujith_S_Resume.pdf` so the Download Resume buttons work immediately. You may replace that file with your original exported PDF anytime using the exact same filename.

### Project Links
All project URLs (`liveUrl` and `githubUrl`) in `src/data/projects.js` are set to `null` until real links are ready. When you add a `githubUrl` or `liveUrl`, the corresponding button appears automatically on the project card and inside the case study modal.

## Project Structure

```text
src/
├── assets/images/        # Project showcase previews
├── components/
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Education.jsx
│   ├── Experience.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── Navbar.jsx
│   ├── Projects.jsx
│   ├── Scene3D.jsx
│   ├── Skills.jsx
│   └── ThemeToggle.jsx
├── data/
│   ├── experience.js
│   ├── projects.js
│   └── skills.js
├── hooks/
│   └── useTheme.js
├── App.jsx
├── index.css
└── main.jsx
```
