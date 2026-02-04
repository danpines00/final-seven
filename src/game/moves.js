export function applyMove(game, moveValue) {
  if (game.phase !== "PLAYING") return game

  const player = game.currentTurn
  const opponent = player === "P1" ? "P2" : "P1"

  // Mirror Zone restriction
  const inMirrorZone =
    game.currentCount >= game.mirrorZone.start &&
    game.currentCount <= game.mirrorZone.end

  if (inMirrorZone && game.lastMove === moveValue) {
    return game // illegal move
  }

  // Stamina restriction
  if (moveValue === 6 || moveValue === 7) {
    const staminaKey = moveValue === 6 ? "plus6" : "plus7"

    if (game.players[player].stamina[staminaKey] === 0) {
      return game // exhausted
    }
  }

  const nextCount = game.currentCount + moveValue

  // Loss condition
  if (nextCount >= 100) {
    return {
      ...game,
      currentCount: nextCount,
      winner: opponent,
      phase: "FINISHED"
    }
  }

  // Apply stamina usage
  const updatedPlayers = { ...game.players }

  if (moveValue === 6 || moveValue === 7) {
    const staminaKey = moveValue === 6 ? "plus6" : "plus7"
    updatedPlayers[player] = {
      ...updatedPlayers[player],
      stamina: {
        ...updatedPlayers[player].stamina,
        [staminaKey]:
          updatedPlayers[player].stamina[staminaKey] - 1
      }
    }
  }

  return {
    ...game,
    currentCount: nextCount,
    currentTurn: opponent,
    lastMove: moveValue,
    players: updatedPlayers
  }
}
