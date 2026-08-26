# S. Navaneetha Krishnan - Personal Portfolio

A futuristic, highly interactive personal portfolio website for a Software Engineer specializing in GenAI and Agentic AI.

## 🚀 Features

- **Futuristic UI/UX**: Deep dark design system with neon cyber-blue accents (`#00f0ff`).
- **Interactive Particle Network**: A dynamic canvas background that connects nodes.
- **Cinematic Timeline**: Experience section with animated architecture diagrams for complex projects.
- **GSAP Animations**: Smooth scroll-triggered reveal animations throughout the page.
- **Fully Responsive**: Optimized for desktop, tablet, and mobile viewing.
- **Zero Build Step**: Native HTML/CSS/JS without heavy frameworks. Easy to run and modify.

## 🛠️ Technology Stack

- **Structure**: Semantic HTML5
- **Styling**: Vanilla CSS3, CSS Variables, Bootstrap 5 (Grid System & Utilities)
- **Icons**: Bootstrap Icons
- **Animation**: GSAP (GreenSock Animation Platform) + ScrollTrigger
- **Scripting**: Vanilla ES6 JavaScript

## 📂 Project Structure

```text
/
├── index.html        # Main entry point and structural layout
├── css/
│   └── style.css     # Design system, variables, glassmorphism, media queries
├── js/
│   └── main.js       # GSAP animations, canvas logic, interactivity
├── assets/           # Directory for icons, images, and resume
└── README.md         # Project documentation
```

## 💻 How to Run Locally

Since this project uses no build tools or bundlers, you can run it directly:

1. Clone or download the repository.
2. Open `index.html` in any modern web browser.
3. For the best experience during development (to avoid CORS issues with local assets if added later), use a local server like VS Code Live Server or Python's `http.server`:
   ```bash
   python -m http.server 8000
   ```
   Then navigate to `http://localhost:8000`.

## 🎨 Customization

### Colors
To change the primary accent color, modify the `--accent-primary` and `--accent-glow` variables in `css/style.css`:
```css
:root {
    --accent-primary: #00f0ff; /* Change this hex code */
    --accent-glow: rgba(0, 240, 255, 0.4); /* Change RGB values */
}
```

### Images
Replace the placeholder images in `assets/images/projects/` with actual screenshots.

### Resume
Place your actual PDF resume in `assets/resume.pdf` to enable the download button functionality.