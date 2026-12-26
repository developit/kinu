# Theming and tokens

Kinu defines defaults in the CSS `tokens` layer. Load application CSS after `kinu/style.css`. Unlayered overrides can set tokens on the root or a subtree. Colors are space-separated HSL channels.

```css
.workspace {
  --k-primary: 221 83% 46%;
  --k-primary-hover: 221 83% 38%;
  --k-primary-foreground: 0 0% 100%;
  --k-radius: 0.625rem;
  background: hsl(var(--k-background));
  color: hsl(var(--k-foreground));
}

.workspace [k="button"][variant="outline"] {
  border-color: hsl(var(--k-primary));
}
```

## Scheme, theme and density

- The root follows the OS color preference by default. Set `data-color-scheme="dark"` or `data-color-scheme="light"` to override it. Remove the attribute to follow the OS again.
- For the bundled Claw theme, import `kinu/themes/claw.css` after the base stylesheet and set `data-theme="claw"` on html. Choose its color scheme separately.
- Set `data-kinu-density` on html to `sm`, `md` or `lg` for an explicit size scale. Leave it unset for adaptive density.

## Motion

Override `--k-ease` for a custom timing curve. Respect `prefers-reduced-motion` in additional animations.
