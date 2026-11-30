export interface QuestionOption {
  id: string
  text: string
}

export interface QuizQuestion {
  id: string
  question: string
  options: QuestionOption[]
  correctOptionId: string
}
