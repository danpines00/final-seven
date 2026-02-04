export function resolveAuction(game) {
  const { P1, P2 } = game.players

  if (P1.bid === null || P2.bid === null) {
    return game
  }

  if (P1.bid === P2.bid) {
    // Tie → repeat auction
    return {
      ...game,
      players: {
        P1: { ...P1, bid: null },
        P2: { ...P2, bid: null }
      }
    }
  }

  const startingPlayer = P1.bid > P2.bid ? "P1" : "P2"

  return {
    ...game,
    phase: "PLAYING",
    startingPlayer,
    currentTurn: startingPlayer,
    currentCount: Math.max(P1.bid, P2.bid)
  }
}
