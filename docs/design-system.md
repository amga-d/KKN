# Design System and Product Experience

## 1. Product aesthetic

The visual identity is designed around the concept of a village classroom and sketchbook. The platform feels handcrafted rather than corporate, mixing educational clarity with a warm local aesthetic.

### Design language

- Cream paper backgrounds
- Dark forest ink for text
- Yellow accent highlights for achievement and attention
- Mint, teal, blush, and terracotta accents for track-specific differentiation
- Hand-drawn lines and doodles instead of generic stock imagery

The design system is intended to feel friendly, informal, and community-rooted while still being structurally modern and reliable.

## 2. Core UX principles

### Local and human-centered

The brand intentionally reflects village life and community trust. The content is not generic global English training but is tuned to Sardonoharjo-specific needs and local use cases.

### Learn through repetition and play

The interface prioritizes low-friction interactions and recognition-based learning. Vocabulary is reinforced through words, visuals, examples, sound, and mini games.

### Clear separation of user journeys

Public, learner, and admin flows are visually and structurally distinct. This makes the app easier to navigate and reduces user confusion.

## 3. Typography and brand tone

The app uses a style system with strong display typography and airy body text.

- Display headings: bold, high-contrast, attention-grabbing
- Body UI: readable and concise
- Micro labels: data-heavy, often with monospace rhythm

The brand tone is energetic but not noisy. It encourages momentum and celebration while staying legible and accessible.

## 4. Layout patterns

### Public landing pages

These pages use large whitespace, tiled content blocks, and visual emphasis to communicate product value quickly.

Common patterns include:

- hero sections with CTA buttons
- sticky-note style feature panels
- two-column information blocks
- FAQs and social proof sections

### Learner screens

Learner experiences emphasize progress and immediate feedback.

Features include:

- lesson progress cards
- vocabulary examples
- speech buttons for pronunciation
- quiz answer states
- level and XP counters
- streak and badge cues

### Admin screens

Admin pages use denser dashboards with metrics, tabular summaries, and operational controls. These pages are optimized for action and oversight rather than leisurely browsing.

## 5. Color system

The overall palette is intentionally warm and grounded.

Primary concepts:

- `forest ink` for anchors and headers
- `paper` or cream background for workspace surfaces
- `yellow` for growth and achievement
- `mint` for calm educational progress
- `teal` for public and practical learning cues
- `blush` and `terracotta` for friendliness and warmth

The app also supports a dark theme through the `data-theme` attribute. This is implemented in a way that preserves the identity of the handcrafted UI without breaking accessibility.

## 6. Interaction patterns

### Buttons and actions

Buttons are intentionally tactile and emphasize action. They are designed to help users understand the next step without clutter.

### Progress celebration

The experience is designed to reward progress with visible signals such as XP, completed stages, and badges. These are not only decorative; they provide motivational feedback loops.

### Audio feedback

The app includes speech playback for vocabulary and examples. This improves spoken-language learning and aligns with real-world English listening practice.

## 7. Accessibility and clarity

The design system balances playful visuals with readability:

- strong contrast between text and background
- labelled controls
- direct states for success and failure
- supportive visual hierarchy for learning actions

The design does not rely on generic emoji or stock photo-heavy interfaces; instead it keeps the visual language coherent and original.

## 8. Learner track differentiation

### Kids track

The children experience is more colorful, playful, and visual. It relies on simple vocabulary, icons, and a gradual learning ladder.

### UMKM track

The business-owner experience is more practical and utility-driven. It favors service phrases, transaction scenarios, negotiation language, and directly applicable English communication.

## 9. Design system implementation

The UI is built from reusable components and visual primitives:

- shared kit for buttons and tags
- layout shell components for app and public pages
- custom doodle elements for decoration and brand texture
- pictogram-based icons for vocabulary and track communication

This approach keeps visual consistency high and reduces drift across route-level pages.

## 10. Design governance

When adding new features, the team should preserve these rules:

- Keep the app visually grounded in the village sketchbook concept
- Maintain bilingual clarity in all UI wording
- Prefer explanatory and supportive interactions over noisy or confusing layouts
- Use custom illustrations or pictograms before falling back to generic visual assets
- Ensure the educational objective remains clear even when the interface becomes decorative

## 11. Future improvements

Potential design refinements include:

- theme-aware illustration variations for accessibility
- richer onboarding storytelling for new users
- improved motion design for real educational feedback
- more consistent pattern libraries for admin dashboards
