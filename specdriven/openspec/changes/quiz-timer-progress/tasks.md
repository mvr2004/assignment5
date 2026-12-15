# Tasks

## 1. Quiz state ownership

- [ ] 1.1 Add `src/quiz/state.ts` to own current question, selected answer, correct-answer count, and finished status; verify `main.ts` reads and updates this state rather than keeping duplicate quiz state variables.
- [ ] 1.2 Refactor `main.ts` to render from quiz state while preserving the current question and answer feedback behavior before adding timer behavior; verify the initial question and answer selection still render as before.

## 2. Timed answer lifecycle

- [ ] 2.1 Add a per-question 15-second countdown with one active timer, stopping it on answer or timeout; verify each newly active question displays a fresh countdown and the timer cannot submit a second outcome.
- [ ] 2.2 Route timeout through incorrect feedback, preserve the correct option highlight, and update the correct-answer count only for correct answers; verify wrong answers and timeouts leave the count unchanged.
- [ ] 2.3 Replace the continue button with a two-second feedback interval followed by automatic advance, marking the state finished after the final feedback; verify ordinary answers and timeouts both advance and the final outcome exposes finished status and score without showing results or restart UI.

## 3. Progress and integration

- [ ] 3.1 Render “Pergunta N de T” and the correct-answer count from quiz state; verify both values update as questions are answered or timed out.
- [ ] 3.2 Build the application with `npm run build` and inspect the complete quiz flow to verify countdown, feedback, progress, score, and final finished state work together.
