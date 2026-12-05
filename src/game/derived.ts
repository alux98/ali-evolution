// --- Derived values: calculated from state + config ---

import { CLICK, FOCUS } from './config.ts'
import type { GameState } from './state.ts'

export function getPointsPerClick(state: GameState): number {
  return CLICK.basePointsPerClick + state.focusLevel * FOCUS.ppcPerLevel
}

export function getFocusPrice(level: number): number {
  return Math.floor(FOCUS.basePrice * FOCUS.priceGrowth ** level)
}
