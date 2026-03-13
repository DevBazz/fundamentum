# Meridian Estates - Luxury Real Estate Website

> **Where Silence Becomes Home.**

A dark cinematic luxury real estate website featuring advanced GSAP animations, built with Next.js 14, TypeScript, and Tailwind CSS.

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
http://localhost:3000
```

---

## 📚 Documentation

| Document | Description |
|----------|-------------|
| **[Quick Start Guide](QUICK_START.md)** | Get started in 3 steps |
| **[GSAP Animation Guide](GSAP_ANIMATION_GUIDE.md)** | Complete animation reference |
| **[Project Summary](PROJECT_SUMMARY.md)** | Full feature list & status |
| **[Deployment Guide](DEPLOYMENT_GUIDE.md)** | Production deployment |
| **[Site Map](SITE_MAP.md)** | Visual structure guide |
| **[Documentation Index](DOCUMENTATION_INDEX.md)** | Navigate all docs |

---

## ✨ Features

### Design
- 🎨 Dark cinematic luxury aesthetic
- 🌅 Warm amber-to-ember color palette
- ✍️ High-contrast editorial typography
- 🎭 Grain texture overlay
- 🖼️ Atmospheric photography

### Pages
- 🏠 Home (Hero, Philosophy, Services, Listings, Stats, Testimonials, Press)
- 📖 About (Philosophy, Story, Values)
- 👥 Team (6 member profiles)
- 🏘️ Properties (Filterable listings)
- 🏛️ Property Detail (Gallery, specs, features)
- 📞 Contact (Form, info, map)

### Animations (GSAP)
- 📜 Scroll-triggered reveals
- 🎬 Parallax effects
- 📌 Pinned sections
- 🎯 Staggered animations
- 🔤 Text reveals (word & letter)
- 🔢 Animated counters
- ♾️ Infinite marquee
- 🖱️ Custom cursor
- ⏳ Loading screen

### Technical
- ⚡ Next.js 14 (App Router)
- 📘 TypeScript
- 🎨 Tailwind CSS 4
- 🎬 GSAP 3.14 + ScrollTrigger
- 📱 Fully responsive
- 🚀 Production ready

---

## 🎨 Design Language

### Colors
```css
Background:    #090807
Primary:       #e8973a
Accent:        #c4401a
Text:          #f5f0ea
Muted:         rgba(245,240,234,0.45)
Borders:       rgba(255,255,255,0.1)
```

### Typography
- **Headings:** Cormorant Garamond (serif, italic)
- **Navigation:** Inter (small-caps, 0.2em spacing)
- **Body:** Cormorant Garamond (lightweight)

---

## 📁 Project Structure

```
fundamentum/
├── src/
│   ├── app/
│   │   ├── about/page.tsx
│   │   ├── team/page.tsx
│   │   ├── properties/page.tsx
│   │   ├── property/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── components/
│       ├── Navbar.tsx
│       ├── Hero.tsx
│       ├── Philosophy.tsx
│       ├── Services.tsx
│       ├── FeaturedProperty.tsx
│       ├── ListingsGrid.tsx
│       ├── Stats.tsx
│       ├── Testimonials.tsx
│       ├── Press.tsx
│       ├── Footer.tsx
│       ├── CustomCursor.tsx
│       ├── SmoothScroll.tsx
│       └── LoadingScreen.tsx
├── Documentation/
│   ├── QUICK_START.md
│   ├── GSAP_ANIMATION_GUIDE.md
│   ├── PROJECT_SUMMARY.md
│   ├── DEPLOYMENT_GUIDE.md
│   ├── SITE_MAP.md
│   └── DOCUMENTATION_INDEX.md
└── package.json
```

---

## 🎬 Animation Highlights

### Hero Section
```javascript
// Word-by-word reveal
gsap.to(".reveal-word", {
  opacity: 1,
  y: 0,
  stagger: 0.1,
  duration: 1.5
});
```

### Parallax Effect
```javascript
// Smooth background scroll
gsap.to(".hero-bg", {
  scrollTrigger: { scrub: 1 },
  y: 300,
  scale: 1.1
});
```

### Pinned Section
```javascript
// Pin while scrolling
ScrollTrigger.create({
  trigger: section,
  pin: true,
  start: "top top",
  end: "+=100%"
});
```

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Animation:** GSAP 3.14
- **Icons:** Lucide React
- **Fonts:** Google Fonts

---

## 📱 Responsive Design

- ✅ Mobile-first approach
- ✅ Breakpoints: sm (640px), md (768px), lg (1024px)
- ✅ Mobile navigation menu
- ✅ Adaptive typography
- ✅ Touch-friendly interactions

---

## 🚀 Deployment

### Vercel (Recommended)
```bash
vercel --prod
```

### Netlify
```bash
netlify deploy --prod
```

### Docker
```bash
docker build -t meridian-estates .
docker run -p 3000:3000 meridian-estates
```

See [Deployment Guide](DEPLOYMENT_GUIDE.md) for detailed instructions.

---

## 📖 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [GSAP Documentation](https://greensock.com/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript](https://www.typescriptlang.org/docs/)

---

## 🎯 Key Features

### User Experience
- Smooth page transitions
- Custom cursor (desktop)
- Loading screen animation
- Intuitive navigation
- Mobile-friendly menu

### Visual Design
- Cinematic dark aesthetic
- Gradient text effects
- Grayscale to color transitions
- Editorial typography
- Atmospheric imagery

### Performance
- Optimized animations
- GSAP context cleanup
- Font preloading
- Responsive images
- Fast page loads

---

## 📊 Project Stats

- **Pages:** 6
- **Components:** 13
- **Animations:** 30+
- **Documentation:** 6 guides
- **Lines of Code:** 2,500+

---

## 🎨 Inspiration

- **Design:** Rolls-Royce ads + Architecture Digest
- **Content:** Fundamentum Group approach
- **Aesthetic:** Dark cinematic luxury
- **Motion:** Editorial magazine pacing

---

## 🔮 Future Enhancements

- [ ] Property search functionality
- [ ] Virtual tour integration
- [ ] User authentication
- [ ] Favorites/Wishlist
- [ ] Blog/Insights section
- [ ] Multi-language support
- [ ] 3D property tours
- [ ] Advanced filters

---

## 📄 License

Private project for Meridian Estates.

---

## 🤝 Credits

- **Design Inspiration:** Fundamentum Group
- **Images:** Unsplash
- **Animations:** GSAP by GreenSock
- **Framework:** Next.js by Vercel
- **Icons:** Lucide

---

## 📞 Support

For questions or issues:
1. Check [Documentation Index](DOCUMENTATION_INDEX.md)
2. Review [Quick Start Guide](QUICK_START.md)
3. See [GSAP Animation Guide](GSAP_ANIMATION_GUIDE.md)

---

**Meridian Estates** - Where Silence Becomes Home.

*Built with Next.js, TypeScript, Tailwind CSS, and GSAP.*
