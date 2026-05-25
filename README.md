# Harien Swathaya K — Portfolio v2

## 📁 Folder Structure
```
harien-portfolio-v2/
├── server.js               ← Express entry point
├── package.json
├── README.md
├── data/
│   └── messages.json       ← Contact form submissions (auto-created)
├── routes/
│   └── contact.js          ← POST /api/contact API
└── public/
    ├── index.html          ← Main HTML page
    ├── css/
    │   └── style.css       ← All styles (themes, animations, responsive)
    └── js/
        └── main.js         ← All JavaScript (canvas, parallax, typing, etc.)
```

## 🚀 Getting Started
```bash
npm install
npm start        # production
npm run dev      # with auto-reload (nodemon)
```
Open → http://localhost:3000

## ✨ Features
- Dark / Light theme toggle
- Moving canvas particle background
- Mouse + scroll parallax on hero orbs
- Staggered reveal animations (up, left, right, scale)
- Typing effect with 5 rotating roles
- Project filter by category (All / Web / Full-Stack / UI/UX)
- Animated skill progress bars
- Contact form → Express API → data/messages.json
- Custom cursor, glassmorphism cards, mobile-responsive
