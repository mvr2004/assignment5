# Quiz Relâmpago

A small static quiz app built with Vite and TypeScript. The app has no backend; Netlify builds it with `npm run build` and publishes the generated `dist/` directory, as configured in `netlify.toml`.

## Run locally

```sh
npm install
npm run dev
```

## Build for deployment

```sh
npm run build
```

The production files are written to `dist/`.

## Shared question data

Quiz content lives in `src/data/questions.json`. Each question has a unique `id`, a `question` string, three or four `options` with IDs and display text, and a `correctOptionId` that points to one of those option IDs. The shared TypeScript types are in `src/quiz/types.ts`. Keep user-facing quiz copy in European Portuguese.

## Team ownership

- **Core foundation:** Vite/TypeScript setup, Netlify build configuration, shared question dataset and types, and this README.
- **Question interaction:** question display and answer interaction, using the shared data contract and coordinating the quiz state flow.
- **Results and presentation:** results/restart experience and responsive visual presentation.

Keep feature work in separate OpenSpec changes and build against the shared question contract before adding feature-specific modules.
