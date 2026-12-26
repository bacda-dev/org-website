# BACDA — Visual Style Guide (v2)

> **System name:** Concert-Hall Glass (v2, approved 2026-12-26). It evolves
> v1 "Kinetic Editorial / Concert-Hall Noir".
> **Mood:** a dark concert hall. Frosted, ink-tinted glass floats over warm
> amber stage light and dance photography. It should read like a concert
> program behind glass, not a startup landing page.

This document is the source of truth for color, typography, glass materials
and the editorial hierarchy (eyebrows, display, body, mono labels). Values
come from `tailwind.config.ts` and `app/globals.css`. If you change either
file, update the matching section here.

---

## 1. Brand voice

- **Single dark theme, no toggle.** The public site always renders on ink
  `#0B0B0E`, with `color-scheme: dark`. There is no light mode and no theme
  switch.
- **Glass over light.** Panels are frosted, ink-tinted glass. Behind them, a
  CSS-only `AmbientField` (soft amber and gold light) gives the glass
  something warm to refract, the way an iOS wallpaper does.
- **Editorial restraint.** Type still does the heavy lifting: weight,
  tracking, hairlines and grain. Glass is a frame, not decoration.
- **No calligraphic italics on display headings.** Use upright Fraunces at
  weight 500. Italic is only for inline emphasis.
- **Admin is out of scope for glass.** The admin shell shares the color and
  type tokens but uses no glass materials.

---

## 2. Color palette

From `tailwind.config.ts → theme.extend.colors`.

### Surfaces

| Role            | Token      | Hex       | Notes |
|-----------------|------------|-----------|-------|
| Primary ground  | `ink`      | `#0B0B0E` | Page background, and the glass tint color. |
| Surface lift    | `ink-50`   | `#16161A` | Opaque fallback for glass when blur or transparency is unavailable. |
| Surface 2       | `ink-100`  | `#1C1C21` | Image placeholders. |
| Surface 3       | `ink-200`  | `#262529` | Borders in admin contexts. |
| Text            | `cream`    | `#F5F0E6` | Primary text on ink and on glass. |

### Accent

| Role                    | Token          | Hex       | Notes |
|-------------------------|----------------|-----------|-------|
| Accent / CTA fill       | `amber` (alias `burgundy`) | `#E08D2F` | Logo mid-tone. Used for CTA fills, icons and large text. |
| Accent active           | `amber-dark`   | `#C27017` | Hover and pressed state of amber fills. |
| **Amber text on glass** | `amber-light`  | `#F3B26B` | **New in v2.** Use it for small amber text (eyebrows, dates) on glass or photos. About 9:1 on the glass floor. |
| Decorative gold         | `gold`         | `#F4B860` | Ambient light and logo glow only. Never body text. |

> `burgundy` is a historical token name kept as an alias of `amber` so
> existing references still resolve. New code should use `amber-*`.

### Functional

`muted #8A8680` · `error #EF4444` · `success #22C55E` · `ring #E08D2F`.

---

## 3. Typography

| Role    | Family             | CSS var              | Weights            |
|---------|--------------------|----------------------|--------------------|
| Display | **Fraunces**       | `--font-fraunces`    | 300–700, plus italic |
| Body    | **Inter Tight**    | `--font-inter-tight` | 400–700            |
| Mono    | **JetBrains Mono** | `--font-jetbrains`   | 400, 500           |

**Never use** Inter (use Inter Tight), Roboto, Poppins, Montserrat, Arial,
SF Pro or `system-ui` as the primary face. The Apple feel comes from weight,
tracking and glass, not from the typeface.

### Display scale (unchanged from v1)

| Class         | Size (clamp)                                 | Line height | Tracking   |
|---------------|----------------------------------------------|-------------|------------|
| `display-2xl` | `clamp(3rem, 2.5rem + 4vw, 6rem)`            | 0.96        | -0.04em    |
| `display-xl`  | `clamp(2.5rem, 2rem + 3vw, 5rem)`            | 0.98        | -0.035em   |
| `display-lg`  | `clamp(2.125rem, 1.75rem + 2.25vw, 3.75rem)` | 1.02        | -0.03em    |
| `display-md`  | `clamp(1.75rem, 1.45rem + 1.5vw, 2.75rem)`   | 1.08        | -0.025em   |
| `display-sm`  | `clamp(1.375rem, 1.15rem + 1vw, 2rem)`       | 1.18        | -0.02em    |

### Eyebrows and labels

| Class                  | Definition |
|------------------------|------------|
| `.label-eyebrow`       | mono, 0.72rem, uppercase, tracking 0.28em, `amber-light` |
| `.label-eyebrow-muted` | same, `cream/75` |
| `.label-index`         | mono, 0.7rem, uppercase, tracking 0.3em, `cream/70` |

---

## 4. Contrast floors (non-negotiable)

Worst case: pure white showing through glass. These are the minimum ink tint
alphas for cream text:

| Target                              | Minimum tint | Material |
|-------------------------------------|--------------|----------|
| 3:1 (large text ≥ 24px or 19px bold)| 0.48         | `glass-thin` (0.45) only over flat ink |
| 4.5:1 (body, AA)                    | 0.60         | `glass` = **0.62** |
| 7:1 (AAA)                           | 0.72         | `glass-strong` = **0.78** |
| Amber `#E08D2F` small text          | 0.82         | So use `amber-light` or cream for small text on glass |

Rules:
1. Body text only on `glass` or `glass-strong`.
2. Over photos, text panels use `glass-strong` plus a bottom scrim.
3. `glass-thin` only for large text, icons, or over flat ink.
4. Opacity floors: **`cream/75` on glass, `cream/60` on pure ink.** Never use
   `cream/40` or `cream/45` for text.

---

## 5. Glass materials

Defined in `app/globals.css` (`@layer components`).

| Class          | Use | Tint alpha | Blur / saturate | Border |
|----------------|-----|------------|-----------------|--------|
| `.glass-thin`  | chips and badges over flat ink | 0.45 | 12px / 150% | cream 10% |
| `.glass`       | cards, panels, nav pill | 0.62 | 24px / 170% (mobile 18px) | cream 14% |
| `.glass-strong`| text panels over photos, menus, dialogs | 0.78 | 28px / 180% (mobile 20px) | cream 16% |
| `.glass-static`| tiles inside grids and carousels | 0.62 | **none** | cream 12% |
| `.glass-amber` | primary CTA (tinted glass button) | amber 0.88 fill | none | amber-light 40% |

All glass gets a **specular hairline**: `inset 0 1px 0 rgb(255 255 255 / .16)`
at the top edge and `inset 0 -1px 0 rgb(0 0 0 / .25)` at the bottom, plus the
`shadow-glass` drop shadow. `.glass-interactive` adds a soft radial highlight
that follows the pointer through `--mx` / `--my` (set by
`lib/hooks/use-specular.ts`, desktop fine pointers only, off under reduced
motion).

### Fallbacks and user settings

- `@supports not (backdrop-filter)`: near-opaque `ink-50` (0.94).
- `prefers-reduced-transparency: reduce`: fully opaque, no blur.
- `prefers-contrast: more`: tint 0.92, border cream 45%.
- `forced-colors: active`: `Canvas` background, `CanvasText` border, no shadows.
- Mobile (< 768px): blur is capped (18px regular, 20px strong).

### Performance guardrails

- At most **2 live backdrop-filter layers** in the mobile viewport at rest
  (nav plus one panel), at most 4 on desktop.
- **No backdrop-filter inside grids or carousels** (photo wall, event grid,
  gallery, video grid). Use `.glass-static`.
- Never animate blur. Animate only `transform` and `opacity`.
- Glass panels use `isolation: isolate`.

---

## 6. Radius

| Surface | Radius |
|---------|--------|
| Glass small (chips, inputs) | `rounded-glass-sm` 12px |
| Glass regular (cards) | `rounded-glass` 20px |
| Glass large (hero cards, slabs) | `rounded-glass-lg` 28px |
| Pills and buttons | `rounded-full` |
| **Photos and posters** | **2–4px** (`rounded-sm` / `rounded`). The editorial program corner survives inside glass frames. |

---

## 7. Ground and texture

- **AmbientField** (`components/site/ambient-field.tsx`): CSS-only radial
  light fields in amber `#E08D2F` and gold `#F4B860` at 6–14% opacity. No
  images, no JS. Variants: `hero`, `warm`, `gold`, `cool`.
- **Grain**: `.grain` overlay at 5% opacity.
- **Hairlines**: `.hairline`, `.hairline-amber`.

---

## 8. Motion

- Curve: `out-expo` `cubic-bezier(0.22, 1, 0.36, 1)`.
- Glass hover: lift −2px, border +4%, 240ms.
- Nav: a full-width transparent bar over the hero condenses into a floating
  centered glass pill after 40px of scroll (transform, radius and background
  alpha only; blur is never animated).
- Section reveal: 12px rise, once. Content is always visible without JS.
- No infinite animations on content (WCAG 2.2.2). The anniversary badge does
  not pulse.
- `prefers-reduced-motion`: no transforms or pointer tracking.

---

## 9. Don'ts

- Don't introduce new colors. `amber-light #F3B26B` is the only approved v2
  addition; derive other states with opacity.
- Don't use italic Fraunces on display headings.
- Don't use system fonts for headings or body.
- **Gloss:** specular **hairline** highlights are allowed (≤ 18% white, a
  1px top edge plus a soft radial on interactive glass). No full-surface
  gloss, no rainbow refraction, no SVG displacement filters.
- Don't put `backdrop-filter` inside grids or carousels.
- Don't ship inline `style={}` for static styling. Only dynamic CSS custom
  properties are allowed (CLAUDE.md non-negotiable 6).
- Don't round photos and posters like glass. Keep 2–4px corners.
- Don't apply glass to admin pages.

---

## 10. Cheat sheet

```
ink           #0B0B0E   ground + glass tint
ink-50        #16161A   opaque glass fallback
cream         #F5F0E6   text
amber         #E08D2F   CTA fill, icons, large text   (alias: burgundy)
amber-dark    #C27017   hover
amber-light   #F3B26B   small amber text on glass
gold          #F4B860   decorative light only

.glass-thin   0.45 / 12px      chips over ink
.glass        0.62 / 24px      cards, nav pill
.glass-strong 0.78 / 28px      text over photos, menus
.glass-static 0.62 / no blur   grid + carousel tiles
.glass-amber  amber 0.88       primary CTA

rounded-glass-sm 12px · rounded-glass 20px · rounded-glass-lg 28px · photos 2–4px
text floors: cream/75 on glass · cream/60 on ink
```

---

_Last updated: 2026-12-26 (v2 Concert-Hall Glass). Update this file alongside
any change to `tailwind.config.ts` or `app/globals.css`._
