import "./style.css"

// --- Config: game rules, never change during play ---
const BASE = {
  basePointsPerClick: 1
}

const FOCUS = {
  basePrice: 10,
  priceGrowth: 1.5,
  ppcPerLevel: 1,
} as const

// --- State: everything the game knows ---
type GameState = {
  evolutionPoints: number
  focusLevel: number
}

const state: GameState = {
  evolutionPoints: 0,
  focusLevel: 0,
}

// --- Derived values: calculated from state + config ---

function getPointsPerClick(state: GameState): number {
  return BASE.basePointsPerClick + state.focusLevel * FOCUS.ppcPerLevel
}

function getFocusPrice(level: number): number {
  return Math.floor(FOCUS.basePrice * FOCUS.priceGrowth ** level)
}

// --- UI: build the page and find its elements ---
const app = document.querySelector<HTMLDivElement>('#app')!
app.innerHTML = `
  <h1>Ali Evolution</h1>
  <p>Evolution points: <span id="points"></span></p>
  <p>Per click: <span id="ppc"></span></p>
  <div id="actions"></div>
`
const actions = document.querySelector<HTMLDivElement>('#actions')!
actions.innerHTML = `
  <button id="threshold" type="button">Focus on the Threshold</button>
  <button id="focus" type="button">Focus Lvl <span id="focusLevel"></span><br>Upgrade for <span id="upgradeFocusPrice"></span> EP</button>
`

const pointsEl = document.querySelector<HTMLSpanElement>('#points')!
const ppcEl = document.querySelector<HTMLSpanElement>('#ppc')!
const focusLevelEl = document.querySelector<HTMLSpanElement>('#focusLevel')!
const upgradeFocusPriceEl = document.querySelector<HTMLSpanElement>('#upgradeFocusPrice')!
const thresholdBtn = document.querySelector<HTMLButtonElement>('#threshold')!
const focusBtn = document.querySelector<HTMLButtonElement>('#focus')!

// --- Render: show the state on screen ---
function render(): void {
  pointsEl.textContent = String(state.evolutionPoints)
  ppcEl.textContent = String(getPointsPerClick(state))
  focusLevelEl.textContent = String(state.focusLevel)
  upgradeFocusPriceEl.textContent = String(getFocusPrice(state.focusLevel))
  focusBtn.disabled = state.evolutionPoints < getFocusPrice(state.focusLevel)
}

// --- Input: respond to the player ---
thresholdBtn.addEventListener('click', () => {
  state.evolutionPoints += getPointsPerClick(state)
  render()
})

focusBtn.addEventListener('click', () => {
  const price = getFocusPrice(state.focusLevel)
  if (state.evolutionPoints >= price) {
    state.evolutionPoints -= price
    state.focusLevel += 1
  }
  render()
})

render()
