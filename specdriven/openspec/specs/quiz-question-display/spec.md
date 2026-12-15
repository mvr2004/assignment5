# quiz-question-display Specification

## Purpose

Defines the learner-facing question experience for Quiz Relâmpago, including valid question content, one active question at a time, answer feedback, and responsive presentation.

## Requirements

### Requirement: Quiz question set
The system MUST provide at least eight multiple-choice questions, each with three or four options and one correct option identified by an option ID present in that question.

#### Scenario: Question data is available
- **WHEN** the quiz question view is loaded
- **THEN** the system has at least eight questions available
- **AND** every question has three or four options and a valid correct option ID

### Requirement: One active question
The system MUST show one question and its options at a time. After an answer is submitted, the learner MUST be able to continue to the next question without showing multiple questions together.

#### Scenario: Move through the question set
- **WHEN** the learner opens the quiz or continues after answering
- **THEN** the system shows exactly one current question and its options

### Requirement: Immediate answer feedback
The system MUST indicate whether the selected option is correct or incorrect immediately after the learner answers.

#### Scenario: Correct answer
- **WHEN** the learner selects the correct option
- **THEN** the system indicates that the answer is correct
- **AND** prevents a second answer from replacing the submitted answer

#### Scenario: Incorrect answer
- **WHEN** the learner selects an incorrect option
- **THEN** the system indicates that the answer is incorrect
- **AND** identifies the correct option

### Requirement: Responsive question presentation
The question and answer controls MUST remain legible and usable on mobile and desktop screens.

#### Scenario: Narrow viewport
- **WHEN** the learner views a question on a narrow mobile screen
- **THEN** the question and all options remain visible and usable without horizontal scrolling
