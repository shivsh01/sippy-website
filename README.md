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
