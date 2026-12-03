# DEVPOOL: Sound of Combat

Official launch hub frontend, built with React and Vite.

## Run locally

```sh
npm install
npm run dev
```

`npm run build` creates the production `dist` directory. `npm run preview` serves that build.

## Update content

Edit `src/content.js` for YouTube cutscenes, fighter descriptions and cinematic gallery entries. Local artwork lives in `public/assets`. Layout and launch platform details live in `src/main.jsx`; styles in `src/styles.css`.

Current artwork, fighter portraits, cutscene IDs, release target and platform statuses were sourced from https://dev-404.com/game on December 3, 2026. Gallery images are presented as cinematic artwork, not gameplay screenshots. The site embeds official YouTube videos using youtube-nocookie.com only after a play interaction; YouTube thumbnails load from i.ytimg.com. Google Fonts supplies Barlow fonts with local fallbacks.

## Launch handoff

- Replace the development-follow CTA with confirmed wishlist or purchase URLs when store listings are available.
- Add approved gameplay footage and actual in-game screenshots when supplied.
- Confirm release timing, platform approvals, legal copy and final branding before a public launch.
- No email collection, checkout, analytics or backend is configured. Follow buttons link to the official DEV Studios YouTube channel.
- `.openai/hosting.json` configures the private Sites review deployment; the Vite production output can also be deployed to any static host.
