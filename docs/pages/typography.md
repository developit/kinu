# Typography

The shared `kinu/style.css` stylesheet includes heading weights, paragraph margins and list spacing. Use semantic headings in document order. Wrap long-form content in Prose for richer article styles.

```tsx
import {Prose} from 'kinu';

<Prose>
  <h1>Release notes</h1>
  <p style={{color: 'hsl(var(--k-muted-foreground))'}}>Updated today</p>
</Prose>
```
