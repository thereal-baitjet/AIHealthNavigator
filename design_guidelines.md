# AI Health Navigator - Design Guidelines

## Design Approach

**Selected Approach**: Design System (Material Design-inspired with healthcare industry standards)

**Justification**: Healthcare navigation requires maximum trust, clarity, and efficiency. Users in medical distress need immediate, understandable guidance. This utility-focused application prioritizes information hierarchy, scannable content, and decision-making support over visual flair.

**Key Design Principles**:
- **Trust First**: Professional, clean aesthetic that conveys medical credibility
- **Clarity Over Creativity**: Information hierarchy that guides users from symptom → recommendation → action
- **Mobile-Primary**: Touch-friendly targets, thumb-zone optimization, vertical scrolling patterns
- **Accessibility as Standard**: WCAG AA compliance, high contrast, readable typography

---

## Typography System

**Font Families**: 
- Primary: Inter (via Google Fonts) - body text, UI elements, data display
- Accent: DM Sans (via Google Fonts) - headings, callouts, emphasized content

**Type Scale**:
- Hero/H1: text-4xl md:text-5xl, font-bold, DM Sans
- Section Headers/H2: text-3xl md:text-4xl, font-bold, DM Sans
- Card Headers/H3: text-xl md:text-2xl, font-semibold, DM Sans
- Body Large: text-lg, font-normal, Inter
- Body Standard: text-base, font-normal, Inter
- Body Small/Meta: text-sm, font-normal, Inter
- Micro/Labels: text-xs, font-medium, Inter, uppercase tracking-wide

**Hierarchy Application**:
- Medical urgency indicators: font-semibold or font-bold with larger sizing
- Cost estimates: text-2xl for primary number, text-sm for context
- Provider names: text-lg font-semibold
- Symptom descriptions: text-base with generous line-height (leading-relaxed)

---

## Layout System

**Spacing Primitives**: Tailwind units of **2, 4, 6, 8, 12, 16, 24**
- Micro spacing (component internals): p-2, gap-2
- Standard spacing (between elements): p-4, gap-4, m-6
- Section padding: py-8 md:py-12 lg:py-16
- Major separations: mt-12, mb-16, gap-24

**Container Strategy**:
- Mobile: px-4, full width
- Desktop: max-w-7xl mx-auto px-6 lg:px-8
- Form containers: max-w-2xl mx-auto
- Reading content: max-w-3xl

**Grid Patterns**:
- Symptom input: Single column, full-width on all viewports
- Provider results: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Cost comparison cards: grid-cols-1 sm:grid-cols-2
- Feature sections: grid-cols-1 md:grid-cols-2 (text + visual split)

---

## Component Library

### Navigation
**Mobile-First Header**:
- Fixed position, backdrop-blur with subtle shadow
- Logo (left), hamburger menu (right) on mobile
- Desktop: horizontal nav with primary CTA button (right-aligned)
- Height: h-16
- Navigation items: text-sm font-medium, px-4 py-2

### Hero Section (Landing/Marketing)
**Layout**: 
- Two-column on desktop: 60/40 split (content/image)
- Single column on mobile with image below text
- Padding: py-16 md:py-24
- Headline + 2-line subheading + dual CTA buttons (primary + secondary)

**Image Placement**: 
- Professional medical imagery: doctor-patient consultation, or person using phone with smile (conveying ease/trust)
- Position: right column on desktop, full-width below content on mobile
- Treatment: rounded-2xl with subtle shadow

### Symptom Input Interface
**Card-Based Design**:
- Large, prominent card with rounded-xl borders
- Multi-step form: Progress indicator at top (stepper component)
- Text input with floating label
- Auto-suggest dropdown for common symptoms
- Insurance selection: searchable dropdown with popular options pinned
- ZIP code input with location icon
- Large submit button: w-full on mobile, max-w-md mx-auto on desktop

### Results Display
**Urgency Banner**:
- Full-width alert component at top of results
- Emergency: filled style with warning icon
- Moderate: outlined style with info icon
- Low: subtle background with checkmark icon
- Padding: p-4, text-base font-semibold

**Condition Summary Card**:
- Bordered container, rounded-lg, p-6
- Icon (medical/health symbol) + condition name + plain-language explanation
- Disclaimer text: text-xs, mt-4, opacity-75

**Provider Cards**:
- Grid layout (responsive columns as noted above)
- Each card: rounded-lg border, p-6
- Structure: Provider name (text-lg font-semibold) → Type badge → Cost (text-2xl font-bold) → Location → CTA button
- Distance indicator: text-sm with map pin icon
- Telehealth cards: distinct visual treatment (subtle background difference, video icon)

**Cost Comparison**:
- Side-by-side cards showing telehealth vs. in-person
- Large cost numbers (text-3xl font-bold)
- Insurance tip: text-sm, italic, mt-2

### Forms & Inputs
- Text inputs: h-12, px-4, rounded-lg, border with focus ring
- Labels: text-sm font-medium, mb-2
- Helper text: text-xs, mt-1
- Dropdowns: Custom styled with chevron icon, same height as inputs
- Buttons: h-12 (primary actions), h-10 (secondary), rounded-lg, font-semibold

### Data Display
**Stats/Metrics Section**:
- Grid of 3-4 stat cards: grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
- Each card: text-center, py-8
- Number: text-4xl font-bold, DM Sans
- Label: text-sm, mt-2

**Feature Sections**:
- Alternating two-column layouts (image left/right alternates per section)
- Icon + heading + description + bullet points
- Icons: size-12 to size-16 (Heroicons library)

### Overlays
**Modal for booking confirmation**:
- max-w-lg, rounded-xl, p-6
- Backdrop: semi-transparent overlay
- Close button: top-right, size-6 icon

---

## Images & Visual Assets

**Icon Library**: Heroicons (outline for UI, solid for emphasis)

**Hero Section Image**: 
- Professional photograph showing diverse patient confidently using smartphone or tablet
- Conveys accessibility, ease, and modern healthcare
- Position: Right column on desktop (40% width), full-width on mobile
- Treatment: rounded-2xl

**Feature Section Images**:
- Healthcare cost transparency visualization (charts/graphs showing savings)
- Map interface showing nearby providers
- Insurance card being scanned/analyzed
- Placement: Alternating left/right in feature sections

**Provider Card Images**: 
- Small clinic/facility thumbnail or logo (size-16 rounded square)
- Optional: Doctor headshots for telehealth providers

**Trust Indicators**:
- Security badge icons (HIPAA-compliant, encrypted data)
- Insurance partner logos (if applicable)

---

## Animations

Use sparingly and purposefully:
- Smooth page transitions: fade-in on route change
- Symptom input: gentle focus states on form fields
- Loading states: Subtle spinner for AI analysis
- Results reveal: Staggered fade-in for provider cards (50ms delay between each)
- NO scroll-triggered animations, parallax, or decorative motion

---

## Mobile Optimization

**Touch Targets**: Minimum 44x44px (h-11 or larger for buttons)
**Bottom Navigation**: Fixed bottom nav for core actions on mobile
**Sticky CTAs**: Primary action buttons stick to bottom on result screens
**Thumb Zone**: Place critical actions within bottom 60% of screen
**Vertical Rhythm**: Generous py-8 between sections on mobile

---

## Landing Page Structure

**Complete sections in order**:
1. **Hero**: Headline + subheading + dual CTAs + hero image
2. **Trust Bar**: Logos of insurance partners or "Trusted by X users"
3. **How It Works**: 3-step process with icons and descriptions
4. **Features**: 4-6 features in grid, each with icon + heading + description
5. **Cost Savings**: Stat showcase with before/after comparison
6. **Testimonials**: 2-3 user testimonials in cards with photos
7. **CTA Section**: Prominent call-to-action with supporting text
8. **Footer**: Multi-column (Company, Resources, Legal, Contact + Newsletter signup)

Each section: py-12 md:py-20 for breathing room, strategic use of background variation to create visual separation without relying on color.