CTA and action button for Huella Local interfaces. Use for primary actions (form submits, plan navigation), links (pass `href`), and contextual secondary actions. The reference is the Hero button of huellalocal.cl: 5 px radius, Montserrat 600, 1.5 px border, no shadow, no darkened colors.

```jsx
// Primary — orange fill; on hover turns white with carbón text
<Button variant="primary" href="/validar">Validar el plan aquí</Button>

// Secondary — azul outline, carbón text, on light backgrounds
<Button variant="secondary">Ver medidas</Button>

// Inverse — white outline, on azul or photos
<Button variant="inverse">Conoce más sobre nosotros</Button>

// Ghost — text only, turns naranja on hover
<Button variant="ghost" size="sm">Conoce más →</Button>

// Small disabled state
<Button variant="primary" size="sm" disabled>No disponible</Button>
```

Notable props:
- `variant`: `primary` (orange, default) · `secondary` (azul outline) · `inverse` (white outline) · `ghost` (text link). `dark` is deprecated.
- `size`: `sm` (44 px, 14 px text) · `md` (default; 48 px, 16 px text). `lg` is deprecated.
- `href`: renders as `<a>` tag instead of `<button>`
- `disabled`: mutes opacity, blocks click
