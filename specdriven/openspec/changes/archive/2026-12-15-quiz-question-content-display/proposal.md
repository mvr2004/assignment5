# Proposal

## Why

The existing Vite scaffold loads the quiz dataset but only displays a placeholder. This change gives the Quiz Relâmpago a usable question view so learners can read each question, choose an answer, and see immediate feedback.

## What Changes

- Present one multiple-choice question at a time from the existing JSON dataset.
- Keep at least eight questions, with three or four options per question and valid answer IDs.
- Show immediate correct/incorrect feedback after an option is selected.
- Style the question experience for mobile and desktop.

## Capabilities

### New Capabilities

- `quiz-question-display`: Loading and presenting quiz questions, accepting a choice, and displaying answer feedback.

### Modified Capabilities

None.

## Impact

The feature uses the existing `src/data/questions.json` and `src/quiz/types.ts`, replaces the placeholder in `src/main.ts`, and updates `src/styles/main.css`. No new dependencies or backend services are required.
