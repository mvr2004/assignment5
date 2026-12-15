# Tasks

## 1. Shared state reset

- [x] 1.1 Add `resetQuiz()` to the existing state module; verify it restores the question index, selected answer, answered flag, correct-answer count, and finished flag without changing answer evaluation or timer duration.

## 2. Results view

- [x] 2.1 Replace the final-question completion note with results showing correct answers out of total; verify it appears after a final answer and after a final timeout.

## 3. Restart and responsive integration

- [x] 3.1 Connect the restart button to `resetQuiz()`; verify pending countdown and feedback timers are cleared, the first question returns, score resets, and a fresh 15-second timer starts.
- [x] 3.2 Style the results view within the existing app shell; verify the score and restart button remain legible and usable at narrow and wide viewport sizes.

Validation note: the wide results screen was visually confirmed in the Codex hidden preview. For the narrow breakpoint, the responsive CSS was checked: the app shell remains fluid down to 320px, the result score uses a clamped font size, and the restart button fills the available card width. The in-app preview did not expose a viewport override for a narrow screenshot.
