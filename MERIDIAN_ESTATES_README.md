# Meridian Estates - Luxury Real Estate Website

A dark cinematic luxury real estate website built with Next.js 14, TypeScript, Tailwind CSS, and GSAP animations.

## 🎨 Design Language

### Aesthetic
- **Dark Cinematic Luxury**: Deep near-black backgrounds (#090807)
- **Color Palette**: Warm amber-to-ember gradient (#e8973a → #c4401a)
- **Inspiration**: Rolls-Royce ads meets Architecture Digest editorial

### Typography
- **Headings**: Cormorant Garamond (high-contrast editorial serif)
- **Display Text**: Gold-to-ember gradient (#f0c060 → #c4401a)
- **Navigation**: Spaced uppercase small-caps sans-serif (letter-spacing: 0.2em)
- **Body**: Lightweight serif, warm white rgba(245,240,234,0.45)

### Colors
- Background: `#090807`
- Primary Amber: `#e8973a`
- Rust Accent: `#c4401a`
- Warm White: `#f5f0ea`
- Muted Text: `rgba(245,240,234,0.45)`
- Borders: `rgba(255,255,255,0.1)`

## 📁 Project Structure

```
fundamentum/
├── src/
│   ├── app/
│   │   ├── about/
│   │   │   └── page.tsx          # About page with philosophy
│   │   ├── team/
│   │   │   └── page.tsx          # Team members showcase
│   │   ├── properties/
│   │   │   └── page.tsx          # Property listings with filters
│   │   ├── contact/
│   │   │   └── page.tsx          # Contact form & info
│   │   ├── globals.css           # Global styles & animations
│   │   ├── layout.tsx            # Root layout with fonts
│   │   └── page.tsx              # Home page
│   └── components/
│       ├── Navbar.tsx            # Navigation with mobile menu
│       ├── Hero.tsx              # Full-bleed hero with parallax
│       ├── Philosophy.tsx        # Brand philosophy section
│       ├── Services.tsx          # Services grid with pin
│       ├── FeaturedProperty.tsx  # Featured property showcase
│       ├── ListingsGrid.tsx      # Property cards grid
│       ├── Stats.tsx             # Animated statistics
│       ├── Testimonials.tsx      # Client testimonials
│       ├── Press.tsx             # Media mentions marquee
│       └── Footer.tsx            # Footer with gradient logo
```

## 🎬 GSAP Animations

### Implemented Animations

1. **Hero Section**
   - Staggered word reveal on load
   - Parallax background scroll effect
   - Fade-in CTA button and metadata

2. **Philosophy Section**
   - Horizontal slide-in for heading
   - Vertical fade-in for text columns
   - ScrollTrigger activation

3. **Services Section**
   - Section pinning during scroll
   - Staggered card animations
   - Hover state transitions

4. **Featured Property**
   - Image scale animation
   - Feature list stagger reveal
   - Smooth opacity transitions

5. **Listings Grid**
   - Card stagger animations
   - Grayscale to color on hover
   - Scale transformations

6. **Stats Section**
   - Animated number counters
   - Snap to whole numbers
   - Synchronized reveals

7. **Testimonials**
   - Ghost heading parallax
   - Quote fade-in
   - Navigation arrows

8. **Press Section**
   - Infinite horizontal marquee
   - Seamless loop animation
   - Smooth continuous scroll

9. **Team Page**
   - Letter-by-letter heading reveal
   - Card grid stagger
   - Image hover effects

10. **About Page**
    - Hero parallax effect
    - Pinned story section
    - Multi-column text reveals

11. **Properties Page**
    - Filter transition animations
    - Property card reveals
    - Scale and opacity effects

12. **Contact Page**
    - Form field stagger
    - Input focus animations
    - Map section reveal

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Navigate to project
cd "e:\VS CODE\WEB DEV\NEXT JS\fundamentum"

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📄 Pages

### Home (`/`)
- Hero with animated headline
- Philosophy section
- Services grid (pinned)
- Featured property
- Listings collection
- Statistics counters
- Client testimonials
- Press mentions
- Footer

### About (`/about`)
- Parallax hero
- Pinned story section
- Core values grid
- Brand philosophy

### Team (`/team`)
- Letter reveal heading
- Team member cards
- Hover effects
- Bio information

### Properties (`/properties`)
- Filterable listings
- Property cards
- Status indicators
- Detailed information

### Contact (`/contact`)
- Contact information
- Animated form
- Office hours
- Location map

## 🎨 Key Features

### Design Elements
- ✅ Grain texture overlay (3-5% opacity)
- ✅ Gradient text effects
- ✅ Pill-shaped CTA buttons
- ✅ Grayscale to color transitions
- ✅ Editorial serif typography
- ✅ Small-caps navigation
- ✅ Circular property images
- ✅ Ghost headings
- ✅ Infinite marquee

### Animations
- ✅ ScrollTrigger reveals
- ✅ Section pinning
- ✅ Parallax effects
- ✅ Staggered animations
- ✅ Letter reveals
- ✅ Number counters
- ✅ Hover transitions
- ✅ Smooth scrolling

### Interactions
- ✅ Mobile responsive menu
- ✅ Filter functionality
- ✅ Form validation ready
- ✅ Hover state changes
- ✅ Navigation arrows
- ✅ CTA button effects

## 🛠️ Technologies

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: GSAP 3.14 + ScrollTrigger
- **Icons**: Lucide React
- **Fonts**: Cormorant Garamond, Inter

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Mobile navigation menu
- Adaptive typography scaling
- Grid layout adjustments

## 🎯 Performance Optimizations

- Next.js Image optimization ready
- Font preloading
- GSAP context cleanup
- Intersection Observer for sections
- Lazy loading components

## 🎨 Customization

### Colors
Edit `src/app/globals.css`:
```css
:root {
  --background: #090807;
  --primary-amber: #e8973a;
  --rust-accent: #c4401a;
  --warm-white: #f5f0ea;
}
```

### Fonts
Edit `src/app/layout.tsx` to change font families.

### Content
Update component files in `src/components/` and page files in `src/app/`.

## 📝 Content Structure

Inspired by Fundamentum Group's approach:
- Curatorial real estate philosophy
- Team-focused presentation
- Property showcase methodology
- Client testimonials
- Press recognition
- Contact accessibility

## 🔮 Future Enhancements

- [ ] Property detail pages
- [ ] Virtual tour integration
- [ ] Advanced search filters
- [ ] User authentication
- [ ] Favorites/Wishlist
- [ ] Newsletter signup
- [ ] Blog/Insights section
- [ ] Multi-language support
- [ ] Dark/Light mode toggle
- [ ] 3D property tours

## 📄 License

Private project for Meridian Estates.

## 🤝 Credits

- Design inspiration: Fundamentum Group
- Images: Unsplash
- Animations: GSAP
- Framework: Next.js by Vercel

---

**Meridian Estates** - Where Silence Becomes Home.
