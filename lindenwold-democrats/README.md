# Lindenwold Democrats — Vite + React + Tailwind

A modern, production-grade website for the Lindenwold Democrat Club built with Vite, React, and Tailwind CSS.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The dev server runs at **http://localhost:5173**

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky responsive nav with dropdowns
│   ├── Hero.jsx            # Full-screen hero section
│   ├── AboutRay.jsx        # Candidate bio + contact info
│   ├── Mission.jsx         # Club values / pillars section
│   ├── SmallBusiness.jsx   # YouTube video spotlight cards
│   └── Footer.jsx          # Site footer with links
├── pages/
│   ├── Home.jsx            # Landing page
│   ├── About.jsx           # About the club + Ray
│   ├── Resources.jsx       # Community resource links
│   ├── Community.jsx       # Past events + small biz
│   ├── Blog.jsx            # News & updates
│   ├── Contact.jsx         # Contact form + info
│   └── NotFound.jsx        # 404 page
├── App.jsx                 # Router + layout
├── main.jsx                # Entry point
└── index.css               # Tailwind + custom animations
```

## 🎨 Design System

- **Colors:** Navy (`navy-*`) + Gold (`gold-*`) palette
- **Fonts:** Playfair Display (headings) + DM Sans (body)
- **Aesthetic:** Civic editorial — refined, authoritative, warm

## 📦 Deployment

Deploy easily to:
- **Netlify:** `npm run build` → drag `/dist` folder
- **Vercel:** Connect GitHub repo, auto-detects Vite
- **GitHub Pages:** Use `vite-plugin-gh-pages`

## ✏️ Customization

- Update contact info in `src/components/AboutRay.jsx` and `src/pages/Contact.jsx`
- Add/remove nav links in `src/components/Navbar.jsx`
- Swap video IDs in `src/components/SmallBusiness.jsx`
- Edit blog posts in `src/pages/Blog.jsx`
- Edit past events in `src/pages/Community.jsx`
