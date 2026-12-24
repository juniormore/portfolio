# junior moremong, portfolio

Next.js, plain CSS, no animation or 3D libraries.

- `app/lib/content.ts` holds every project, role, certificate and date. Edit it there.
- `app/lib/field.ts` draws the strings and their five arrangements, one per section.
- `app/lib/sound.ts` and `app/lib/piano.ts` make the sound. It stays off until someone turns it on or plays the piano roll.
- `app/globals.css` holds the colours, type and layout. Each section's lighting is at the top.

```bash
npm install
npm run dev
```

Visitors who ask for reduced motion get still strings and no animation.
