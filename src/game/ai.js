export function getAIBid() {
  // Simple strategy: random bid between 1–10
  return Math.floor(Math.random() * 10) + 1
}

export function getAIMove(game) {
  const possibleMoves = [1, 2, 3, 4, 5, 6, 7]

  const validMoves = possibleMoves.filter((move) => {
    // Stamina check
    if (move === 6 && game.players.P2.stamina.plus6 === 0) return false
    if (move === 7 && game.players.P2.stamina.plus7 === 0) return false

    // Mirror Zone check
    const inMirrorZone =
      game.currentCount >= game.mirrorZone.start &&
      game.currentCount <= game.mirrorZone.end

    if (inMirrorZone && game.lastMove === move) return false

    // Losing move check
    if (game.currentCount + move >= 100) return false

    return true
  })

  // If no safe move, must lose
  if (validMoves.length === 0) {
    return possibleMoves.find((m) => game.currentCount + m >= 100)
  }

  // Pick a random valid move
  return validMoves[Math.floor(Math.random() * validMoves.length)]
}
