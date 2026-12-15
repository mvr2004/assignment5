# Proposal

## Why

The integrated Quiz Relâmpago already presents question progress, answer feedback, a countdown, the correct-answer counter, and a finished state. It currently leaves the learner on the last question after completion. Task A still needs a dedicated final-results view and a restart action.

## What Changes

- Show the final correct-answer score out of the total after the final answer or timeout.
- Provide a restart action that returns the quiz and its timer to a fresh session.
- Keep the existing question-progress, timer, feedback, and answer-evaluation behavior intact.
- Present the results and restart action responsively within the existing app.

## Capabilities

### New Capabilities

- `quiz-session`: Covers the final results view and restarting a completed quiz session.

### Modified Capabilities

None.

## Impact

Planning scope for final-results and restart presentation in the existing Vite/TypeScript app. It uses the quiz state and timer already present, adding a shared session reset operation without redefining question selection, answer evaluation, progress, or timer duration. No backend or runtime dependency is added.
