# Groway landing page (React + Vite + three.js)

```
npm install
npm run dev      # http://localhost:5173
npm run build    # ready site in dist/ — upload that folder to any hosting
```

- `src/config.js` — phone, Telegram, sample prices, plants per m², app switch names.
- `src/sections.jsx` — page text: hero, build steps, night, features, contact, footer.
- `src/PhoneApp.jsx` — the app-style control panel.
- `src/Configurator.jsx` — size / crop / package and the estimate.
- `src/scene.js` — the 3D greenhouse (loaded as a separate chunk after the text).
- `src/App.jsx` — state and the single animation loop that ties them together.
