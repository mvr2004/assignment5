import './styles/main.css'
import questionData from './data/questions.json'
import type { QuizQuestion } from './quiz/types'
import {
  advanceQuestion,
  finishQuiz,
  quizState,
  recordCorrectAnswer,
  recordTimeout,
  resetQuiz,
  submitAnswer,
} from './quiz/state'

const questions: QuizQuestion[] = questionData
const appElement = document.querySelector<HTMLDivElement>('#app')

if (!appElement) {
  throw new Error('Elemento principal da aplicação não encontrado.')
}

const app: HTMLDivElement = appElement

const QUESTION_DURATION_MS = 15_000
let countdownInterval: number | null = null
let countdownQuestionId: string | null = null
let questionDeadline = 0
let feedbackTimeout: number | null = null
let lastRenderedQuestionId: string | null = null

function stopCountdown() {
  if (countdownInterval !== null) {
    window.clearInterval(countdownInterval)
    countdownInterval = null
  }
  countdownQuestionId = null
}

function updateCountdownDisplay() {
  const timerValue = app.querySelector<HTMLElement>('.timer-value')
  if (!timerValue) return

  const remainingSeconds = Math.max(0, Math.ceil((questionDeadline - Date.now()) / 1000))
  timerValue.textContent = `${remainingSeconds}s`
}

function startCountdown(questionId: string) {
  if (quizState.hasAnswered || quizState.finished) return
  if (countdownInterval !== null && countdownQuestionId === questionId) {
    updateCountdownDisplay()
    return
  }

  stopCountdown()
  countdownQuestionId = questionId
  questionDeadline = Date.now() + QUESTION_DURATION_MS
  updateCountdownDisplay()

  countdownInterval = window.setInterval(() => {
    if (countdownQuestionId !== questionId || quizState.hasAnswered) return

    if (Date.now() >= questionDeadline) {
      stopCountdown()
      if (recordTimeout()) {
        showAnswerFeedback(questionId)
      }
      return
    }

    updateCountdownDisplay()
  }, 200)
}

function showAnswerFeedback(questionId: string) {
  stopCountdown()
  const isFinalQuestion = quizState.currentQuestionIndex === questions.length - 1
  if (isFinalQuestion) finishQuiz()

  renderQuestion()
  if (isFinalQuestion) {
    app.querySelector<HTMLHeadingElement>('.results-title')?.focus()
    return
  }

  app.querySelector<HTMLDivElement>('.answer-feedback')?.focus()
  if (feedbackTimeout !== null) window.clearTimeout(feedbackTimeout)

  feedbackTimeout = window.setTimeout(() => {
    feedbackTimeout = null
    const activeQuestion = questions[quizState.currentQuestionIndex]
    if (
      activeQuestion?.id !== questionId ||
      !quizState.hasAnswered ||
      quizState.finished
    ) return

    advanceQuestion(questions.length)
    renderQuestion()
    app.querySelector<HTMLButtonElement>('.answer-option')?.focus()
  }, 2_000)
}

function restartQuizSession() {
  stopCountdown()
  if (feedbackTimeout !== null) {
    window.clearTimeout(feedbackTimeout)
    feedbackTimeout = null
  }

  resetQuiz()
  lastRenderedQuestionId = null
  renderQuestion()
  app.querySelector<HTMLButtonElement>('.answer-option')?.focus()
}

function renderResults() {
  const finalQuestion = questions[quizState.currentQuestionIndex]
  const correctOption = finalQuestion?.options.find(
    (option) => option.id === finalQuestion.correctOptionId,
  )
  const isCorrect = finalQuestion !== undefined &&
    quizState.selectedOptionId === finalQuestion.correctOptionId

  const shell = document.createElement('main')
  shell.className = 'app-shell'

  const header = document.createElement('header')
  header.className = 'site-header'

  const brand = document.createElement('a')
  brand.className = 'brand'
  brand.href = '/'
  brand.setAttribute('aria-label', 'Quiz Relâmpago, início')

  const brandMark = document.createElement('span')
  brandMark.className = 'brand-mark'
  brandMark.setAttribute('aria-hidden', 'true')
  brandMark.textContent = 'Q'

  const brandName = document.createElement('span')
  brandName.className = 'brand-name'
  brandName.textContent = 'quizrelâmpago'
  brand.append(brandMark, brandName)

  const headerNote = document.createElement('p')
  headerNote.className = 'header-note'
  headerNote.textContent = 'Curiosidade em modo rápido'
  header.append(brand, headerNote)

  const content = document.createElement('section')
  content.className = 'quiz-content'
  content.setAttribute('aria-labelledby', 'quiz-title')

  const intro = document.createElement('div')
  intro.className = 'quiz-intro'

  const eyebrow = document.createElement('p')
  eyebrow.className = 'eyebrow'
  eyebrow.textContent = 'QUIZ CONCLUÍDO'

  const title = document.createElement('h1')
  title.id = 'quiz-title'
  title.textContent = 'Resultado final'

  const description = document.createElement('p')
  description.className = 'intro-copy'
  description.textContent = 'Terminaste o Quiz Relâmpago.'
  intro.append(eyebrow, title, description)

  const card = document.createElement('article')
  card.className = 'question-card results-card'

  const scoreLabel = document.createElement('p')
  scoreLabel.className = 'card-label'
  scoreLabel.textContent = 'RESPOSTAS CERTAS'

  const score = document.createElement('h2')
  score.className = 'question-title results-title'
  score.tabIndex = -1
  score.textContent = `${quizState.correctAnswerCount} de ${questions.length} perguntas`

  const feedback = document.createElement('div')
  feedback.className = `answer-feedback ${isCorrect ? 'answer-feedback--correct' : 'answer-feedback--incorrect'}`
  feedback.setAttribute('role', 'status')
  feedback.setAttribute('aria-live', 'polite')
  feedback.setAttribute('aria-atomic', 'true')

  const feedbackTitle = document.createElement('p')
  feedbackTitle.className = 'feedback-title'
  feedbackTitle.textContent = isCorrect ? 'Boa! Resposta certa.' : 'Não foi desta.'
  feedback.append(feedbackTitle)

  if (!isCorrect && correctOption) {
    const feedbackDetail = document.createElement('p')
    feedbackDetail.className = 'feedback-detail'
    feedbackDetail.textContent = `A resposta certa é: ${correctOption.text}`
    feedback.append(feedbackDetail)
  }

  const restartButton = document.createElement('button')
  restartButton.className = 'restart-button'
  restartButton.type = 'button'
  restartButton.textContent = 'Recomeçar'
  restartButton.addEventListener('click', restartQuizSession)

  card.append(scoreLabel, score, feedback, restartButton)

  const footer = document.createElement('footer')
  footer.className = 'page-footer'

  const footerCopy = document.createElement('p')
  footerCopy.textContent = 'Aprende uma coisa nova, pergunta a pergunta.'
  footer.append(footerCopy)

  content.append(intro, card)
  shell.append(header, content, footer)
  app.replaceChildren(shell)
}

function renderQuestion() {
  if (quizState.finished) {
    renderResults()
    return
  }

  const question = questions[quizState.currentQuestionIndex]
  if (!question) return
  const isNewQuestion = lastRenderedQuestionId !== question.id
  lastRenderedQuestionId = question.id

  const shell = document.createElement('main')
  shell.className = 'app-shell'

  const header = document.createElement('header')
  header.className = 'site-header'

  const brand = document.createElement('a')
  brand.className = 'brand'
  brand.href = '/'
  brand.setAttribute('aria-label', 'Quiz Relâmpago, início')

  const brandMark = document.createElement('span')
  brandMark.className = 'brand-mark'
  brandMark.setAttribute('aria-hidden', 'true')
  brandMark.textContent = 'Q'

  const brandName = document.createElement('span')
  brandName.className = 'brand-name'
  brandName.textContent = 'quizrelâmpago'

  brand.append(brandMark, brandName)

  const headerNote = document.createElement('p')
  headerNote.className = 'header-note'
  headerNote.textContent = 'Curiosidade em modo rápido'
  header.append(brand, headerNote)

  const content = document.createElement('section')
  content.className = 'quiz-content'
  content.setAttribute('aria-labelledby', 'quiz-title')

  const intro = document.createElement('div')
  intro.className = 'quiz-intro'

  const eyebrow = document.createElement('p')
  eyebrow.className = 'eyebrow'
  eyebrow.textContent = 'UM DESAFIO DE CADA VEZ'

  const title = document.createElement('h1')
  title.id = 'quiz-title'
  title.textContent = 'Quiz Relâmpago'

  const description = document.createElement('p')
  description.className = 'intro-copy'
  description.textContent = 'Escolhe a resposta que te parece certa.'
  intro.append(eyebrow, title, description)

  const card = document.createElement('article')
  card.className = 'question-card'
  if (isNewQuestion) card.classList.add('question-card--enter')

  const cardTop = document.createElement('div')
  cardTop.className = 'card-topline'

  const cardLabel = document.createElement('span')
  cardLabel.className = 'card-label'
  cardLabel.textContent = 'PERGUNTA'

  const cardIcon = document.createElement('span')
  cardIcon.className = 'card-icon'
  cardIcon.setAttribute('aria-hidden', 'true')
  cardIcon.textContent = '✦'
  cardTop.append(cardLabel)
  if (!quizState.hasAnswered) {
    const timer = document.createElement('span')
    timer.className = 'question-timer'
    timer.setAttribute('aria-label', 'Tempo restante')
    const timerValue = document.createElement('span')
    timerValue.className = 'timer-value'
    timer.append(timerValue)
    cardTop.append(timer)
  }
  cardTop.append(cardIcon)

  const quizProgress = document.createElement('div')
  quizProgress.className = 'quiz-progress'
  const questionProgress = document.createElement('span')
  questionProgress.textContent = `Pergunta ${quizState.currentQuestionIndex + 1} de ${questions.length}`
  const correctAnswerCount = document.createElement('span')
  correctAnswerCount.textContent = `Respostas certas: ${quizState.correctAnswerCount}`
  quizProgress.append(questionProgress, correctAnswerCount)

  const questionTitle = document.createElement('h2')
  questionTitle.id = 'question-title'
  questionTitle.className = 'question-title'
  questionTitle.textContent = question.question

  const answerGroup = document.createElement('div')
  answerGroup.className = 'answer-list'
  answerGroup.setAttribute('role', 'group')
  answerGroup.setAttribute('aria-labelledby', 'question-title')

  question.options.forEach((option, optionIndex) => {
    const optionButton = document.createElement('button')
    optionButton.className = 'answer-option'
    optionButton.type = 'button'
    optionButton.dataset.optionId = option.id
    optionButton.disabled = quizState.hasAnswered

    if (quizState.hasAnswered && option.id === question.correctOptionId) {
      optionButton.classList.add('answer-option--correct')
    }

    if (
      quizState.selectedOptionId === option.id &&
      quizState.selectedOptionId !== question.correctOptionId
    ) {
      optionButton.classList.add('answer-option--incorrect')
    }

    const optionLetter = document.createElement('span')
    optionLetter.className = 'option-letter'
    optionLetter.setAttribute('aria-hidden', 'true')
    optionLetter.textContent = String.fromCharCode(65 + optionIndex)

    const optionText = document.createElement('span')
    optionText.className = 'option-text'
    optionText.textContent = option.text

    const optionMark = document.createElement('span')
    optionMark.className = 'option-mark'
    optionMark.setAttribute('aria-hidden', 'true')
    optionMark.textContent = !quizState.hasAnswered
      ? '›'
      : option.id === question.correctOptionId
        ? '✓'
        : quizState.selectedOptionId === option.id
          ? '×'
          : ''

    optionButton.append(optionLetter, optionText, optionMark)
    optionButton.addEventListener('click', () => {
      if (!submitAnswer(option.id)) return
      if (option.id === question.correctOptionId) recordCorrectAnswer()
      showAnswerFeedback(question.id)
    })

    answerGroup.append(optionButton)
  })

  card.append(cardTop, quizProgress, questionTitle, answerGroup)

  if (quizState.hasAnswered) {
    const isCorrect = quizState.selectedOptionId === question.correctOptionId
    const correctOption = question.options.find(
      (option) => option.id === question.correctOptionId,
    )

    const feedback = document.createElement('div')
    feedback.className = `answer-feedback ${isCorrect ? 'answer-feedback--correct' : 'answer-feedback--incorrect'}`
    feedback.setAttribute('role', 'status')
    feedback.setAttribute('aria-live', 'polite')
    feedback.setAttribute('aria-atomic', 'true')
    feedback.tabIndex = -1

    const feedbackTitle = document.createElement('p')
    feedbackTitle.className = 'feedback-title'
    feedbackTitle.textContent = isCorrect ? 'Boa! Resposta certa.' : 'Não foi desta.'
    feedback.append(feedbackTitle)

    if (!isCorrect && correctOption) {
      const feedbackDetail = document.createElement('p')
      feedbackDetail.className = 'feedback-detail'
      feedbackDetail.textContent = `A resposta certa é: ${correctOption.text}`
      feedback.append(feedbackDetail)
    }

    card.append(feedback)

  }

  const footer = document.createElement('footer')
  footer.className = 'page-footer'

  const footerCopy = document.createElement('p')
  footerCopy.textContent = 'Aprende uma coisa nova, pergunta a pergunta.'
  footer.append(footerCopy)

  content.append(intro, card)
  shell.append(header, content, footer)
  app.replaceChildren(shell)
  startCountdown(question.id)
}

renderQuestion()
