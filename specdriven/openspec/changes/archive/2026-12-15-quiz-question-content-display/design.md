# Design

## Context

See `proposal.md` for motivation and `specs/quiz-question-display/spec.md` for the user-visible contract. The Vite/TypeScript scaffold already imports `src/data/questions.json`, defines `QuizQuestion` and `QuestionOption`, and has a `#app` mount point.

## Goals / Non-Goals

**Goals:**
- Reuse the current data and type contracts.
- Keep the active question and submitted choice explicit in the view state.
- Keep rendering and answer feedback understandable to the teammates integrating timer, progress, and results.

**Non-Goals:**
- Implement the timer, progress indicator, score summary, or restart flow in this change.
- Add a UI framework, backend, or new runtime dependency.

## Decisions

- Use the existing `questions.json` as the source of content. Compare `correctOptionId` with the selected option's `id`; do not rely on option ordering.
- Keep the small interaction in the current app entry point: render the current question, handle option selection, and reveal a continue action after feedback. This keeps the state boundary visible for the next feature changes without adding a framework or store.
- Build question and option markup with DOM APIs and `textContent` so user-facing data is not interpolated into HTML strings.
- Use a `fieldset` and `legend` for the question, real buttons for choices, and an `aria-live` status message for feedback. Mark the correct choice and the selected incorrect choice with both text and visual state.
- Put the layout and visual system in `src/styles/main.css`. Use a flexible centered panel, high-contrast answer states, and a single-column mobile layout.

## Risks / Trade-offs

- [The next-question control overlaps with later quiz-state work] → Keep it limited to advancing the existing question index; leave progress, scoring, and completion behavior to their own change.
- [Direct DOM rendering can grow difficult as more screens are added] → Keep this slice small and hand off the active-question boundary for the results and timer work.

## Migration Plan

No migration is needed. The existing JSON and types remain the data contract. Later changes can extend the view state with timer and progress information while preserving the question and option IDs.
