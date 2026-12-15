# Design

## Context

See proposal.md for motivation and specs/quiz-question-display/spec.md for the behavior contract. `src/main.ts` currently owns the current question index and selected option as module variables, renders the question and feedback, and advances only on a button click. Question data is imported from `src/data/questions.json` and typed in `src/quiz/types.ts`.

## Goals / Non-Goals

**Goals:**

- Keep quiz progression and answer bookkeeping in a focused state module while `main.ts` renders the state.
- Give each question one timer lifecycle and one feedback/advance lifecycle, including timeout handling.
- Make the current question, score, and finished status available to the renderer and future results UI.

**Non-Goals:**

- Building the results or restart screen.
- Introducing dependencies or changing question data format.

## Decisions

- Add `src/quiz/state.ts` as the owner of current question index, selected answer, correct-answer count, and finished status. Keep it independent of DOM rendering so `main.ts` can read state and render it. This keeps rendering from becoming the source of truth; retaining the variables in `main.ts` would preserve the coupling the refactor is intended to remove.
- Keep timer and feedback scheduling in the view orchestration in `main.ts`, using the state module to guard answer submission and advancement. This keeps browser timer and DOM concerns out of quiz state. A timer per state object would couple domain state to browser APIs without a need in the current single-view app.
- Start a fresh 15-second interval when a question renders. Stop and clear it on answer or timeout; after either outcome, show feedback for two seconds, then advance if another question exists. On the final outcome, retain the final question feedback and mark quiz state finished rather than advancing to an unrequested results view.
- Represent timeout as no selected option while recording the outcome as incorrect. Render the shared incorrect feedback and identify the correct option; the option list remains disabled after either outcome.

## Risks / Trade-offs

- [Repeated renders could accidentally start duplicate intervals] → Keep one active timer handle and clear it before starting a timer for a new question or completing an answer.
- [A delayed callback could act on a question after it changed] → Guard timeout and feedback callbacks against the current question and whether an outcome has already been recorded.
- [A timer interval can drift under a busy browser] → Derive displayed seconds from an elapsed-time deadline rather than counting interval ticks; the interval only refreshes the display.

## Migration Plan

No persisted data or external interfaces need migration. Move the existing state variables behind the new module, then wire rendering and event handling to it as part of the change. Rollback consists of reverting the source changes; no data cleanup is needed.
