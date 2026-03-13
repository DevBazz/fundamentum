# Meridian Estates - Quick Start Guide

## 🚀 Getting Started in 3 Steps

### 1. Install Dependencies
```bash
cd "e:\VS CODE\WEB DEV\NEXT JS\fundamentum"
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Open Browser
Navigate to [http://localhost:3000](http://localhost:3000)

---

## 📄 Available Pages

| Route | Description |
|-------|-------------|
| `/` | Home page with all sections |
| `/about` | Company philosophy and values |
| `/team` | Team members showcase |
| `/properties` | Property listings with filters |
| `/property` | Individual property detail |
| `/contact` | Contact form and information |

---

## 🎨 Key Components

### Layout Components
- **Navbar** - Fixed navigation with mobile menu
- **Footer** - Gradient logo footer
- **CustomCursor** - Luxury cursor effect (desktop only)
- **SmoothScroll** - Smooth scrolling wrapper

### Home Page Sections
- **Hero** - Full-screen hero with parallax
- **Philosophy** - Brand philosophy section
- **Services** - Services grid (pinned scroll)
- **FeaturedProperty** - Featured property showcase
- **ListingsGrid** - Property cards grid
- **Stats** - Animated statistics counters
- **Testimonials** - Client testimonials
- **Press** - Media mentions marquee

---

## 🎬 GSAP Animations Used

### ScrollTrigger Effects
```javascript
// Parallax
gsap.to(element, {
  scrollTrigger: { trigger, start, end, scrub: 1 },
  y: 200,
  scale: 1.1
});

// Pin Section
ScrollTrigger.create({
  trigger: element,
  start: "top top",
  end: "+=100%",
  pin: true
});

// Reveal on Scroll
gsap.from(elements, {
  scrollTrigger: { trigger, start: "top 70%" },
  opacity: 0,
  y: 40,
  stagger: 0.1
});
```

### Timeline Animations
```javascript
const tl = gsap.timeline();
tl.to(element1, { opacity: 1, duration: 1 })
  .from(element2, { y: 20 }, "-=0.5");
```

---

## 🎨 Design Tokens

### Colors
```css
--background: #090807
--primary-amber: #e8973a
--rust-accent: #c4401a
--warm-white: #f5f0ea
--muted-text: rgba(245,240,234,0.45)
--border-white: rgba(255,255,255,0.1)
```

### Typography
```css
/* Headings */
font-family: var(--font-cormorant)
font-style: italic

/* Navigation */
text-transform: uppercase
letter-spacing: 0.2em
font-variant: all-small-caps

/* Body */
font-family: var(--font-cormorant)
color: rgba(245,240,234,0.45)
```

---

## 🛠️ Customization Guide

### Change Colors
Edit `src/app/globals.css`:
```css
:root {
  --primary-amber: #YOUR_COLOR;
}
```

### Add New Page
1. Create folder: `src/app/your-page/`
2. Add file: `src/app/your-page/page.tsx`
3. Update Navbar links

### Add New Component
1. Create: `src/components/YourComponent.tsx`
2. Import in page: `import YourComponent from "@/components/YourComponent"`
3. Use: `<YourComponent />`

### Modify Animations
```javascript
// Adjust timing
duration: 1.5  // seconds

// Change easing
ease: "power3.out"

// Modify stagger
stagger: 0.2  // delay between elements
```

---

## 📱 Responsive Breakpoints

```javascript
sm: 640px   // Small devices
md: 768px   // Medium devices
lg: 1024px  // Large devices
xl: 1280px  // Extra large
```

Usage in Tailwind:
```jsx
<div className="text-4xl md:text-6xl lg:text-8xl">
```

---

## 🎯 Performance Tips

1. **Images**: Replace Unsplash URLs with optimized local images
2. **Fonts**: Already optimized with Next.js font loading
3. **GSAP**: Context cleanup implemented in all components
4. **Lazy Loading**: Use Next.js Image component for production

---

## 🐛 Common Issues

### GSAP not animating?
- Check ScrollTrigger is registered: `gsap.registerPlugin(ScrollTrigger)`
- Ensure cleanup: `return () => ctx.revert()`

### Custom cursor not showing?
- Only visible on desktop (hidden on mobile)
- Check `cursor: none` is applied in CSS

### Animations firing too early?
- Adjust ScrollTrigger start: `start: "top 80%"`
- Increase threshold in IntersectionObserver

---

## 📦 Build for Production

```bash
npm run build
npm start
```

---

## 🔗 Useful Links

- [Next.js Docs](https://nextjs.org/docs)
- [GSAP Docs](https://greensock.com/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev/)

---

## 💡 Pro Tips

1. Use `gsap.context()` for automatic cleanup
2. Set `scrub: 1` for smooth parallax effects
3. Use `stagger` for sequential animations
4. Add `ease: "power3.out"` for smooth easing
5. Test animations on different screen sizes

---

**Meridian Estates** - Built with precision and passion.
