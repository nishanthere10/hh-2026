# HH Goa 2026 – Frame Generator
Version: 1.0
Status: Development Specification
Priority: Official Task Compliance > Design Fidelity > Code Quality

---

# 1. PROJECT OVERVIEW

Build a client-side web application for the HH Goa 2026 Shortlisting Task.

Users should be able to:

1. Upload a photo
2. Generate an HH Goa branded profile frame
3. Preview instantly
4. Download the generated PNG
5. Share it on X with the hashtag #FrameInGoa

The application must complete this entire flow without authentication or unnecessary steps. This project should strictly follow the official challenge requirements before any additional enhancements are considered. :contentReference[oaicite:0]{index=0}

---

# 2. DEVELOPMENT PRINCIPLES

This project follows these priorities:

P1 → Specification Compliance
P2 → Hacker House Design Fidelity
P3 → Clean Architecture
P4 → Performance
P5 → Extensibility

Never sacrifice a higher priority for a lower one.

---

# 3. AI CODING RULES

You are acting as a senior software engineer.

Rules:

• Never invent features.
• Never redesign the product.
• Never deviate from this document.
• Never add unnecessary dependencies.
• Never use placeholder implementations.
• Never generate fake APIs.
• Never change architecture without explanation.

Whenever a dependency is required:

DO NOT RUN

npm install
pnpm install
bun install
git
npx
npm run

Instead:

1. Explain why.
2. List every required command at the END.
3. Wait for the user to execute them.

Do not waste tokens executing terminal commands.

---

# 4. DESIGN LANGUAGE

Follow Hacker House branding exactly.

Theme:
- Tropical Brutalism
- Retro Hacker
- Editorial

Never use:

✗ Glassmorphism
✗ Material Design
✗ Rounded SaaS cards
✗ Shadows
✗ Gradients
✗ Blurred backgrounds

Always use:

✓ Sharp edges
✓ Flat colors
✓ Dashed borders
✓ Uppercase typography
✓ Monospace UI
✓ Large editorial headlines
✓ Bold layouts

Color Palette

Background
#145C38

Primary
#FCEB2D

Accent
#FF2A85

White
#FFFFFF

Typography

Hero
Playfair Display / Bodoni Moda

UI
Space Mono

Pixel Accent
Press Start 2P

Buttons

[ UPLOAD ]

[ GENERATE ]

[ DOWNLOAD ]

[ SHARE TO X ]

---

# 5. TECH STACK

Framework
- Next.js
- React
- TypeScript

Styling
- TailwindCSS

Utilities
- react-dropzone
- html-to-image
- heic2any
- react-easy-crop (Phase 3 only)

Deployment
- Vercel

Everything should remain client-side unless absolutely necessary.

---

# 6. PROJECT STRUCTURE

app/

components/

hooks/

lib/

types/

styles/

public/

tests/

docs/

Keep components reusable.

---

# 7. DEVELOPMENT PHASES

==================================
PHASE 1
FUNCTIONAL MVP
==================================

Goal

Implement every required feature from the official task.

Features

✓ Landing Page

✓ Upload Image

✓ JPG Support

✓ PNG Support

✓ HEIC Support

✓ Image Validation

✓ Preview

✓ HH Goa Frame Overlay

✓ PNG Export

✓ Share To X

✓ Mobile Responsive

DO NOT BUILD

Authentication

Database

History

Theme Selector

Builder Card

Analytics

Backend

Acceptance Criteria

User can complete:

Upload

↓

Generate

↓

Preview

↓

Download

↓

Share

within one flow.

Tests

Upload

✓ JPG
✓ PNG
✓ HEIC
✓ Reject invalid files

Preview

✓ Portrait
✓ Landscape

Frame

✓ Correct positioning
✓ Correct scaling

Export

✓ PNG downloads

Share

✓ Opens X Intent
✓ Includes #FrameInGoa

Responsive

✓ Mobile
✓ Tablet
✓ Desktop

Phase Complete ONLY when all tests pass.

==================================
PHASE 2
DESIGN IMPLEMENTATION
==================================

Goal

Transform MVP into an authentic Hacker House experience.

Implement

Editorial Hero

Typography

Color Palette

Dashed Borders

Button Styling

Responsive Spacing

Loading State

Footer

Accessibility

Do NOT add functionality.

Tests

Visual Regression

Typography

Spacing

Contrast

Accessibility

Keyboard Navigation

Responsive Layout

==================================
PHASE 3
ENHANCEMENTS
==================================

Goal

Improve UX without changing workflow.

Features

Theme Selector

Frame Variants

Image Reposition

Zoom

Rotate

Higher Resolution Export

Performance Optimization

Future Builder Card support

Tests

Theme Switching

Performance

Memory Usage

Cross Browser

Regression

---

# 8. TESTING POLICY

Every phase requires:

Unit Tests

Integration Tests

Responsive Tests

Manual QA

No feature is complete until:

✓ Tests pass

✓ TypeScript passes

✓ ESLint passes

✓ No console errors

✓ Documentation updated

---

# 9. DEFINITION OF DONE

A phase is complete only if:

✓ All features finished

✓ Tests passing

✓ Mobile verified

✓ No TS errors

✓ No ESLint errors

✓ Documentation updated

✓ Commands listed for user

Never execute commands automatically.

---

# 10. FUTURE FEATURES

Not before Phase 3.

Theme Switching

Builder ID Card

Animated Frame

Frame Marketplace

Social Gallery

Dark Theme

---

# 11. COMMAND POLICY

At the end of every implementation response:

Output ONLY the commands the user should execute.

Never execute them yourself.

Example

Required Commands

pnpm add react-dropzone

pnpm add html-to-image

pnpm dev

Wait for confirmation before proceeding.

---

# 12. CHANGE CONTROL

Whenever architecture changes:

Explain

Why

Files affected

Impact

Dependencies

before writing code.

Never make silent architectural decisions.


# HH Goa 2026 Frame Generator
## Master Development Document

> This is the single source of truth for the project.
> Follow this document exactly.
> Do not invent features.
> Do not skip phases.
> Complete one phase before moving to the next.

---

# PROJECT OVERVIEW

## Objective

Build a web application for the HH Goa 2026 Shortlisting Task.

Users should be able to

Upload Photo
→ Generate HH Goa Frame
→ Preview
→ Download PNG
→ Share to X

The entire experience must work in one flow without authentication, sign-up, or unnecessary steps, following the official task requirements. :contentReference[oaicite:0]{index=0}

---

# PROJECT RULES

## Architecture

- Client-side first.
- Keep everything modular.
- Reusable components only.
- Strict TypeScript.
- Production-quality code.
- No placeholder implementations.
- No fake APIs.
- No unnecessary dependencies.

---

## AI Coding Rules

You are a Senior Software Engineer.

You MUST

- Follow this document.
- Explain architectural changes before coding.
- Complete the current phase fully before starting the next.
- Keep components reusable.
- Update documentation when architecture changes.

You MUST NOT

- Invent features.
- Change UI style.
- Add authentication.
- Add backend services.
- Add databases.
- Add analytics.
- Add libraries without justification.

---

## Terminal Policy

DO NOT execute terminal commands.

Never run

- npm
- pnpm
- bun
- git
- npx
- shadcn
- build
- test

Instead

At the end of every response

1. Explain why commands are required.
2. List every command.
3. Wait for the user.
4. Continue after confirmation.

---

# DESIGN SYSTEM

Theme

Tropical Brutalism

Retro Hacker

Editorial

Never use

- Glassmorphism
- Gradients
- Rounded SaaS cards
- Shadows
- Blur
- Material UI styling

Always use

- Flat colors
- Sharp edges
- Dashed borders
- Uppercase typography
- Editorial layout
- Monospace interface

Colors

Background
#145C38

Primary
#FCEB2D

Accent
#FF2A85

White
#FFFFFF

Typography

Hero
Playfair Display / Bodoni Moda

UI
Space Mono

Accent
Press Start 2P

---

# TECH STACK

Next.js

React

TypeScript

TailwindCSS

react-dropzone

html-to-image

heic2any

Vercel

Keep everything client-side unless absolutely necessary.

---

# FOLDER STRUCTURE

app/

components/

hooks/

lib/

styles/

types/

utils/

public/

tests/

docs/

---

# DEVELOPMENT PHASES

# PHASE 1
## Functional MVP

### Goal

Implement every requirement from the official HH Goa task.

### Build

Landing Page

Image Upload

JPG Support

PNG Support

HEIC Support

Image Validation

Preview

HH Goa Frame Overlay

PNG Download

Share to X

Responsive Layout

### Don't Build

Authentication

Database

Builder Card

Theme Selector

History

Analytics

Backend

Settings

### Acceptance Criteria

A user can

Upload
→ Generate
→ Preview
→ Download
→ Share

without errors.

### Tests

Upload

- JPG accepted
- PNG accepted
- HEIC accepted
- Invalid files rejected

Preview

- Portrait images
- Landscape images
- Large images

Frame

- Overlay aligns correctly
- Overlay scales correctly

Download

- PNG downloads
- Export quality verified

Share

- Opens X intent
- Includes #FrameInGoa

Responsive

- Mobile
- Tablet
- Desktop

### Phase Exit

Phase 1 is complete only when

- All tests pass.
- No TypeScript errors.
- No ESLint errors.
- No console errors.
- Official task requirements are satisfied. :contentReference[oaicite:1]{index=1}

---

# PHASE 2
## Brand Implementation

### Goal

Transform the MVP into an authentic Hacker House experience while preserving all Phase 1 functionality.

### Build

Editorial Hero

Typography

Color Palette

Dashed Borders

Button Styling

Layout Polish

Loading State

Footer

Accessibility

Responsive Polish

### Don't Build

New functionality.

### Tests

Visual Regression

Typography

Spacing

Contrast

Accessibility

Keyboard Navigation

Responsive Layout

### Phase Exit

Phase 2 is complete only when

- UI matches the documented Hacker House design language.
- No Phase 1 functionality regresses.
- Visual and accessibility tests pass.

---

# PHASE 3
## Enhancements

### Goal

Improve UX without changing the required workflow.

### Build

Theme Selector

Frame Variants

Image Reposition

Zoom

Rotate

Higher Resolution Export

Performance Optimisation

Future Builder Card foundation

### Tests

Theme Switching

Performance

Memory Usage

Cross Browser

Regression

### Phase Exit

Phase 3 is complete only when

- Enhancements are stable.
- Existing workflow remains unchanged.
- All regression tests pass.

---

# DEFINITION OF DONE

A phase is complete only if

- Features implemented.
- Tests passing.
- No TS errors.
- No ESLint errors.
- No console errors.
- Responsive verified.
- Documentation updated.

---

# RESPONSE FORMAT

Every coding response should follow this format.

1. What will be implemented.
2. Architecture changes (if any).
3. Files to create or modify.
4. Code.
5. Tests.
6. Commands for the user to run.
7. Wait for confirmation.

Never execute commands automatically.

## Tech Stack

Framework
- Next.js 15 (App Router)
- React 19
- TypeScript

Styling
- Tailwind CSS v4

UI Philosophy
- Custom components only
- No component libraries (e.g. MUI, Ant Design)

Image Processing
- react-dropzone
- html-to-image
- heic2any

Deployment
- Vercel

Testing
- Vitest
- React Testing Library
- Playwright (E2E)


## UI Principles

The UI must feel like the official Hacker House Goa website.

Keywords

- Bold
- Editorial
- Retro Hacker
- Tropical Brutalism
- High Contrast
- Flat Design

Avoid

- Glassmorphism
- Gradients
- Shadows
- Rounded SaaS UI
- Material Design
- Apple-style cards

Use

- Thick typography
- Flat colors
- Dashed borders
- Sharp edges
- Uppercase labels
- Monospace UI


## Component Rules

Components must

- Be reusable
- Have one responsibility
- Be fully typed
- Avoid prop drilling where possible
- Prefer composition over duplication
- Keep business logic outside UI

## Code Standards

- Strict TypeScript
- ESLint clean
- No any
- No inline magic values
- Extract constants
- Small reusable functions
- Named exports
- Clear folder structure

## Git Rules

One feature = one commit.

Never mix unrelated changes.

Commit format

feat:
fix:
refactor:
docs:
test:
style:


Every response must follow:

1. Goal
2. Architecture changes
3. Files created
4. Files modified
5. Implementation
6. Tests
7. Commands
8. Wait for confirmation

Every new dependency must include

- Why it is needed
- Bundle impact
- Alternative considered

Never install libraries for small utilities.


The Hacker House website is the visual source of truth.

Do not reinterpret the design.

Do not modernize it.

Do not improve it.

Replicate its design language faithfully.

Enhancements may only extend the experience without changing its visual identity.
