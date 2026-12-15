# quiz-session Specification

## Purpose

Defines the final-results view and restart behavior for a Quiz Relâmpago session, using the existing question progress and completion state.

## Requirements

### Requirement: Show final quiz results
The system SHALL display the final number of correct answers out of the total number of questions when the quiz session reaches its results state.

#### Scenario: Results follow the final answer
- **WHEN** the final question is answered
- **THEN** the results view displays the correct-answer count out of the total questions

#### Scenario: Results follow the final timeout
- **WHEN** the final question times out
- **THEN** the results view displays the correct-answer count out of the total questions

### Requirement: Restart a completed quiz
The system SHALL provide a restart action from the results state that returns the quiz session to its initial state.

#### Scenario: Restart starts a fresh session
- **WHEN** the user activates restart from the results state
- **THEN** the session returns to its first question with the correct-answer count reset, and a fresh question timer starts
