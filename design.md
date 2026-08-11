# HH Goa 2026 Frame Generator
# Design Specification

Version: 1.0

---

# PURPOSE

This document defines the complete visual language for the HH Goa Frame Generator.

The goal is NOT to create a modern SaaS application.

The goal is to faithfully replicate the Hacker House Goa design language while implementing the official challenge requirements.

This document is the visual source of truth.

If implementation differs from this document, this document wins.

---

# DESIGN PHILOSOPHY

Keywords

- Tropical Brutalism
- Retro Hacker
- Editorial
- Experimental
- High Contrast
- Flat Design
- Poster Inspired
- Print Aesthetic

The interface should feel like a hacker event poster rather than a web dashboard.

Avoid polished corporate UI.

Think

Magazine

Poster

Hackathon

Terminal

Festival

NOT

Stripe

Linear

Vercel

Apple

Material Design

---

# DESIGN PRINCIPLES

## 1. Bold Typography

Typography is the primary visual element.

Large headlines.

Minimal body text.

Strong hierarchy.

Whitespace should separate sections rather than cards.

---

## 2. Flat Design

No gradients.

No glassmorphism.

No blur.

No neumorphism.

No floating cards.

No heavy shadows.

Everything should feel printed.

---

## 3. Sharp Geometry

No rounded components.

No pill buttons.

No floating containers.

Use

Sharp corners

Straight borders

Dashed dividers

Hard edges

---

## 4. Editorial Layout

Large typography.

Overlapping elements.

Unexpected spacing.

Poster-like composition.

Asymmetry is acceptable.

Perfect symmetry is not required.

---

## 5. Functional Simplicity

Only essential UI.

Every component should have one purpose.

Do not decorate for the sake of decoration.

---

# COLOR SYSTEM

Primary Background

#145C38

Primary

#FCEB2D

Accent

#FF2A85

White

#FFFFFF

Secondary White

#F5F5F5

Dark Green

#0E452C

Black

#000000

---

# COLOR USAGE

Green

Large background sections.

Yellow

Primary CTA

Headlines

Borders

Frames

Pink

Accent words

Highlights

Decorative overlap

White

Descriptions

Metadata

Helper text

Never overuse pink.

Yellow should remain dominant.

---

# TYPOGRAPHY

## Display Font

Playfair Display

or

Bodoni Moda

Used for

Hero

Large section titles

Frame titles

Very large sizes.

Tight spacing.

Uppercase.

---

## UI Font

Space Mono

Used for

Buttons

Navigation

Labels

Metadata

Helper text

File names

Coordinates

Everything functional.

---

## Accent Font

Press Start 2P

Use sparingly.

Examples

HH

2026

LIVE

GOA

FRAME

Never use for body paragraphs.

---

# TYPOGRAPHY SCALE

Hero

80–140px

Section Titles

48–64px

Component Titles

24–32px

Body

16px

Metadata

12–14px

Buttons

14–16px

---

# SPACING SYSTEM

Base Unit

8px

Spacing

8

16

24

32

48

64

96

Never use random spacing values.

---

# GRID

Desktop

12 Columns

Tablet

8 Columns

Mobile

4 Columns

Maximum Content Width

1280px

---

# BORDER SYSTEM

Primary Border

2px Solid Yellow

Secondary Border

2px Dashed Yellow

Never use shadows for separation.

Borders define hierarchy.

---

# BUTTONS

Style

Text Buttons

Examples

[ UPLOAD ]

[ GENERATE ]

[ DOWNLOAD ]

[ SHARE TO X ]

No icons unless necessary.

Uppercase.

Monospace.

Sharp corners.

Hover

Invert colors.

No scaling animations.

---

# ICONOGRAPHY

Use minimal icons.

Prefer text over icons.

Icons should feel terminal-like.

Avoid colourful icon sets.

---

# LAYOUT

Landing

Navbar

↓

Hero

↓

Upload Section

↓

Preview Section

↓

Action Buttons

↓

Footer

Simple.

Single page.

No routing required in Phase 1.

---

# NAVBAR

Transparent.

Logo

Navigation

No background.

No shadow.

Desktop only.

Minimal mobile menu.

---

# HERO

Huge typography.

"HACKER HOUSE"

Dominates the page.

Pink accent overlaps title.

Upload CTA below.

Decorative graphics at bottom.

---

# UPLOAD SECTION

Dashed border.

Large upload target.

Centered.

Display

Supported formats

JPG

PNG

HEIC

Large upload button.

---

# PREVIEW SECTION

Split Layout

Desktop

Upload

↓

Preview

Side by side.

Mobile

Stack vertically.

Generated image should dominate.

---

# ACTION BUTTONS

Primary

DOWNLOAD

Secondary

SHARE TO X

Equal width.

Sharp corners.

No icons required.

---

# FOOTER

Minimal.

HH Goa branding.

Small typography.

Links.

---

# FRAME DESIGN

The generated frame should immediately communicate

"Hacker House Goa"

without relying solely on a logo.

Include

Bold borders

HH branding

Event year

#FrameInGoa

Optional decorative lines

Do not obstruct the user's face.

---

# IMAGE TREATMENT

Auto-center.

Maintain aspect ratio.

Never stretch.

Never distort.

Portrait and landscape images must both work.

Keep the face inside the safe area.

---

# SAFE AREA

The central 70% of the image must remain unobstructed.

Decorative elements belong on the edges.

---

# RESPONSIVENESS

Desktop

Side-by-side layout.

Tablet

Compressed spacing.

Mobile

Vertical layout.

Buttons full width.

Upload area full width.

---

# ANIMATIONS

Very subtle.

Fade

Opacity

Small transitions

Never

Bounce

Elastic

Overshoot

Heavy motion

---

# LOADING

Simple.

Text

GENERATING...

Optional terminal-style progress indicator.

Avoid animated spinners.

---

# EMPTY STATES

No Image

Display upload prompt.

Generation Failed

Display retry action.

Unsupported File

Display helpful error.

---

# ACCESSIBILITY

Minimum contrast AA.

Keyboard navigation.

Focus states.

ARIA labels.

Semantic HTML.

---

# DESIGN CONSTRAINTS

Never introduce

Glassmorphism

Gradients

Rounded SaaS UI

Material Design

Apple aesthetic

Heavy shadows

Complex animations

Dashboard layouts

Multiple floating cards

This project should resemble the official Hacker House Goa visual identity.

---

# FUTURE THEMES

Phase 3 only

Classic

Terminal

Sunset

Pixel

Poster

Only the frame changes.

Core layout remains identical.