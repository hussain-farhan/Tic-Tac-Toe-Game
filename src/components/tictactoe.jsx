import React, { useState } from "react";
import "../App.css";

function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isX, setIsX] = useState(true);
  const [playerNames, setPlayerNames] = useState({ X: "Player 1", O: "Player 2" });
  const [gameStarted, setGameStarted] = useState(false);

  const winner = calculateWinner(squares);
  const isDraw = squares.every(Boolean) && !winner;

  const handleNameChange = (playerSymbol, event) => {
    setPlayerNames((prev) => ({
      ...prev,
      [playerSymbol]: event.target.value,
    }));
  };

  const startGame = () => {
    if (playerNames.X.trim() === "" || playerNames.O.trim() === "") {
      alert("Please enter names for both Player 1 (X) and Player 2 (O).");
      return;
    }
    setGameStarted(true);
  };

  const handleClick = (index) => {
    if (squares[index] || winner) return;
    const next = [...squares];
    next[index] = isX ? "X" : "O";
    setSquares(next);
    setIsX(!isX);
  };

  const restart = () => {
    setSquares(Array(9).fill(null));
    setIsX(true);
    setGameStarted(false);
    setPlayerNames({ X: "", O: "" });
  };

  const currentPlayerSymbol = isX ? "X" : "O";
  const currentPlayerName = playerNames[currentPlayerSymbol];

  let status = winner
    ? `Winner: ${playerNames[winner]}`
    : isDraw
    ? "It's a Draw!"
    : `${currentPlayerName} : (${currentPlayerSymbol})`;

  if (!gameStarted) {
    return (
      <div className="container">
        <h1 className="heading">Enter Player Names</h1>
        <div className="name-input-container">
          <div className="name-input-group">
            <label htmlFor="playerXName" className="label">Player X Name:</label>
            <input
              id="playerXName"
              type="text"
              value={playerNames.X}
              onChange={(e) => handleNameChange("X", e)}
              className="input"
              placeholder="e.g., Alice"
            />
          </div>
          <div className="name-input-group">
            <label htmlFor="playerOName" className="label">Player O Name:</label>
            <input
              id="playerOName"
              type="text"
              value={playerNames.O}
              onChange={(e) => handleNameChange("O", e)}
              className="input"
              placeholder="e.g., Bob"
            />
          </div>
          <button onClick={startGame} className="start-button">Start Game</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="heading">Tic Tac Toe</h1>
      <div className="status">{status}</div>
      <div className="board">
        {squares.map((val, idx) => (
          <button key={idx} className="square" onClick={() => handleClick(idx)}>
            {val}
          </button>
        ))}
      </div>
      <button className="restart" onClick={restart}>Restart Game</button>
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];
  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
      return squares[a];
  }
  return null;
}

export default App;
