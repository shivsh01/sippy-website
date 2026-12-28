# Sippy website

The landing page for [Sippy](https://github.com/shivsh01/sippy), the Windows desktop
companion that reminds you to drink water.

```sh
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

- `/download` always redirects to the newest installer. It reads `latest.yml` from the
  app's GitHub releases once an hour, so a new release needs no change here.
- Colours are in `src/app/globals.css`. White text on the orange (`ember`) is only
  readable when it is large and bold, so smaller buttons use `copper`.
- `src/components/Reminder.tsx` is the working reminder. The opening screen (`Desktop.tsx`)
  and the "Try it" section (`TryIt.tsx`) both use it.
- `src/app/page.tsx` puts the sections in order. Each section is one file in
  `src/components`.
- Phones get a "Send link to my PC" button, because they cannot run the installer.
- The page describes the app, so check these after an app change: `Features.tsx`,
  `Faq.tsx`, `Privacy.tsx` and `InstallSteps.tsx`.
- `src/app/opengraph-image.png` is the picture shown when the link is shared.
- Motion: `WaterLayer.tsx` draws the loose drops, `ScrollEffects.tsx` tells the styles what is
  in view, and the movements themselves are in `globals.css`. Give anything that moves by
  itself the class `flow`, so that the button in the header can stop it. Visitors who ask
  their system for less motion see a still page.
