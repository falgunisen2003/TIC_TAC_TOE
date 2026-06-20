import { useState } from "react";
import Square from "./Square";
import type { Board, Player, WinPattern } from "./types";

const winningPatterns: WinPattern[] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function getWinner(board: Board): Player | null {
  for (const [a, b, c] of winningPatterns) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a] as Player;
    }
  }
  return null;
}

function App() {
  const [board, setBoard] = useState<Board>(Array(9).fill(""));
  const [isXTurn, setIsXTurn] = useState<boolean>(true);

  const winner = getWinner(board);
  const isDraw = !winner && board.every(Boolean);

  const handleClick = (index: number): void => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";

    setBoard(newBoard);
    setIsXTurn(!isXTurn);
  };

  const resetGame = (): void => {
    setBoard(Array(9).fill(""));
    setIsXTurn(true);
  };

  const status = winner
    ? `Winner: ${winner}`
    : isDraw
    ? "Draw - Try again!"
    : `Next Player: ${isXTurn ? "X" : "O"}`;

  return (
    <div className="app-shell">
      <div className="header-card">
        <h1>TIC TAC TOE</h1>
        <p className="status-text">{status}</p>
      </div>

      <div className="board-card">
        <div className="game">
          {board.map((value, index) => (
            <Square key={index} value={value} onClick={() => handleClick(index)} />
          ))}
        </div>
      </div>

      <button className="reset-btn" onClick={resetGame}>
        Reset Game
      </button>
    </div>
  );
}

export default App;
