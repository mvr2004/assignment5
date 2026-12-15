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
The system MUST show exactly one question and its options at a time. After an answer is submitted, the system MUST show feedback and automatically advance to the next question when one remains. It MUST never show two questions at once.

#### Scenario: Move through the question set
- **WHEN** the learner opens the quiz or the system automatically advances after feedback
- **THEN** the system shows exactly one current question and its options

#### Scenario: Automatically advance after feedback
- **WHEN** answer feedback has been visible for two seconds and another question remains
- **THEN** the system advances to that next question without requiring a button press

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

### Requirement: Per-question countdown
The system MUST start a 15-second countdown for each active question and stop the countdown when the learner submits an answer or time expires.

#### Scenario: Start a question timer
- **WHEN** a question becomes active
- **THEN** the displayed countdown starts at 15 seconds and decreases toward zero

#### Scenario: Stop timer after answer
- **WHEN** the learner submits an answer before time expires
- **THEN** the countdown stops and cannot cause a timeout for that question

### Requirement: Timeout feedback
The system MUST treat an unanswered question whose timer expires as incorrect and show the same incorrect feedback and correct option as a wrong submitted answer.

#### Scenario: Question times out
- **WHEN** the countdown reaches zero before an answer is submitted
- **THEN** the answer is counted as wrong
- **AND** incorrect feedback identifies the correct option
- **AND** the system automatically advances after the feedback interval when another question remains

### Requirement: Quiz progress indicator
The system MUST display the learner's current question number and total question count in the format “Pergunta N de T”.

#### Scenario: Show current progress
- **WHEN** a question is active
- **THEN** the progress indicator shows its one-based position and the total number of questions

### Requirement: Correct-answer counter
The system MUST display the number of questions answered correctly so far and increase it only when the learner submits a correct answer.

#### Scenario: Correct answer updates count
- **WHEN** the learner submits a correct answer
- **THEN** the correct-answer count increases by one

#### Scenario: Wrong answer or timeout does not update count
- **WHEN** the learner submits an incorrect answer or a question times out
- **THEN** the correct-answer count does not increase

### Requirement: Quiz completion state
The system MUST expose a clear finished state after the final question has received an answer or timed out, so a results screen can consume the final score and completion status.

#### Scenario: Finish after final answer
- **WHEN** feedback for the final question is shown
- **THEN** the quiz state indicates that the quiz is finished and the final correct-answer count is available

#### Scenario: Finish after final timeout
- **WHEN** the final question times out and its incorrect feedback is shown
- **THEN** the quiz state indicates that the quiz is finished and the final correct-answer count is available

### Requirement: Responsive question presentation
The question and answer controls MUST remain legible and usable on mobile and desktop screens.

#### Scenario: Narrow viewport
- **WHEN** the learner views a question on a narrow mobile screen
- **THEN** the question and all options remain visible and usable without horizontal scrolling
