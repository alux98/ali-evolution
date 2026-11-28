import "./style.css"

// --- State: everything the game knows ---
type GameState = {
  evolutionPoints: number
  pointsPerClick: number
}

const state: GameState = {
  evolutionPoints: 0,
  pointsPerClick: 1,
}

// --- UI: build the page and find its elements ---
const app = document.querySelector<HTMLDivElement>('#app')!
app.innerHTML = `
  <h1>Ali Evolution</h1>
  <p>Evolution points: <span id="points"></span></p>
  <p>Per click: <span id="ppc"></span></p>
  <button id="threshold" type="button">Focus on the Threshold</button>
`
const pointsEl = document.querySelector<HTMLSpanElement>('#points')!
const ppcEl = document.querySelector<HTMLSpanElement>('#ppc')!
const thresholdBtn = document.querySelector<HTMLButtonElement>('#threshold')!

// --- Render: show the state on screen ---
function render(): void {
  pointsEl.textContent = String(state.evolutionPoints)
  ppcEl.textContent = String(state.pointsPerClick)
}

// --- Input: respond to the player ---
thresholdBtn.addEventListener('click', () => {
  state.evolutionPoints += state.pointsPerClick
  render()
})

render()