# 🗺️ Meridian Estates - Site Map & Component Hierarchy

Visual guide to the website structure, navigation flow, and component relationships.

---

## 🌐 Site Map

```
Meridian Estates
│
├── Home (/)
│   ├── Hero Section
│   ├── Philosophy Section
│   ├── Services Section
│   ├── Featured Property
│   ├── Listings Grid
│   ├── Statistics
│   ├── Testimonials
│   └── Press Mentions
│
├── About (/about)
│   ├── Hero (Parallax)
│   ├── Story Section (Pinned)
│   └── Core Values Grid
│
├── Team (/team)
│   ├── Page Header
│   └── Team Grid (6 members)
│
├── Properties (/properties)
│   ├── Page Header
│   ├── Filter Bar
│   └── Property Grid (6 properties)
│
├── Property Detail (/property)
│   ├── Hero Gallery
│   ├── Thumbnail Navigation
│   ├── Specifications
│   ├── Description & Features
│   ├── Location Map
│   └── Contact CTAs
│
└── Contact (/contact)
    ├── Page Header
    ├── Contact Information
    ├── Contact Form
    └── Location Map
```

---

## 🧩 Component Hierarchy

### Layout Components (Global)

```
RootLayout
│
├── LoadingScreen (initial load)
├── CustomCursor (desktop only)
├── SmoothScroll (wrapper)
│   │
│   ├── Navbar (fixed)
│   │   ├── Logo (center)
│   │   ├── Navigation Links (left)
│   │   ├── Enquire Link (right)
│   │   └── Mobile Menu (hamburger)
│   │
│   ├── Page Content (dynamic)
│   │
│   └── Footer (global)
│       ├── Metadata Row
│       ├── Gradient Logo
│       └── Legal Links
```

---

## 🏠 Home Page Component Tree

```
HomePage (/)
│
├── Navbar
│
├── Hero
│   ├── Background Image (parallax)
│   ├── Animated Headline (word reveal)
│   ├── CTA Button (pill)
│   ├── Available Properties (bottom-left)
│   └── Location Info (bottom-right)
│
├── Philosophy
│   ├── Display Heading (gradient)
│   └── Two-Column Text
│
├── Services (pinned section)
│   ├── Section Heading
│   └── Service Cards Grid (4 items)
│       ├── Icon
│       ├── Title
│       └── Description
│
├── FeaturedProperty
│   ├── Full-Bleed Image
│   ├── Property Name (overlay)
│   ├── Features List (left)
│   ├── Description (right)
│   └── CTA Button
│
├── ListingsGrid
│   ├── Gradient Heading
│   └── Property Cards (4 columns)
│       ├── Circular Image
│       ├── Status Badge
│       └── Property Name
│
├── Stats
│   └── Statistics Grid (4 items)
│       ├── Animated Number
│       └── Label
│
├── Testimonials
│   ├── Ghost Heading (background)
│   ├── Rating Stars
│   ├── Pull Quote
│   ├── Client Info
│   ├── Client Portrait
│   └── Navigation Arrows
│
├── Press
│   ├── Section Heading
│   └── Infinite Marquee
│       └── Publication Items (looped)
│
└── Footer
```

---

## 📄 Page-Specific Components

### About Page
```
AboutPage (/about)
│
├── Navbar
│
├── Hero Section
│   └── Parallax Background
│
├── Story Section (pinned)
│   ├── Heading
│   ├── Body Text (left)
│   └── Approach List (right)
│
├── Values Grid
│   └── Value Cards (3 items)
│       ├── Title
│       └── Description
│
└── Footer
```

### Team Page
```
TeamPage (/team)
│
├── Navbar
│
├── Page Header
│   ├── Animated Heading (letter reveal)
│   └── Subtitle
│
├── Team Grid
│   └── Team Cards (6 members)
│       ├── Portrait Image
│       ├── Name
│       ├── Role
│       └── Bio
│
└── Footer
```

### Properties Page
```
PropertiesPage (/properties)
│
├── Navbar
│
├── Page Header
│   └── Gradient Heading
│
├── Filter Bar
│   └── Filter Buttons (4 options)
│
├── Properties Grid
│   └── Property Cards (6 properties)
│       ├── Image
│       ├── Status Badge
│       ├── Name & Location
│       ├── Price
│       ├── Specifications
│       └── CTA Button
│
└── Footer
```

### Property Detail Page
```
PropertyDetailPage (/property)
│
├── Navbar
│
├── Hero Section
│   ├── Full-Screen Image
│   ├── Property Name
│   └── Location
│
├── Gallery Thumbnails
│   └── Thumbnail Grid (4 images)
│
├── Specifications
│   └── Spec Cards (4 items)
│       ├── Icon
│       ├── Value
│       └── Label
│
├── Content Section
│   ├── Description (left)
│   │   ├── About Text
│   │   ├── Availability
│   │   ├── Price
│   │   └── CTA Button
│   │
│   └── Features List (right)
│       └── Feature Items (12 items)
│
├── Location Section
│   ├── Map Image
│   └── Distance Grid (3 items)
│
├── Contact Section
│   ├── Heading
│   ├── Description
│   └── CTA Buttons (2)
│
└── Footer
```

### Contact Page
```
ContactPage (/contact)
│
├── Navbar
│
├── Page Header
│   ├── Gradient Heading
│   └── Subtitle
│
├── Content Grid
│   ├── Contact Info (left)
│   │   ├── Phone Card
│   │   ├── Email Card
│   │   ├── Address Card
│   │   └── Office Hours
│   │
│   └── Contact Form (right)
│       ├── Name Input
│       ├── Email Input
│       ├── Phone Input
│       ├── Interest Select
│       ├── Message Textarea
│       └── Submit Button
│
├── Map Section
│   └── Location Image
│
└── Footer
```

---

## 🎨 Reusable Components

### Navbar
**Used On:** All pages
**Features:**
- Fixed positioning
- Mix-blend-difference
- Mobile menu
- Smooth transitions

### Footer
**Used On:** All pages
**Features:**
- Gradient logo
- Metadata row
- Legal links
- Full-width design

### CustomCursor
**Used On:** All pages (desktop)
**Features:**
- Cursor dot
- Follower circle
- Hover scale effect
- Smooth following

### LoadingScreen
**Used On:** Initial page load
**Features:**
- Gradient logo
- Pulse animation
- Slide-up exit
- Timeline animation

### SmoothScroll
**Used On:** All pages
**Features:**
- Smooth scrolling
- ScrollTrigger refresh
- Responsive handling

---

## 🔄 Navigation Flow

```
┌─────────────────────────────────────────────────┐
│                    Navbar                       │
│  [Properties] [About] [Team] [LOGO] [Enquire]  │
└─────────────────────────────────────────────────┘
                        │
        ┌───────────────┼───────────────┐
        │               │               │
        ▼               ▼               ▼
   Properties        About           Team
        │               │               │
        │               │               │
        ▼               │               │
Property Detail         │               │
        │               │               │
        └───────────────┼───────────────┘
                        │
                        ▼
                    Contact
                        │
                        ▼
                  [Form Submit]
```

---

## 🎬 Animation Flow

### Page Load Sequence
```
1. LoadingScreen appears
   ├── Logo fades in
   ├── Pulse animation
   └── Screen slides up

2. Page content reveals
   ├── Navbar fades in
   ├── Hero animations start
   └── Scroll animations ready

3. User scrolls
   ├── Sections fade in
   ├── Parallax effects
   ├── Pinned sections
   └── Stagger animations
```

### Scroll Animation Triggers
```
Hero (0%)
  └── Parallax background

Philosophy (10%)
  └── Text slide-in

Services (25%)
  ├── Pin section
  └── Card stagger

Featured Property (40%)
  └── Image scale

Listings (55%)
  └── Card grid reveal

Stats (70%)
  └── Number counters

Testimonials (80%)
  └── Quote fade-in

Press (90%)
  └── Marquee start

Footer (100%)
  └── Logo reveal
```

---

## 📱 Responsive Breakpoints

```
Mobile (< 640px)
├── Single column layouts
├── Stacked navigation
├── Mobile menu
└── Reduced animations

Tablet (640px - 1024px)
├── Two column grids
├── Adjusted typography
├── Simplified animations
└── Touch-friendly

Desktop (> 1024px)
├── Full grid layouts
├── Custom cursor
├── All animations
└── Hover effects
```

---

## 🎯 User Journey Map

### First-Time Visitor
```
1. Landing (Home)
   └── Impressed by hero animation
   
2. Scroll Down
   └── Learn about philosophy
   
3. View Properties
   └── Browse listings
   
4. Property Detail
   └── See full information
   
5. Contact
   └── Schedule viewing
```

### Returning Visitor
```
1. Direct to Properties
   └── Check new listings
   
2. Filter Properties
   └── Find specific type
   
3. Property Detail
   └── Review details
   
4. Contact
   └── Inquire
```

### Mobile User
```
1. Home (Mobile)
   └── Simplified hero
   
2. Menu
   └── Hamburger navigation
   
3. Properties
   └── Single column grid
   
4. Contact
   └── Click to call
```

---

## 🔗 Component Dependencies

```
CustomCursor
└── (No dependencies)

LoadingScreen
└── GSAP

SmoothScroll
└── GSAP ScrollTrigger

Navbar
├── Next.js Link
└── Lucide Icons

Hero
├── GSAP
├── ScrollTrigger
└── Lucide Icons

Philosophy
├── GSAP
└── ScrollTrigger

Services
├── GSAP
├── ScrollTrigger
└── Lucide Icons

FeaturedProperty
├── GSAP
├── ScrollTrigger
└── Lucide Icons

ListingsGrid
├── GSAP
└── ScrollTrigger

Stats
├── GSAP
└── ScrollTrigger

Testimonials
├── GSAP
├── ScrollTrigger
└── Lucide Icons

Press
├── GSAP
└── ScrollTrigger

Footer
└── Next.js Link
```

---

## 📊 Component Complexity

| Component | Lines of Code | Animations | Complexity |
|-----------|---------------|------------|------------|
| Hero | ~100 | 5 | High |
| Philosophy | ~80 | 3 | Medium |
| Services | ~90 | 4 | High |
| FeaturedProperty | ~95 | 3 | Medium |
| ListingsGrid | ~85 | 2 | Medium |
| Stats | ~75 | 4 | High |
| Testimonials | ~90 | 2 | Medium |
| Press | ~70 | 1 | Low |
| Navbar | ~80 | 2 | Medium |
| Footer | ~60 | 1 | Low |
| CustomCursor | ~65 | 3 | Medium |
| LoadingScreen | ~55 | 3 | Medium |

---

## 🎨 Style Inheritance

```
globals.css (Root Styles)
│
├── Color Variables
├── Typography Base
├── Animation Keyframes
├── Utility Classes
└── Component Styles
    │
    ├── .gradient-text
    ├── .nav-label
    ├── .pill-cta
    ├── .reveal-word
    └── .pull-quote
```

---

**Meridian Estates** - Structured for excellence.
