// --- State: current game state values ---

export type GameState = {
  evolutionPoints: number
  focusLevel: number
}

export function createInitialState(): GameState {
  return {
    evolutionPoints: 0,
    focusLevel: 0,
  }
}
