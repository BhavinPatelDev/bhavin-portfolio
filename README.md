# Bhavin Kachhadiya, DevOps portfolio

Next.js (App Router), TypeScript and three.js.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

To try it on a phone, connect to the same Wi-Fi and open `http://<your-computer-ip>:3000` after `npm run build && npm start`.

## Change it

- **Text, projects, skills, Kubo's answers:** `lib/content.ts`
- **Colours and layout:** `app/globals.css` (phone rules are in the `max-width:820px` block)
- **Robot:** `lib/kubo.ts`
- **Particle shapes:** `components/Background.tsx`
- **App name and icons:** `app/manifest.ts`, `public/icon-*.png`, `app/icon.svg`, `app/apple-icon.png`

`index.html` is the earlier single-file version. The Next.js app does not use it.
