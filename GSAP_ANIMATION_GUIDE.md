# GSAP Animation Guide - Meridian Estates

Complete reference for all GSAP animations implemented in the Meridian Estates website.

---

## 📚 Table of Contents

1. [Setup & Configuration](#setup--configuration)
2. [Hero Animations](#hero-animations)
3. [Scroll Trigger Effects](#scroll-trigger-effects)
4. [Pinned Sections](#pinned-sections)
5. [Parallax Effects](#parallax-effects)
6. [Stagger Animations](#stagger-animations)
7. [Text Reveal Effects](#text-reveal-effects)
8. [Number Counters](#number-counters)
9. [Infinite Marquee](#infinite-marquee)
10. [Custom Cursor](#custom-cursor)
11. [Loading Screen](#loading-screen)

---

## Setup & Configuration

### Import GSAP
```javascript
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
```

### Context Cleanup Pattern
```javascript
useEffect(() => {
  const ctx = gsap.context(() => {
    // Your animations here
  }, ref);

  return () => ctx.revert(); // Cleanup
}, []);
```

---

## Hero Animations

### Word Reveal on Load
**Location**: `src/components/Hero.tsx`

```javascript
// Split text into words
const words = headlineRef.current?.innerText.split(" ");
headlineRef.current.innerHTML = words
  ?.map(word => `<span class="reveal-word inline-block mr-4">${word}</span>`)
  .join("") || "";

// Animate words
const tl = gsap.timeline({ defaults: { ease: "power4.out", duration: 1.5 } });

tl.to(".reveal-word", {
  opacity: 1,
  y: 0,
  stagger: 0.1,  // 0.1s delay between each word
  delay: 0.5,
});
```

**CSS Required**:
```css
.reveal-word {
  display: inline-block;
  opacity: 0;
  transform: translateY(20px);
}
```

### Hero Parallax Background
```javascript
gsap.to(".hero-bg", {
  scrollTrigger: {
    trigger: heroRef.current,
    start: "top top",
    end: "bottom top",
    scrub: 1,  // Smooth scrubbing
  },
  y: 300,
  scale: 1.1,
});
```

---

## Scroll Trigger Effects

### Basic Fade In on Scroll
```javascript
gsap.from(".element", {
  scrollTrigger: {
    trigger: ".element",
    start: "top 80%",  // When top of element hits 80% of viewport
  },
  opacity: 0,
  y: 40,
  duration: 1,
});
```

### With Stagger
```javascript
gsap.from(".cards", {
  scrollTrigger: {
    trigger: ".grid",
    start: "top 70%",
  },
  opacity: 0,
  y: 60,
  stagger: 0.15,  // 0.15s between each card
  duration: 1.2,
  ease: "power3.out",
});
```

---

## Pinned Sections

### Pin Section During Scroll
**Location**: `src/components/Services.tsx`

```javascript
ScrollTrigger.create({
  trigger: sectionRef.current,
  start: "top top",
  end: "+=100%",  // Pin for 100% of viewport height
  pin: true,
  pinSpacing: true,  // Add spacing after pin
});
```

### Pin with Content Animation
**Location**: `src/app/about/page.tsx`

```javascript
ScrollTrigger.create({
  trigger: storyRef.current,
  start: "top top",
  end: "+=150%",
  pin: true,
  pinSpacing: true,
});

// Animate content while pinned
gsap.from(".story-text", {
  scrollTrigger: {
    trigger: ".story-text",
    start: "top 80%",
  },
  opacity: 0,
  y: 50,
  stagger: 0.2,
  duration: 1.5,
});
```

---

## Parallax Effects

### Image Parallax
```javascript
gsap.to(".parallax-img", {
  scrollTrigger: {
    trigger: containerRef.current,
    start: "top top",
    end: "bottom top",
    scrub: 1,  // Smooth 1:1 scrubbing
  },
  y: 200,
  scale: 1.2,
});
```

### Multi-Layer Parallax
```javascript
// Background layer (slow)
gsap.to(".bg-layer", {
  scrollTrigger: { trigger, start, end, scrub: 1 },
  y: 100,
});

// Foreground layer (fast)
gsap.to(".fg-layer", {
  scrollTrigger: { trigger, start, end, scrub: 1 },
  y: 300,
});
```

---

## Stagger Animations

### Grid Stagger
**Location**: `src/components/ListingsGrid.tsx`

```javascript
gsap.from(".listing-card", {
  scrollTrigger: {
    trigger: ".listing-grid",
    start: "top 80%",
  },
  opacity: 0,
  y: 40,
  stagger: 0.1,  // Sequential
  duration: 1.2,
  ease: "power2.out",
});
```

### From Center Stagger
```javascript
gsap.from(".items", {
  opacity: 0,
  scale: 0.8,
  stagger: {
    amount: 1,  // Total time for all staggers
    from: "center",  // Start from center
    grid: [3, 4],  // 3 rows, 4 columns
  },
});
```

---

## Text Reveal Effects

### Letter-by-Letter Reveal
**Location**: `src/app/team/page.tsx`

```javascript
const heading = document.querySelector(".team-heading");
const text = heading.textContent || "";

// Split into letters
heading.innerHTML = text.split("").map(char => 
  `<span class="inline-block opacity-0">${char === " " ? "&nbsp;" : char}</span>`
).join("");

// Animate letters
gsap.to(".team-heading span", {
  scrollTrigger: {
    trigger: ".team-heading",
    start: "top 80%",
  },
  opacity: 1,
  y: 0,
  stagger: 0.03,  // Fast stagger for smooth effect
  duration: 0.8,
});
```

### Word Reveal
```javascript
// Split by words instead
heading.innerHTML = text.split(" ").map(word => 
  `<span class="inline-block opacity-0">${word}</span>`
).join(" ");
```

---

## Number Counters

### Animated Statistics
**Location**: `src/components/Stats.tsx`

```javascript
const stats = [
  { value: 250, suffix: "+", label: "Properties" },
  { value: 4.8, suffix: "B", label: "Value", prefix: "$" }
];

stats.forEach((stat, i) => {
  const element = document.querySelector(`.stat-value-${i}`);
  
  gsap.from(element, {
    scrollTrigger: {
      trigger: sectionRef.current,
      start: "top 70%",
    },
    textContent: 0,
    duration: 2,
    ease: "power2.out",
    snap: { textContent: stat.suffix === "B" ? 0.1 : 1 },  // Snap to decimals or integers
    onUpdate: function() {
      const val = gsap.getProperty(element, "textContent");
      element.textContent = `${stat.prefix || ""}${val.toFixed(stat.suffix === "B" ? 1 : 0)}${stat.suffix}`;
    }
  });
});
```

---

## Infinite Marquee

### Horizontal Scroll Loop
**Location**: `src/components/Press.tsx`

```javascript
const marqueeContent = marqueeRef.current.querySelector(".marquee-content");

gsap.to(marqueeContent, {
  x: "-50%",  // Move by half (duplicated content)
  duration: 30,  // Slower = smoother
  ease: "none",  // Linear motion
  repeat: -1,  // Infinite
});
```

**HTML Structure**:
```jsx
<div className="marquee-content flex gap-20" style={{ width: "200%" }}>
  {[...items, ...items].map((item, i) => (
    <div key={i}>{item}</div>
  ))}
</div>
```

---

## Custom Cursor

### Cursor Follow
**Location**: `src/components/CustomCursor.tsx`

```javascript
const moveCursor = (e: MouseEvent) => {
  // Main cursor (fast)
  gsap.to(cursor, {
    x: e.clientX,
    y: e.clientY,
    duration: 0.1,
  });

  // Follower (slow)
  gsap.to(follower, {
    x: e.clientX,
    y: e.clientY,
    duration: 0.3,
  });
};

window.addEventListener("mousemove", moveCursor);
```

### Hover Scale Effect
```javascript
const handleMouseEnter = () => {
  gsap.to([cursor, follower], {
    scale: 1.5,
    duration: 0.3,
  });
};

// Apply to interactive elements
document.querySelectorAll("a, button").forEach(el => {
  el.addEventListener("mouseenter", handleMouseEnter);
});
```

---

## Loading Screen

### Entrance Animation
**Location**: `src/components/LoadingScreen.tsx`

```javascript
const tl = gsap.timeline({
  onComplete: () => setIsLoading(false)
});

tl.from(textRef.current, {
  opacity: 0,
  y: 20,
  duration: 0.8,
  ease: "power3.out"
})
.to(textRef.current, {
  opacity: 0,
  y: -20,
  duration: 0.5,
  delay: 1.5,
  ease: "power3.in"
})
.to(loaderRef.current, {
  y: "-100%",  // Slide up
  duration: 1,
  ease: "power4.inOut"
}, "-=0.3");  // Overlap by 0.3s
```

---

## Advanced Techniques

### Timeline Sequencing
```javascript
const tl = gsap.timeline();

tl.to(".element1", { opacity: 1, duration: 1 })
  .to(".element2", { x: 100 }, "-=0.5")  // Start 0.5s before previous ends
  .to(".element3", { scale: 1.2 }, "+=0.2");  // Start 0.2s after previous ends
```

### Scroll-Linked Timeline
```javascript
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: section,
    start: "top top",
    end: "bottom top",
    scrub: 1,
    pin: true,
  }
});

tl.to(".element1", { opacity: 0 })
  .to(".element2", { opacity: 1 })
  .to(".element3", { scale: 1.5 });
```

### Conditional Animations
```javascript
const mm = gsap.matchMedia();

mm.add("(min-width: 768px)", () => {
  // Desktop animations
  gsap.to(".element", { x: 100 });
});

mm.add("(max-width: 767px)", () => {
  // Mobile animations
  gsap.to(".element", { x: 50 });
});
```

---

## Performance Tips

1. **Use `will-change`** for animated properties:
```css
.animated-element {
  will-change: transform, opacity;
}
```

2. **Prefer transforms** over position properties:
```javascript
// Good
gsap.to(el, { x: 100, y: 50 });

// Avoid
gsap.to(el, { left: 100, top: 50 });
```

3. **Use `scrub`** for smooth scroll animations:
```javascript
scrollTrigger: { scrub: 1 }  // Smooth
scrollTrigger: { scrub: true }  // Immediate
```

4. **Cleanup contexts**:
```javascript
return () => ctx.revert();
```

---

## Common Easing Functions

```javascript
ease: "none"          // Linear
ease: "power1.out"    // Gentle
ease: "power2.out"    // Medium
ease: "power3.out"    // Strong
ease: "power4.out"    // Very strong
ease: "back.out(1.7)" // Overshoot
ease: "elastic.out"   // Bounce
```

---

## Debugging

### Show ScrollTrigger Markers
```javascript
scrollTrigger: {
  trigger: element,
  markers: true,  // Show start/end markers
}
```

### Log Animation Progress
```javascript
gsap.to(element, {
  x: 100,
  onUpdate: function() {
    console.log(this.progress());
  }
});
```

---

**Meridian Estates** - Animated with precision using GSAP.
