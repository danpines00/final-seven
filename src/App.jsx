import { useState, useEffect } from "react"
import { createInitialGameState } from "./game/initialState"
import { resolveAuction } from "./game/auction"
import { applyMove } from "./game/moves"
import { getAIBid, getAIMove } from "./game/ai"

function App() {
  const [game, setGame] = useState(createInitialGameState())

  // ---------- AUCTION (YOU vs AI) ----------
  function placeHumanBid(value) {
    setGame((prev) => {
      if (prev.players.P1.bid !== null) return prev

      const withHumanBid = {
        ...prev,
        players: {
          ...prev.players,
          P1: {
            ...prev.players.P1,
            bid: value
          }
        }
      }

      const withAIBid = {
        ...withHumanBid,
        players: {
          ...withHumanBid.players,
          P2: {
            ...withHumanBid.players.P2,
            bid: getAIBid()
          }
        }
      }

      return resolveAuction(withAIBid)
    })
  }

  // ---------- HUMAN MOVE ----------
  function makeHumanMove(value) {
    setGame((prev) => applyMove(prev, value))
  }

  // ---------- AI TURN ----------
  useEffect(() => {
    if (game.phase === "PLAYING" && game.currentTurn === "P2") {
      const aiMove = getAIMove(game)

      const timer = setTimeout(() => {
        setGame((prev) => applyMove(prev, aiMove))
      }, 600)

      return () => clearTimeout(timer)
    }
  }, [game])

  return (
    <div
      style={{
        maxWidth: 420,
        margin: "0 auto",
        padding: 16,
        fontFamily: "system-ui"
      }}
    >
      <h2 style={{ textAlign: "center" }}>The Final Seven</h2>

      {/* ---------- STATUS BAR ---------- */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 12,
          fontSize: 14
        }}
      >
        <div>Count: <strong>{game.currentCount}</strong></div>
        <div>
          Mirror: {game.mirrorZone.start}–{game.mirrorZone.end}
        </div>
      </div>

      {/* ---------- TURN ---------- */}
      <div
        style={{
          textAlign: "center",
          marginBottom: 16,
          fontWeight: "bold"
        }}
      >
        {game.phase === "PLAYING" &&
          (game.currentTurn === "P1"
            ? "Your Turn"
            : "Computer Thinking…")}
      </div>

      {/* ---------- AUCTION ---------- */}
      {game.phase === "AUCTION" && (
        <div>
          <h3>Blind Auction</h3>

          <p>
            You: {game.players.P1.bid === null ? "Hidden" : "Locked"}
          </p>
          <p>
            Computer: {game.players.P2.bid === null ? "Hidden" : "Locked"}
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: 8,
              marginTop: 12
            }}
          >
            {[1,2,3,4,5,6,7,8,9,10].map((n) => (
              <button
                key={n}
                onClick={() => placeHumanBid(n)}
                disabled={game.players.P1.bid !== null}
                style={{
                  padding: "12px 0",
                  fontSize: 16
                }}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ---------- PLAYING ---------- */}
      {game.phase === "PLAYING" && game.currentTurn === "P1" && (
        <div>
          <h3>Your Move</h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 8
            }}
          >
            {[1,2,3,4,5,6,7].map((n) => (
              <button
                key={n}
                onClick={() => makeHumanMove(n)}
                style={{
                  padding: "14px 0",
                  fontSize: 16
                }}
              >
                +{n}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ---------- STAMINA ---------- */}
      {game.phase === "PLAYING" && (
        <div
          style={{
            marginTop: 16,
            fontSize: 14,
            display: "flex",
            justifyContent: "space-between"
          }}
        >
          <div>
            You: +6({game.players.P1.stamina.plus6}) +7({game.players.P1.stamina.plus7})
          </div>
          <div>
            AI: +6({game.players.P2.stamina.plus6}) +7({game.players.P2.stamina.plus7})
          </div>
        </div>
      )}

      {/* ---------- FINISHED ---------- */}
      {game.phase === "FINISHED" && (
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <h2>Game Over</h2>
          <p>
            Winner: {game.winner === "P1" ? "You 🎉" : "Computer 🤖"}
          </p>

          <button
            onClick={() => setGame(createInitialGameState())}
            style={{ padding: "12px 20px", fontSize: 16 }}
          >
            New Game
          </button>
        </div>
      )}
    </div>
  )
}

export default App
