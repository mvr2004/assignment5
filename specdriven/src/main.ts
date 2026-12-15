import './styles/main.css'
import questionData from './data/questions.json'
import type { QuizQuestion } from './quiz/types'

const questions: QuizQuestion[] = questionData
const appElement = document.querySelector<HTMLDivElement>('#app')

if (!appElement) {
  throw new Error('Elemento principal da aplicação não encontrado.')
}

const app: HTMLDivElement = appElement

let currentQuestionIndex = 0
let selectedOptionId: string | null = null

function renderQuestion() {
  const question = questions[currentQuestionIndex]
  if (!question) return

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

  const cardTop = document.createElement('div')
  cardTop.className = 'card-topline'

  const cardLabel = document.createElement('span')
  cardLabel.className = 'card-label'
  cardLabel.textContent = 'PERGUNTA'

  const cardIcon = document.createElement('span')
  cardIcon.className = 'card-icon'
  cardIcon.setAttribute('aria-hidden', 'true')
  cardIcon.textContent = '✦'
  cardTop.append(cardLabel, cardIcon)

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
    optionButton.disabled = selectedOptionId !== null

    if (selectedOptionId !== null && option.id === question.correctOptionId) {
      optionButton.classList.add('answer-option--correct')
    }

    if (
      selectedOptionId === option.id &&
      selectedOptionId !== question.correctOptionId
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
    optionMark.textContent = selectedOptionId === null
      ? '›'
      : option.id === question.correctOptionId
        ? '✓'
        : selectedOptionId === option.id
          ? '×'
          : ''

    optionButton.append(optionLetter, optionText, optionMark)
    optionButton.addEventListener('click', () => {
      if (selectedOptionId !== null) return
      selectedOptionId = option.id
      renderQuestion()
      const continueButton = app.querySelector<HTMLButtonElement>('.continue-button')
      const feedback = app.querySelector<HTMLDivElement>('.answer-feedback')
      if (continueButton) {
        continueButton.focus()
      } else {
        feedback?.focus()
      }
    })

    answerGroup.append(optionButton)
  })

  card.append(cardTop, questionTitle, answerGroup)

  if (selectedOptionId !== null) {
    const isCorrect = selectedOptionId === question.correctOptionId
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

    if (currentQuestionIndex < questions.length - 1) {
      const continueButton = document.createElement('button')
      continueButton.className = 'continue-button'
      continueButton.type = 'button'
      continueButton.textContent = 'Próxima pergunta'
      continueButton.addEventListener('click', () => {
        currentQuestionIndex += 1
        selectedOptionId = null
        renderQuestion()
        app.querySelector<HTMLButtonElement>('.answer-option')?.focus()
      })
      card.append(continueButton)
    } else {
      const lastQuestionNote = document.createElement('p')
      lastQuestionNote.className = 'last-question-note'
      lastQuestionNote.textContent = 'Chegaste à última pergunta.'
      card.append(lastQuestionNote)
    }
  }

  const footer = document.createElement('footer')
  footer.className = 'page-footer'

  const footerCopy = document.createElement('p')
  footerCopy.textContent = 'Aprende uma coisa nova, pergunta a pergunta.'
  footer.append(footerCopy)

  content.append(intro, card)
  shell.append(header, content, footer)
  app.replaceChildren(shell)
}

renderQuestion()
