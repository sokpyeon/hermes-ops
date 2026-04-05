# HERMES OPS — Design Tokens (COSMIC Theme)

## Color Palette — LOCKED

### Base
- Background primary: `#040d1a` (deep navy, almost black)
- Background secondary: `#071224` 
- Surface/card: `#0d1f3c`
- Surface elevated: `#112447`
- Border subtle: `#1a2f50`
- Border active: `#1e4080`

### Text
- Primary: `#f0f6ff` (crisp white with a hint of blue — not pure white)
- Secondary: `#8aa4c8` (muted blue-grey)
- Tertiary: `#4d6a8a`
- Disabled: `#2d4060`

### Accent — Electric Blue (COSMIC signature)
- Primary accent: `#2d7ff9` (electric blue — the COSMIC signal)
- Accent bright: `#4d9fff`
- Accent muted: `#1a4d99`
- Accent glow: `rgba(45, 127, 249, 0.15)`

### Semantic States
- Critical/danger: `#e84040` (sharp red — no orange)
- Warning: `#e8a020` (amber — restrained)
- Success/positive: `#20c472` (clean green)
- Monitor: `#2d7ff9` (blue — same as accent, "watch closely")
- Neutral: `#4d6a8a`

### Score Color Scale
- 0-39 (Stable/Low): `#20c472`
- 40-59 (Watch/Moderate): `#e8a020`
- 60-74 (Vulnerable/High): `#f97316`
- 75-89 (High Risk/Severe): `#e84040`
- 90-100 (Critical): `#ff1a1a` with subtle glow

## Typography
- Font: Inter (system fallback: -apple-system, sans-serif)
- Mono: JetBrains Mono or Fira Code (for scores, hashes, audit trails)
- Section labels: uppercase, 10-11px, letter-spacing: 0.08em, color: tertiary
- Body: 13-14px tight, color: secondary
- Headers: 16-20px, color: primary, font-weight: 600

## Spacing
- Dense. This is operator software, not a consumer app.
- Card padding: 16px
- Row height: 44px (table rows)
- Section gap: 24px
- Panel gap: 16px

## Design Principles
1. Deep navy base — feels like space, not a cave
2. White text is HOPEFUL — clarity, precision, signal cutting through noise
3. Blue accent is COSMIC — this is COSMIC-derived intelligence
4. Red/amber only for genuine urgency — don't cry wolf
5. NO gradients on backgrounds (subtle gradients on accent elements ok)
6. NO rounded cards > 8px radius (8px max — serious, not bubbly)
7. NO shadows (use borders instead — flat, disciplined)
8. Subtle blue glow on active/hover states (accent-glow)
9. Score chips: solid background, white number, colored border or bg
10. The product should feel: Bloomberg discipline + COSMIC intelligence + human clarity

## Tailwind Config Extensions
```js
colors: {
  hermes: {
    'bg-primary': '#040d1a',
    'bg-secondary': '#071224',
    'surface': '#0d1f3c',
    'surface-elevated': '#112447',
    'border': '#1a2f50',
    'border-active': '#1e4080',
    'text-primary': '#f0f6ff',
    'text-secondary': '#8aa4c8',
    'text-tertiary': '#4d6a8a',
    'accent': '#2d7ff9',
    'accent-bright': '#4d9fff',
    'accent-muted': '#1a4d99',
    'critical': '#e84040',
    'warning': '#e8a020',
    'success': '#20c472',
  }
}
```
