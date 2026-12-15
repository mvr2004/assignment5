# Design

## Context

See [proposal.md](proposal.md) for motivation. The current app already renders one question at a time with feedback, a 15-second timer, progress, a correct-answer counter, and a finished state. When the last question ends, `src/main.ts` shows a completion note on that question; it does not yet show a results view or restart action. `src/quiz/state.ts` owns the quiz fields, while `src/main.ts` owns the countdown and feedback timers.

## Goals / Non-Goals

**Goals:**
- Render final results from the existing quiz completion state.
- Restart the quiz and timer through one coordinated reset flow.
- Keep the presentation responsive within the current Vite app and stylesheet.

**Non-Goals:**
- Reimplement question progress, answer evaluation, score calculation, feedback, or the timer duration.
- Add a separate quiz state machine, backend, persistence, framework, or dependency.
- Define the Vibe Coding flashcards implementation in this change.

## Decisions

### Use the existing completion state for results

Use `quizState.finished` as the results trigger, `quizState.correctAnswerCount` as the score, and `questions.length` as the total. These values already represent the single quiz session; introducing a parallel results model could make the summary diverge from the interaction state.

### Keep the existing progress indicator and add a focused results view

Leave the existing `Pergunta N de T` indicator unchanged. At completion, replace the final-question completion note with the recorded correct-answer count out of the total and a clearly labelled `Recomeçar` button. A separate chart or score model is unnecessary for this scope.

### Reuse the current app shell and styles

Add only the presentation needed for the progress label and results view, using the existing app shell and CSS entry point. Keep the new elements responsive and avoid adding a UI dependency. A new component framework or a broad redesign of the shared visual system was considered and rejected as outside this feature's scope.

### Reset state and timers together

Add a `resetQuiz()` operation in `src/quiz/state.ts` to restore `currentQuestionIndex`, `selectedOptionId`, `hasAnswered`, `correctAnswerCount`, and `finished` to their initial values. The restart handler in `src/main.ts` first stops the countdown and clears any pending feedback timeout, then calls `resetQuiz()` and renders the first question. Rendering the first question starts a fresh 15-second timer. Keeping the reset beside the existing `quizState` makes that module the single state owner; the renderer will not mutate these fields independently.

## Risks / Trade-offs

- [A pending feedback callback or countdown could fire after restart] → Stop the countdown and clear the feedback timeout before resetting state and rendering the first question.
- [Responsive result styling could conflict with the shared visual work] → Scope styles to this feature's elements and reuse the existing shell rather than changing global tokens or layout.

## Migration Plan

No migration is required. This feature adds user-facing session presentation to the existing static app and introduces no stored data or deployment dependency.
