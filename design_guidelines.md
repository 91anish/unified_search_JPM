# Design Guidelines: Unified Developer Documentation Search

## Design Approach

**Selected Approach:** Design System-Based (Fluent Design + Developer Tools Best Practices)

**Justification:** This is a utility-focused, information-dense developer tool requiring efficiency, clarity, and professional credibility. Drawing inspiration from Linear's typography, GitHub's documentation patterns, and Stripe's clean information architecture, adapted with JP Morgan's corporate brand identity.

**Key Principles:**
- Information clarity over visual decoration
- Predictable, consistent interactions
- Professional corporate aesthetic
- Efficient use of screen real estate

---

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary (JP Morgan Navy): `214 100% 21%` - Navigation, primary buttons, active states
- Surface: `0 0% 100%` - Main background
- Surface Elevated: `214 20% 97%` - Cards, elevated panels
- Border: `214 15% 88%` - Dividers, input borders
- Text Primary: `214 25% 15%` - Headings, body text
- Text Secondary: `214 15% 45%` - Secondary text, labels
- Accent Blue: `214 85% 45%` - Links, interactive elements
- Success: `142 71% 45%` - Success states
- Warning: `38 92% 50%` - Warning states

**Dark Mode:**
- Primary (JP Morgan Navy Adjusted): `214 60% 55%` - Navigation, primary buttons
- Surface: `214 25% 8%` - Main background
- Surface Elevated: `214 20% 12%` - Cards, elevated panels  
- Border: `214 15% 20%` - Dividers, input borders
- Text Primary: `214 10% 95%` - Headings, body text
- Text Secondary: `214 8% 70%` - Secondary text, labels
- Accent Blue: `214 80% 60%` - Links, interactive elements
- Success: `142 60% 50%` - Success states
- Warning: `38 80% 55%` - Warning states

### B. Typography

**Font Families:**
- Primary: Inter (body, UI elements) - via Google Fonts
- Monospace: 'JetBrains Mono' (code snippets, technical details) - via Google Fonts

**Type Scale:**
- Display: text-3xl (30px), font-semibold, line-height 1.2 - Page titles
- Heading 1: text-2xl (24px), font-semibold, line-height 1.3 - Section headers
- Heading 2: text-xl (20px), font-medium, line-height 1.4 - Subsection headers
- Body Large: text-base (16px), font-normal, line-height 1.6 - Primary content
- Body: text-sm (14px), font-normal, line-height 1.5 - Secondary content, UI labels
- Small: text-xs (12px), font-medium, line-height 1.4 - Badges, captions, metadata

### C. Layout System

**Spacing Primitives:** Consistent use of Tailwind units: 2, 4, 6, 8, 12, 16, 20, 24
- Micro spacing (buttons, badges): p-2, px-3, py-1.5
- Component spacing (cards, inputs): p-4, p-6, gap-4
- Section spacing: py-8, py-12, my-16
- Container max-widths: max-w-7xl (main), max-w-4xl (content), max-w-2xl (forms)

**Grid Structure:**
- Mobile: Single column, stacked layout
- Desktop (md+): Two-column grid - Filters aside (w-64 to w-72) + Results section (flex-1)
- Search bar: Full width with max-w-3xl centered
- Filter groups: Single column vertical stack, compact spacing

### D. Component Library

**Navigation Header:**
- Height: h-16
- Background: Primary navy with subtle transparency (bg-opacity-95, backdrop-blur)
- Logo: Left aligned, h-8
- Nav items: Horizontal, text-sm, hover:text-accent transition
- Active state: Bottom border (border-b-2) in accent blue

**Search Bar:**
- Height: h-12 to h-14
- Border: 2px solid, focus ring in accent blue
- Rounded: rounded-lg
- Icon: Left positioned, inline SVG, text-secondary color
- Placeholder: text-secondary, font-normal
- Background: Surface elevated with subtle shadow on focus

**Filter Groups:**
- Container: Aside width w-64, sticky top-20
- Group headers: text-sm font-semibold uppercase tracking-wide text-secondary mb-3
- Radio options: Vertical stack with gap-2
- Active state: Background surface-elevated, border-l-2 in primary
- Disabled state: opacity-40, cursor-not-allowed
- Counts: Right aligned in text-secondary, text-xs

**Results Cards:**
- Background: Surface elevated
- Border: 1px solid border color
- Rounded: rounded-lg
- Padding: p-6
- Hover: Subtle shadow elevation, border color shift to accent
- Title: text-lg font-semibold, color primary
- URL: text-sm text-accent, mt-1 mb-3
- Snippet: text-sm text-secondary, line-clamp-2
- Badges: Inline-flex gap-2, px-2.5 py-1, rounded-full, text-xs font-medium

**Mode Selector (Keyword/Semantic/Hybrid):**
- Segmented control design
- Background: Surface elevated
- Active segment: Primary color background, white text
- Inactive segments: Transparent, text-secondary, hover:bg-surface
- Height: h-10, rounded-lg
- Equal width segments with centered text

**Chat Interface:**
- Container: max-w-3xl, mx-auto
- Messages: Alternating alignment (user: right, assistant: left)
- User messages: Primary background, white text, rounded-2xl px-4 py-3
- Assistant messages: Surface elevated, text-primary, rounded-2xl px-4 py-3
- Input area: Fixed bottom, border-t, p-4, bg-surface
- Source citations: text-xs, text-accent, underline, mt-2

**Recommendations Module:**
- Container: Surface elevated, rounded-lg, p-6
- Suggestion chips: Inline-flex, gap-2, px-3 py-2, rounded-full, border, hover:bg-primary hover:text-white transition
- Recent queries: List with text-sm, text-secondary, hover:text-primary

**Empty State:**
- Container: Border-2, border-dashed, border color, rounded-lg, p-12
- Icon: Centered, h-16 w-16, text-secondary
- Message: text-lg font-medium text-primary, mt-4
- Subtext: text-sm text-secondary, mt-2

**Loading States:**
- Skeleton screens: Animated pulse, bg-surface-elevated, rounded matching target component
- Spinner: Border spinner in accent blue, h-6 w-6
- Text: "Loading results..." in text-secondary with aria-live="polite"

### E. Interactions & Animations

**Transitions:** All transitions 150ms ease-in-out via motion-safe:transition-all
- Color changes: 150ms
- Shadow elevations: 200ms
- Transform effects: 150ms

**Micro-interactions:**
- Button press: scale-95 on active
- Card hover: translateY(-1px) with shadow-md
- Input focus: ring-2 ring-accent with 200ms transition
- Filter selection: Smooth background color fade

**States:**
- Hover: Subtle brightness increase or border color shift
- Active: Slight scale reduction (scale-95)
- Focus: 2px ring in accent color with offset
- Disabled: opacity-40, cursor-not-allowed

---

## Images

**No hero image required** - This is a utility application focused on search functionality. Visual elements are limited to:

1. **Empty state illustrations:** Simple, minimalist line art icons (search, document, filter) in text-secondary color, max height h-16
2. **Result type icons:** Small inline SVG icons (16x16) for docs, code, tickets, profiles, projects - consistent stroke weight, text-secondary color
3. **Avatar placeholders:** For user profiles in results, circular, w-8 h-8, initials on primary background

---

## Accessibility & Quality Standards

- Semantic HTML: header, main, aside, section elements
- ARIA: radiogroup/radio roles on filters, aria-live on dynamic content
- Focus indicators: Visible focus rings (ring-2) on all interactive elements
- Color contrast: WCAG AAA compliance for all text (7:1 minimum)
- Keyboard navigation: Full keyboard support, tab order follows visual hierarchy
- Dark mode: Consistent implementation across all components with proper contrast ratios