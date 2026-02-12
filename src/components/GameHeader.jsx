import React from "react";

export const GameHeader = ({ score, moves, onReset }) => {
  return (
    <div className="game-header">
      <h1>🎮 Memory Card Game </h1>
      <div className="stats">
        <div className="stats-item">
          <span className="stat-label">Score:</span>
          <span className="stat-value">{score}</span>
        </div>
        <div className="stats-item">
          <span className="stat-label">Move:</span>
          <span className="stat-value">{moves}</span>
        </div>
      </div>
      <button className="reset-btn" onClick={onReset}>
        New Game
      </button>
    </div>
  );
};
