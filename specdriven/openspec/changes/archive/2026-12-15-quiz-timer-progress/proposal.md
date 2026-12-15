# Proposal

## Why

Quiz Relâmpago currently has no per-question time limit, visible progress, or score state for the question flow. Adding these makes the quiz feel timed and gives the later results screen reliable completion and scoring data.

## What Changes

- Move current question, selected answer, correct-answer count, and finished state into `src/quiz/state.ts`; keep `main.ts` responsible for rendering, with no behavior change from the refactor alone.
- Add a 15-second countdown for each question. A timeout is recorded as a wrong answer, displays the existing incorrect feedback with the correct option, and advances automatically after the feedback interval.
- Show question progress (for example, “Pergunta 3 de 8”) and the current correct-answer count.
- Expose a clear finished state when the last question is answered or times out, for a later results screen to consume.
- Modify the existing continue behavior: replace the “Próxima pergunta” button with automatic advance after feedback.
- Results and restart screens remain out of scope.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `quiz-question-display`: define timed questions, timeout feedback and advance, visible progress and score, and quiz completion; update the existing post-answer continuation requirement for automatic advance.

## Impact

- Affects `src/main.ts` and introduces `src/quiz/state.ts`; uses the existing question data and display capability.
- No new dependencies or external APIs are required.
- The completion state is available to future results UI, which is not part of this change.
