# Design Guidelines for Sumaira Hafeez Portfolio Website

## Design Approach
**Reference-Based Design**: Directly inspired by aakashrajbanshi.com.np - a modern, tab-based portfolio with fixed sidebar navigation and dynamic content panels.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- **Primary Blue**: #2563eb (215 91% 65%) - Main brand color for buttons, active states, links
- **Teal Accent**: #0d9488 (173 80% 30%) - Secondary accent for highlights and hover states
- **Neutral Base**: 
  - White (#ffffff) - Content backgrounds
  - Light Grey (#f3f4f6 / 220 13% 96%) - Section backgrounds, card borders
  - Dark Grey (#1f2937 / 220 26% 17%) - Text, sidebar background

### B. Typography
**Font Families**: 
- Primary: Inter (via Google Fonts CDN)
- Fallback: Poppins for headings
- System fallback: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif

**Type Scale**:
- Headings: font-bold, sizes ranging from text-4xl (main name) to text-xl (section headers)
- Body: font-normal, text-base to text-lg
- Labels/Meta: text-sm, text-gray-500

### C. Layout System
**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16, 20
- Sidebar padding: p-8
- Content sections: py-12 to py-16
- Card spacing: gap-6 to gap-8
- Button padding: px-6 py-3

**Grid Structure**:
- **Desktop**: Fixed sidebar (w-80 to w-96) + fluid content area (flex-1)
- **Tablet/Mobile**: Stacked layout with collapsible navigation

### D. Component Library

**Sidebar (Fixed Left)**
- Profile image container (w-32 h-32, rounded-full, border-4 border-blue-600)
- Name: text-3xl font-bold
- Title: text-lg text-gray-400
- Contact info list with icons (email, phone, location)
- CTA buttons: "Download CV" (primary solid), "Email Me" (outline)
- Social icons: LinkedIn, ResearchGate, Google Scholar (w-10 h-10, hover:text-blue-600)

**Tab Navigation**
- Horizontal tabs on desktop, dropdown menu on mobile
- Active state: border-b-2 border-blue-600, text-blue-600
- Hover: text-blue-500 transition-colors
- Tab items: About, Resume, Research, Projects & Training, Contact

**Content Cards**
- Research publications: White background, rounded-lg, shadow-md, p-6
  - Title (text-xl font-semibold)
  - Journal + Year (text-sm text-gray-500)
  - Abstract snippet (text-gray-600, line-clamp-3)
  - Download/DOI link button (text-blue-600 hover:underline)
  
- Project cards: Similar styling with project name, description, tech stack tags

**Timeline Component (Work Experience)**
- Vertical line (border-l-2 border-gray-300)
- Timeline dots (w-4 h-4 rounded-full bg-blue-600)
- Content blocks with date, company, role, bullet points

**Skill Bars**
- Skill name + animated progress bar
- Background: bg-gray-200, fill: bg-gradient-to-r from-blue-600 to-teal-500
- Heights: h-2 to h-3, rounded-full

**Contact Form**
- Input fields: border border-gray-300, rounded-lg, px-4 py-3, focus:border-blue-600
- Textarea: Same styling, min-h-32
- Submit button: Primary blue, full width on mobile

### E. Animations
**Framer Motion Implementations**:
- Tab content: Fade in with slide (y: 20 → 0, opacity: 0 → 1, duration: 0.4s)
- Skill bars: Width animation on scroll into view (0% → actual%, duration: 1s, ease: "easeOut")
- Cards: Stagger children (staggerChildren: 0.1)
- Hover effects: scale(1.02) on cards, color transitions (duration: 0.2s)

**Interaction States**:
- Buttons: hover:bg-blue-700 active:scale-95
- Links: hover:text-blue-500 transition-colors
- Cards: hover:shadow-xl transition-shadow

## Images
**Profile Photo**: Placeholder satellite/GIS-themed graphic or professional headshot
- Location: Top of sidebar
- Size: 128x128px (w-32 h-32)
- Style: Circular with blue border

**No Hero Image**: This is a tab-based portfolio with sidebar layout, not a traditional landing page

## Responsive Behavior
**Breakpoints**:
- Mobile (< 768px): Stacked layout, sidebar becomes top header, tabs become dropdown
- Tablet (768px - 1024px): Narrower sidebar (w-64), adjusted content padding
- Desktop (> 1024px): Full sidebar (w-80 to w-96), optimal layout

**Mobile Adaptations**:
- Profile section: Horizontal layout with smaller image
- Tab navigation: Hamburger menu or select dropdown
- Cards: Full width, reduced padding (p-4)
- Skill bars: Maintained but with smaller text

## Accessibility & Performance
- Dark mode support via Tailwind's dark: prefix (optional enhancement)
- Focus states: ring-2 ring-blue-600 ring-offset-2
- ARIA labels for icon buttons and navigation
- Semantic HTML: <nav>, <main>, <section>, <article> tags
- PDF downloads served from /public/ folder
- Lazy loading for images and heavy content
- Optimized for Vercel deployment (static generation where possible)