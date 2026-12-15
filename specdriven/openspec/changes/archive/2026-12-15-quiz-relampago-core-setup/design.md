# Design

## Context

See [proposal.md](proposal.md) for motivation. The workspace currently contains only OpenSpec configuration, so this design establishes the initial project conventions. The app is a static single-page app with no backend and will be deployed on Netlify. Three teammates have two hours each.

## Goals / Non-Goals

**Goals:**
- Give all feature work one small, stable source layout and shared TypeScript contracts.
- Keep quiz content in JSON and provide a high-level state flow for integration.
- Make boundaries clear enough for three independent two-hour work areas.

**Non-Goals:**
- Define the detailed requirements or implementation of the quiz features; each teammate will capture their feature in a separate change.
- Add a backend, persistence, routing framework, or component framework.
- Implement the app in this change.

## Decisions

### Use Vite with vanilla TypeScript

Use Vite to serve and build the static app, with TypeScript and browser APIs for the application. This keeps the initial setup small and gives the team type-checked shared contracts. A UI framework was considered but is unnecessary for the agreed small single-page scope; a custom build setup would add configuration work. Netlify can deploy Vite's static build output.

### Establish a small source layout

```text
index.html
src/
  main.ts
  data/
    questions.json
  quiz/
    types.ts
  styles/
    main.css
README.md
netlify.toml
```

`main.ts` is the app entry point and loads the question data. `questions.json` owns quiz content. `types.ts` owns the shared question and option types. `main.css` is the shared stylesheet entry point. The feature changes can add `state.ts`, rendering modules, and additional styles in their areas while preserving the shared question contract.

### Use a stable JSON question contract

`questions.json` is an array containing at least eight questions. Each question has a unique string `id`, a `question` string, an `options` array with three or four entries, and a `correctOptionId` referring to one option ID. Each option has a unique-in-question string `id` and a `text` string. Keep all user-facing copy in European Portuguese. This gives the interaction code a stable way to display choices and identify the answer without relying on array positions.

```json
{
  "id": "q1",
  "question": "Qual é a capital de Portugal?",
  "options": [
    { "id": "a", "text": "Lisboa" },
    { "id": "b", "text": "Porto" },
    { "id": "c", "text": "Coimbra" }
  ],
  "correctOptionId": "a"
}
```

### Keep the shared quiz state explicit

The shared state flow is a coordination contract for the feature changes. The teammate implementing question interaction owns its concrete state representation and transitions, with the other feature code integrating through that decision rather than creating a competing source of truth.

```text
Ready --> Question --> Feedback --> Question
                         |             |
                         +-----------> Results --> Ready
```

A timeout transitions through feedback as an incorrect answer. Detailed timing, feedback, and screen behavior remain for the feature changes to specify.

### Split ownership by bounded area

- **Requesting teammate (2 hours):** create the Vite/TypeScript scaffold and Netlify build setup, add the eight-question JSON dataset and shared question types, load the data from the app entry point, and document setup and ownership in the README.
- **Teammate 2 (2 hours):** own the question interaction area against the shared data and state contracts.
- **Teammate 3 (2 hours):** own the results/restart area and shared visual/responsive presentation.

Each teammate will define their own feature requirements in a separate change. Agree on the shared contract before parallel implementation; integrate through `state.ts` and the rendering boundary.

## Risks / Trade-offs

- [Three two-hour slices may be tight if boundaries shift] → Keep the scaffold small and treat the JSON and state types as the integration contract.
- [Vanilla TypeScript leaves screen composition conventions to the team] → Keep rendering behind the shared rendering boundary and settle detailed feature behavior in the separate specs.
- [A JSON typo or invalid answer reference can break a session] → Keep the file shape uniform and verify the dataset against the shared types and minimum content rules during the foundation task.

## Migration Plan

Not applicable: this is a new static app with no existing deployment or data to migrate. The implementation can build into Vite's static output and configure Netlify to publish that directory.
