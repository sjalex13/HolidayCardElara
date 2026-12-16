# Beyond Where I Began

An interactive holiday card built with React, TypeScript, Tailwind CSS, and Motion.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

### Deploy on Vercel

Import the GitHub repository from the [Vercel dashboard](https://vercel.com/new). Use the **Vite** framework preset with the repository root, `npm run build` as the build command, and `dist` as the output directory. The bundled film works with the default configuration.

Use the production HTTPS URL for the QR code and sharing. For another static host, deploy the contents of `dist/`.

## Connect the media

The ten illustrations and holiday film are bundled. The bundled film offers WebM with Opus audio and an MP4 fallback with AAC audio. Captions and ambient sound support optional source files. The ambient toggle appears when an ambient source is configured and starts off.

To use different media, put the files in `public/media/`, copy `.env.example` to `.env.local`, set the paths, and build again. Values can also be HTTPS URLs. Remote media and caption hosts should allow cross-origin requests from the card’s origin, and the video host should support byte ranges for seeking. MP4 with H.264/AAC and English WebVTT captions are suitable defaults.

[src/content.ts](src/content.ts) holds the artwork mapping, greeting, media configuration, and calendar content. Each calendar year has one painting and twelve monthly reflections in January-to-December order. Add another entry under `calendars` to enable the year selector.
