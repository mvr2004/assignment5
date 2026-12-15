import './styles.css'
import cardData from './data/flashcards.json'

interface Flashcard {
  id: string
  front: string
  back: string
}

const originalCards: Flashcard[] = cardData
let cards = [...originalCards]
const appElement = document.querySelector<HTMLDivElement>('#app')

if (!appElement) {
  throw new Error('Elemento principal da aplicação não encontrado.')
}

const app: HTMLDivElement = appElement

let currentIndex = 0
let isFlipped = false
let sessionComplete = false
const cardStatus = new Map<string, 'known' | 'review'>()

function getCardCounts() {
  let knownCount = 0
  let reviewCount = 0

  for (const card of cards) {
    const status = cardStatus.get(card.id)
    if (status === 'known') knownCount += 1
    if (status === 'review') reviewCount += 1
  }

  return {
    knownCount,
    reviewCount,
    unclassifiedCount: cards.length - knownCount - reviewCount,
  }
}

function renderSummary() {
  const { knownCount, reviewCount, unclassifiedCount } = getCardCounts()

  app.innerHTML = `
    <main class="page-shell">
      <header class="topbar">
        <a class="wordmark" href="/" aria-label="Study Flashcards, início">
          <span class="wordmark-icon" aria-hidden="true">S</span>
          <span>study<span class="wordmark-accent">cards</span></span>
        </a>
        <span class="topbar-tag">PAUSA PARA APRENDER</span>
      </header>

      <section class="study-area session-summary" aria-labelledby="page-title" aria-live="polite">
        <div class="intro-copy">
          <p class="eyebrow">SESSÃO CONCLUÍDA</p>
          <h1 id="page-title">Boa revisão!</h1>
          <p class="intro-description">Aqui está o resumo dos teus ${cards.length} cartões.</p>
        </div>

        <div class="summary-counts">
          <article class="summary-card summary-known">
            <span class="summary-value">${knownCount}</span>
            <span class="summary-label">Já sei</span>
          </article>
          <article class="summary-card summary-review">
            <span class="summary-value">${reviewCount}</span>
            <span class="summary-label">Para rever</span>
          </article>
        </div>

        ${unclassifiedCount > 0 ? `<p class="summary-note">${unclassifiedCount} ${unclassifiedCount === 1 ? 'cartão ficou' : 'cartões ficaram'} sem classificação.</p>` : '<p class="summary-note">Classificaste todos os cartões desta sessão.</p>'}

        <button class="nav-button nav-button-primary restart-button" id="restart-session" type="button">
          <span aria-hidden="true">↻</span> Recomeçar
        </button>
      </section>

      <footer class="page-footer">
        <span class="footer-star" aria-hidden="true">✳</span>
        <span>Pequenos passos, grandes ideias.</span>
        <span class="footer-star" aria-hidden="true">✳</span>
      </footer>
    </main>
  `

  document.querySelector<HTMLButtonElement>('#restart-session')?.addEventListener('click', () => {
    restartSession()
    document.querySelector<HTMLButtonElement>('#flashcard')?.focus()
  })
}

function render() {
  if (sessionComplete) {
    renderSummary()
    return
  }

  const card = cards[currentIndex]
  if (!card) return

  const cardAccessibleLabel = isFlipped
    ? `Verso do cartão: ${card.back}. Clica para voltar à frente.`
    : `Frente do cartão: ${card.front}. Clica para ver a resposta.`
  const { knownCount, reviewCount } = getCardCounts()
  const status = cardStatus.get(card.id)
  const isLastCard = currentIndex === cards.length - 1

  app.innerHTML = `
    <main class="page-shell">
      <header class="topbar">
        <a class="wordmark" href="/" aria-label="Study Flashcards, início">
          <span class="wordmark-icon" aria-hidden="true">S</span>
          <span>study<span class="wordmark-accent">cards</span></span>
        </a>
        <span class="topbar-tag">PAUSA PARA APRENDER</span>
      </header>

      <section class="study-area" aria-labelledby="page-title">
        <div class="intro-copy">
          <p class="eyebrow">UM CARTÃO DE CADA VEZ</p>
          <h1 id="page-title">Study Flashcards</h1>
          <p class="intro-description">Revê conceitos de desenvolvimento de software ao teu ritmo.</p>
        </div>

        <div class="progress-summary" aria-live="polite">
          <span class="progress-position">Cartão ${currentIndex + 1} de ${cards.length}</span>
          <span class="progress-counts">
            <span class="known-count"><span aria-hidden="true">✓</span> ${knownCount} já sei</span>
            <span class="review-count"><span aria-hidden="true">↻</span> ${reviewCount} para rever</span>
          </span>
          <button class="shuffle-button" id="shuffle-deck" type="button" aria-label="Baralhar os cartões">
            <span aria-hidden="true">⤨</span> Baralhar
          </button>
        </div>

        <div class="card-stage">
          <span class="stage-spark stage-spark-one" aria-hidden="true">✳</span>
          <span class="stage-spark stage-spark-two" aria-hidden="true">✦</span>
          <button
            class="flashcard ${isFlipped ? 'is-flipped' : ''}"
            id="flashcard"
            type="button"
            aria-label="${escapeAttribute(cardAccessibleLabel)}"
            aria-pressed="${isFlipped}"
          >
            <span class="flashcard-inner">
              <span class="flashcard-face flashcard-front">
                <span class="face-label"><span class="face-dot"></span> FRENTE</span>
                <span class="card-prompt">${escapeHtml(card.front)}</span>
                <span class="flip-hint"><span aria-hidden="true">↻</span> Clica para virar</span>
              </span>
              <span class="flashcard-face flashcard-back" aria-hidden="true">
                <span class="face-label"><span class="face-dot"></span> RESPOSTA</span>
                <span class="card-answer">${escapeHtml(card.back)}</span>
                <span class="flip-hint"><span aria-hidden="true">↻</span> Clica para voltar</span>
              </span>
            </span>
          </button>
        </div>

        <div class="rating-actions ${isFlipped ? 'is-visible' : ''}" aria-label="Classificar cartão" aria-hidden="${!isFlipped}">
          <button class="rating-button rating-known ${status === 'known' ? 'is-selected' : ''}" id="mark-known" type="button" ${!isFlipped ? 'tabindex="-1"' : ''} aria-pressed="${status === 'known'}">
            <span aria-hidden="true">✓</span> Já sei
          </button>
          <button class="rating-button rating-review ${status === 'review' ? 'is-selected' : ''}" id="mark-review" type="button" ${!isFlipped ? 'tabindex="-1"' : ''} aria-pressed="${status === 'review'}">
            <span aria-hidden="true">↻</span> Para rever
          </button>
        </div>

        <nav class="card-navigation" aria-label="Navegação dos cartões">
          <button class="nav-button nav-button-secondary" id="previous-card" type="button" ${currentIndex === 0 ? 'disabled' : ''}>
            <span aria-hidden="true">←</span> Anterior
          </button>
          <button class="nav-button nav-button-primary" id="next-card" type="button">
            ${isLastCard ? 'Ver resumo' : 'Próximo'} <span aria-hidden="true">${isLastCard ? '✓' : '→'}</span>
          </button>
        </nav>
      </section>

      <footer class="page-footer">
        <span class="footer-star" aria-hidden="true">✳</span>
        <span>Pequenos passos, grandes ideias.</span>
        <span class="footer-star" aria-hidden="true">✳</span>
      </footer>
    </main>
  `

  document.querySelector<HTMLButtonElement>('#flashcard')?.addEventListener('click', (event) => {
    isFlipped = !isFlipped
    const flashcard = event.currentTarget as HTMLButtonElement
    flashcard.classList.toggle('is-flipped', isFlipped)
    flashcard.setAttribute('aria-pressed', String(isFlipped))
    const ratingActions = document.querySelector<HTMLDivElement>('.rating-actions')
    ratingActions?.classList.toggle('is-visible', isFlipped)
    ratingActions?.setAttribute('aria-hidden', String(!isFlipped))
    ratingActions?.querySelectorAll<HTMLButtonElement>('.rating-button').forEach((button) => {
      if (isFlipped) {
        button.removeAttribute('tabindex')
      } else {
        button.setAttribute('tabindex', '-1')
      }
    })
    flashcard.setAttribute(
      'aria-label',
      isFlipped
        ? `Verso do cartão: ${card.back}. Clica para voltar à frente.`
        : `Frente do cartão: ${card.front}. Clica para ver a resposta.`,
    )
  })

  document.querySelector<HTMLButtonElement>('#previous-card')?.addEventListener('click', () => {
    if (currentIndex === 0) return
    currentIndex -= 1
    isFlipped = false
    render()
    document.querySelector<HTMLButtonElement>('#flashcard')?.focus()
  })

  document.querySelector<HTMLButtonElement>('#mark-known')?.addEventListener('click', () => {
    cardStatus.set(card.id, 'known')
    render()
    document.querySelector<HTMLButtonElement>('#mark-known')?.focus()
  })

  document.querySelector<HTMLButtonElement>('#mark-review')?.addEventListener('click', () => {
    cardStatus.set(card.id, 'review')
    render()
    document.querySelector<HTMLButtonElement>('#mark-review')?.focus()
  })

  document.querySelector<HTMLButtonElement>('#next-card')?.addEventListener('click', () => {
    if (isLastCard) {
      sessionComplete = true
      render()
      document.querySelector<HTMLButtonElement>('#restart-session')?.focus()
      return
    }

    currentIndex += 1
    isFlipped = false
    render()
    document.querySelector<HTMLButtonElement>('#flashcard')?.focus()
  })

  document.querySelector<HTMLButtonElement>('#shuffle-deck')?.addEventListener('click', () => {
    for (let index = cards.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1))
      ;[cards[index], cards[randomIndex]] = [cards[randomIndex], cards[index]]
    }

    currentIndex = 0
    isFlipped = false
    render()
    document.querySelector<HTMLButtonElement>('#flashcard')?.focus()
  })
}

function restartSession() {
  cards = [...originalCards]
  cardStatus.clear()
  currentIndex = 0
  isFlipped = false
  sessionComplete = false
  render()
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function escapeAttribute(value: string) {
  return escapeHtml(value)
}

render()
