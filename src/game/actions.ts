// --- Actions: what the player can do. They change only the game state ---

import { getFocusPrice, getPointsPerClick } from './derived.ts'
import type { GameState } from './state.ts'

export function click(state: GameState): void {
  state.evolutionPoints += getPointsPerClick(state)
}

export function buyFocus(state: GameState): void {
  const price = getFocusPrice(state.focusLevel)
  if (state.evolutionPoints < price) return
  state.evolutionPoints -= price
  state.focusLevel += 1
}
