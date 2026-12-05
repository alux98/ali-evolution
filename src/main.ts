import './style.css'
import { createInitialState } from './game/state.ts'
import { buyFocus, click } from './game/actions.ts'
import { createUI, render } from './ui/render.ts'

const state = createInitialState()
const ui = createUI()

// --- Input: respond to the player ---
ui.thresholdBtn.addEventListener('click', () => {
  click(state)
  render(ui, state)
})

ui.focusBtn.addEventListener('click', () => {
  buyFocus(state)
  render(ui, state)
})

render(ui, state)
