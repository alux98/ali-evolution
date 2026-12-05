// --- UI: build the page and find its elements ---

import { getFocusPrice, getPointsPerClick } from '../game/derived.ts'
import type { GameState } from '../game/state.ts'

export function createUI() {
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

  return {
    pointsEl: document.querySelector<HTMLSpanElement>('#points')!,
    ppcEl: document.querySelector<HTMLSpanElement>('#ppc')!,
    focusLevelEl: document.querySelector<HTMLSpanElement>('#focusLevel')!,
    upgradeFocusPriceEl: document.querySelector<HTMLSpanElement>('#upgradeFocusPrice')!,
    thresholdBtn: document.querySelector<HTMLButtonElement>('#threshold')!,
    focusBtn: document.querySelector<HTMLButtonElement>('#focus')!,
  }
}

export type UI = ReturnType<typeof createUI>

export function render(ui: UI, state: GameState): void {
  const focusPrice = getFocusPrice(state.focusLevel);

  ui.pointsEl.textContent = String(state.evolutionPoints)
  ui.ppcEl.textContent = String(getPointsPerClick(state))
  ui.focusLevelEl.textContent = String(state.focusLevel)
  ui.upgradeFocusPriceEl.textContent = String(focusPrice)
  ui.focusBtn.disabled = state.evolutionPoints < focusPrice
}
