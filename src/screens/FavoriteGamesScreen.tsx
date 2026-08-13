import React from 'react';
import './PlaygroundOnboardingSetup.css';
import { PhoneFrame, ProgressDots } from './OnboardingShell';

export type GameOption = {
  name: string;
  icon: string;
};

export type FavoriteGamesScreenProps = {
  games: GameOption[];
  selectedGames: string[];
  onToggleGame: (name: string) => void;
  onContinue: () => void;
};

export function FavoriteGamesScreen({
  games,
  selectedGames,
  onToggleGame,
  onContinue,
}: FavoriteGamesScreenProps): JSX.Element {
  return (
    <PhoneFrame label="Setup · Step 1 of 3" caption={"03 — Favorite Games\nMulti-select, drives feed & matchmaking"}>
      <div className="progress">
        <div className="dot on" />
        <div className="dot" />
        <div className="dot" />
      </div>

      <div style={{ padding: '6px 24px 20px' }}>
        <div className="step-eyebrow">STEP 1 OF 3</div>
        <div className="step-title">What do you play?</div>
        <div className="step-sub">
          Pick your games — this shapes your feed, opponents, and leaderboards. You can add more later.
        </div>
      </div>

      <div className="game-grid">
        {games.map((game) => {
          const selected = selectedGames.includes(game.name);
          return (
            <button
              key={game.name}
              type="button"
              className={`game-tile ${selected ? 'sel' : ''}`}
              onClick={() => onToggleGame(game.name)}
            >
              {selected && <div className="check">✓</div>}
              <div className="gi">{game.icon}</div>
              <div className="gn">{game.name}</div>
            </button>
          );
        })}
      </div>

      <div style={{ marginTop: '16px' }} />
      <div className="counter-pill">{selectedGames.length} selected · pick at least 1</div>

      <div className="bottom-actions" style={{ padding: '0 24px 24px', marginTop: 'auto' }}>
        <button
          type="button"
          className={`btn ${selectedGames.length ? 'btn-primary' : 'btn-disabled'}`}
          style={{ width: '100%' }}
          disabled={selectedGames.length === 0}
          onClick={onContinue}
        >
          Continue
        </button>
      </div>
    </PhoneFrame>
  );
}
