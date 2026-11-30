import './styles/main.css'
import questionData from './data/questions.json'
import type { QuizQuestion } from './quiz/types'

const questions: QuizQuestion[] = questionData

const app = document.querySelector<HTMLDivElement>('#app')

if (!app) {
  throw new Error('Elemento principal da aplicação não encontrado.')
}

app.innerHTML = `
  <main class="app-shell">
    <p class="eyebrow">QUIZ RELÂMPAGO</p>
    <h1>Base da aplicação</h1>
    <p>A estrutura está pronta com um conjunto inicial de ${questions.length} perguntas.</p>
  </main>
`
