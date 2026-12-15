# Tasks

## 1. Shared state reset

- [ ] 1.1 Add `resetQuiz()` to the existing state module; verify it restores the question index, selected answer, answered flag, correct-answer count, and finished flag without changing answer evaluation or timer duration.

## 2. Results view

- [ ] 2.1 Replace the final-question completion note with results showing correct answers out of total; verify it appears after a final answer and after a final timeout.

## 3. Restart and responsive integration

- [ ] 3.1 Connect the restart button to `resetQuiz()`; verify pending countdown and feedback timers are cleared, the first question returns, score resets, and a fresh 15-second timer starts.
- [ ] 3.2 Style the results view within the existing app shell; verify the score and restart button remain legible and usable at narrow and wide viewport sizes.
