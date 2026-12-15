# Spec Delta

## MODIFIED Requirements

### Requirement: One active question
The system MUST show exactly one question and its options at a time. After an answer is submitted, the system MUST show feedback and automatically advance to the next question when one remains. It MUST never show two questions at once.

#### Scenario: Move through the question set
- **WHEN** the learner opens the quiz or the system automatically advances after feedback
- **THEN** the system shows exactly one current question and its options

#### Scenario: Automatically advance after feedback
- **WHEN** answer feedback has been visible for two seconds and another question remains
- **THEN** the system advances to that next question without requiring a button press

## ADDED Requirements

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
