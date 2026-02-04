export function createInitialGameState() {
  // Random Mirror Zone
  const mirrorStart = Math.floor(Math.random() * (50 - 30 + 1)) + 30

  return {
    phase: "AUCTION", // AUCTION | PLAYING | FINISHED

    currentCount: 0,
    currentTurn: null,
    startingPlayer: null,

    mirrorZone: {
      start: mirrorStart,
      end: mirrorStart + 20
    },

    lastMove: null,

    players: {
      P1: {
        stamina: {
          plus6: 4,
          plus7: 4
        },
        bid: null
      },
      P2: {
        stamina: {
          plus6: 4,
          plus7: 4
        },
        bid: null
      }
    },

    winner: null
  }
}
