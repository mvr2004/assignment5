export interface QuizState {
  currentQuestionIndex: number
  selectedOptionId: string | null
  hasAnswered: boolean
  correctAnswerCount: number
  finished: boolean
}

export const quizState: QuizState = {
  currentQuestionIndex: 0,
  selectedOptionId: null,
  hasAnswered: false,
  correctAnswerCount: 0,
  finished: false,
}

export function resetQuiz(): void {
  quizState.currentQuestionIndex = 0
  quizState.selectedOptionId = null
  quizState.hasAnswered = false
  quizState.correctAnswerCount = 0
  quizState.finished = false
}

export function submitAnswer(optionId: string): boolean {
  if (quizState.hasAnswered || quizState.finished) return false

  quizState.selectedOptionId = optionId
  quizState.hasAnswered = true
  return true
}

export function recordTimeout(): boolean {
  if (quizState.hasAnswered || quizState.finished) return false

  quizState.selectedOptionId = null
  quizState.hasAnswered = true
  return true
}

export function recordCorrectAnswer(): void {
  quizState.correctAnswerCount += 1
}

export function finishQuiz(): void {
  quizState.finished = true
}

export function advanceQuestion(questionCount: number): void {
  if (!quizState.hasAnswered || quizState.finished) return

  if (quizState.currentQuestionIndex >= questionCount - 1) {
    quizState.finished = true
    return
  }

  quizState.currentQuestionIndex += 1
  quizState.selectedOptionId = null
  quizState.hasAnswered = false
}
