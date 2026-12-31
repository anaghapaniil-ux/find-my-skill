---
name: "FindMySkill — Refined Design System"
description: "Refined violet, warm amber, and DM Sans design system derived from the uploaded FindMySkill source files with full light and dark mode support."
---

## Overview

FindMySkill is a student-focused skill discovery and learning roadmap platform. Refined from the uploaded `style.css` and multi-page HTML files, the system pairs a unified **Warmer Peach** palette across both modes—rich coral-peach (`#B8441B`) over warm peach-tinted surfaces (`#FFF8F5`, `#FFEDE6`) in light mode and bright warmer peach (`#FF9A6C`) over deep warm espresso surfaces (`#1B1110`, `#241715`) in dark mode—alongside warm amber (`#F0A45D`) accents and emerald completion states (`#1F7A52` light / `#6EE7B7` dark).

## Colors

The palette unifies both light and dark modes around the **Warmer Peach** family: rich coral-peach in light mode and bright warmer peach in dark mode for interactive actions, warm amber for brand punctuation and highlights, and emerald green for completed roadmap milestones.

- **Primary:** Warmer Coral-Peach (`#B8441B` light / `#FF9A6C` dark) for buttons, active navigation, and quiz selections.
- **Secondary:** Emerald (`#1F7A52` light / `#6EE7B7` dark) for progress bars, completed steps, and match badges.
- **Tertiary / Accent:** Warm Amber (`#F0A45D`) for brand punctuation and subtle highlights.
- **Surface Hierarchy:** Pure white (`#FFFFFF`) and soft warm peach (`#FFF8F5`) in light mode; deep warm espresso (`#1B1110`) and elevated espresso (`#241715`) in dark mode.

```yaml
colors:
  amber-accent: "#F0A45D"
  light:
    primary: "#B8441B"
    on-primary: "#FFFFFF"
    primary-container: "#9E3712"
    on-primary-container: "#FFFFFF"
    secondary: "#1F7A52"
    on-secondary: "#FFFFFF"
    secondary-container: "#D8F5E7"
    on-secondary-container: "#0F4D32"
    tertiary: "#8A4B08"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFF0DF"
    on-tertiary-container: "#5C3002"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFFFFF"
    on-background: "#2E1A14"
    surface: "#FFFFFF"
    surface-dim: "#FFEDE6"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FFF8F5"
    surface-container: "#FFEDE6"
    surface-container-high: "#FFE2D6"
    surface-container-highest: "#FCD5C5"
    on-surface: "#2E1A14"
    surface-variant: "#FFEDE6"
    on-surface-variant: "#6E534A"
    outline: "#8F6E63"
    outline-variant: "#F2DDD5"
    inverse-surface: "#261612"
    inverse-on-surface: "#FFF8F5"
    inverse-primary: "#FF9A6C"
  dark:
    primary: "#FF9A6C"
    on-primary: "#3D1202"
    primary-container: "#B3431B"
    on-primary-container: "#FFFFFF"
    secondary: "#6EE7B7"
    on-secondary: "#064E3B"
    secondary-container: "#144434"
    on-secondary-container: "#A7F3D0"
    tertiary: "#F0A45D"
    on-tertiary: "#3D2000"
    tertiary-container: "#4D2B08"
    on-tertiary-container: "#FFE2C4"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#1B1110"
    on-background: "#FFF3ED"
    surface: "#1B1110"
    surface-dim: "#130B0A"
    surface-bright: "#362320"
    surface-container-lowest: "#241715"
    surface-container-low: "#2D1D1A"
    surface-container: "#362320"
    surface-container-high: "#422B27"
    surface-container-highest: "#4E332E"
    on-surface: "#FFF3ED"
    surface-variant: "#362320"
    on-surface-variant: "#DEC0B6"
    outline: "#A88A80"
    outline-variant: "#523532"
    inverse-surface: "#FFF3ED"
    inverse-on-surface: "#252036"
    inverse-primary: "#B3431B"
```

## Typography

**DM Sans** (from the uploaded `style.css`) drives all display, headline, title, body, and label roles with tight negative tracking on large headings (`-0.025em`) and clean legibility at small sizes. **JetBrains Mono** handles skill codes, step indices, and tabular progress metrics.

```yaml
typography:
  display-lg:
    fontFamily: "DM Sans"
    fontSize: 52px
    fontWeight: 800
    lineHeight: 58px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "DM Sans"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.6px
  headline-lg:
    fontFamily: "DM Sans"
    fontSize: 36px
    fontWeight: 800
    lineHeight: 42px
    letterSpacing: -0.7px
  headline-lg-mobile:
    fontFamily: "DM Sans"
    fontSize: 26px
    fontWeight: 800
    lineHeight: 32px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "DM Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.3px
  title-lg:
    fontFamily: "DM Sans"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "DM Sans"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 27px
    letterSpacing: 0px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "DM Sans"
    fontSize: 13.5px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

A responsive 12-column grid (`max-width: 1160px` container) adapts cleanly across desktop (`1280px`, 3-column skill grids and split tracker), tablet (`768px`, 2-column grids), and mobile (`390px`, single-column stacked layout).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Cards and interactive surfaces use crisp 1px borders (`outline-variant`) paired with subtle tonal elevation (`surface` -> `surface-container-low` -> `surface-container`) in both light and dark modes, keeping visual hierarchy clear without heavy drop shadows.

## Shapes

Soft modern corners derived from `style.css`: `8px` for badges and small controls, `10px` (`DEFAULT`) for buttons and inputs, `16px` (`lg`) for cards and quiz containers, and `full` (`9999px`) for pills and progress bars.

```yaml
rounded:
  none: 0px
  sm: 8px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

State transitions (hover, option selection, checkbox completion) respond in `150ms` (`ease-out`), while progress bars and panel transitions animate smoothly over `250ms`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Warm, encouraging, and student-friendly.
- **Capitalisation:** Sentence case for headings and quiz options; uppercase monospace for skill codes (`WEB`, `AI / ML`, `UI / UX`, `DATA`, `MKTG`, `COMM`).
- **Action labels:** Clear verb-led outcomes (`Discover my skills`, `Open learning path`, `See skill matches`, `Retake quiz`).

## Components

- `components/button.html` — `button-primary`, `button-secondary`, `button-primary-disabled`, `button-icon`, `button-with-icon`
- `components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- `components/badge.html` — `badge-numeric`, `badge-status`, `badge-dot`
- `components/checkbox.html` — `checkbox-standard`, `checkbox-checked`, `checkbox-group`
- `components/select.html` — `select-native`, `select-custom`
