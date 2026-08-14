import React from 'react';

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
  const canContinue = selectedGames.length > 0;

  return (
    <main className="favorite-games-screen">
      <style>{`
        .favorite-games-screen {
          --bg: #07110d;
          --surface: #0d1814;
          --surface-selected: #10241b;
          --text: #f4f8f5;
          --muted: #9baaa1;
          --faint: #6f7d75;
          --accent: #10b981;
          --accent-dark: #059669;
          --border: rgba(255,255,255,.11);

          min-height: 100dvh;
          width: 100%;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          background:
            radial-gradient(
              circle at 50% 0%,
              rgba(16,185,129,.08),
              transparent 40%
            ),
            var(--bg);
          color: var(--text);
          overflow-y: auto;
        }

        .favorite-games-shell {
          width: 100%;
          max-width: 520px;
          min-height: 100dvh;
          margin: 0 auto;
          padding: 28px 24px 24px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
        }

        .favorite-games-progress {
          display: flex;
          gap: 6px;
          margin: 4px 0 30px;
        }

        .favorite-games-progress-dot {
          height: 4px;
          flex: 1;
          max-width: 90px;
          border-radius: 99px;
          background: rgba(255,255,255,.10);
        }

        .favorite-games-progress-dot.active {
          background: var(--accent);
        }

        .favorite-games-heading {
          padding: 0 0 20px;
        }

        .favorite-games-eyebrow {
          margin-bottom: 8px;
          color: var(--accent);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.1px;
        }

        .favorite-games-title {
          margin: 0;
          font-size: clamp(30px, 7vw, 38px);
          line-height: 1.08;
          letter-spacing: -1.1px;
          font-weight: 800;
        }

        .favorite-games-subtitle {
          max-width: 390px;
          margin: 12px 0 0;
          color: var(--muted);
          font-size: 14px;
          line-height: 1.55;
        }

        .favorite-games-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }

        .favorite-game-tile {
          position: relative;
          min-height: 142px;
          padding: 20px 14px 16px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          border: 1px solid var(--border);
          border-radius: 18px;
          background: var(--surface);
          color: var(--text);
          font: inherit;
          cursor: pointer;
          transition:
            transform 140ms ease,
            background 140ms ease,
            border-color 140ms ease,
            box-shadow 140ms ease;
        }

        .favorite-game-tile:hover {
          background: rgba(255,255,255,.035);
          border-color: rgba(255,255,255,.18);
        }

        .favorite-game-tile:active {
          transform: scale(.975);
        }

        .favorite-game-tile.selected {
          background: var(--surface-selected);
          border-color: rgba(16,185,129,.72);
          box-shadow:
            inset 0 0 0 1px rgba(16,185,129,.16),
            0 8px 26px rgba(16,185,129,.07);
        }

        .favorite-game-icon {
          width: 52px;
          height: 52px;
          margin-bottom: 13px;
          display: grid;
          place-items: center;
          border-radius: 16px;
          background: rgba(255,255,255,.055);
          font-size: 27px;
          line-height: 1;
        }

        .favorite-game-tile.selected .favorite-game-icon {
          background: rgba(16,185,129,.12);
        }

        .favorite-game-name {
          max-width: 150px;
          color: var(--text);
          font-size: 12px;
          line-height: 1.35;
          font-weight: 700;
        }

        .favorite-game-check {
          position: absolute;
          top: 11px;
          right: 11px;
          width: 23px;
          height: 23px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: var(--accent);
          color: #fff;
          font-size: 13px;
          font-weight: 900;
        }

        .favorite-games-counter {
          align-self: center;
          margin: 17px 0 20px;
          padding: 7px 12px;
          border: 1px solid var(--border);
          border-radius: 999px;
          background: rgba(255,255,255,.035);
          color: var(--muted);
          font-size: 11px;
          font-weight: 650;
        }

        .favorite-games-bottom {
          margin-top: auto;
          padding-top: 8px;
        }

        .favorite-games-continue {
          width: 100%;
          min-height: 54px;
          border: 0;
          border-radius: 14px;
          background: var(--accent);
          color: #fff;
          font: inherit;
          font-size: 15px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 10px 28px rgba(16,185,129,.18);
          transition: background 140ms ease, transform 140ms ease;
        }

        .favorite-games-continue:hover {
          background: var(--accent-dark);
        }

        .favorite-games-continue:active:not(:disabled) {
          transform: scale(.985);
        }

        .favorite-games-continue:disabled {
          background: rgba(255,255,255,.08);
          color: var(--faint);
          cursor: not-allowed;
          box-shadow: none;
        }

        .favorite-game-tile:focus-visible,
        .favorite-games-continue:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 3px;
        }

        @media (max-width: 360px) {
          .favorite-games-grid {
            gap: 9px;
          }

          .favorite-game-tile {
            min-height: 128px;
            padding-left: 10px;
            padding-right: 10px;
          }

          .favorite-game-icon {
            width: 46px;
            height: 46px;
          }
        }

        @media (min-width: 700px) {
          .favorite-games-screen {
            align-items: center;
            justify-content: center;
            padding: 32px;
          }

          .favorite-games-shell {
            min-height: min(760px, calc(100dvh - 64px));
            padding: 40px;
            border: 1px solid var(--border);
            border-radius: 32px;
            background: rgba(7,17,13,.78);
            box-shadow: 0 30px 100px rgba(0,0,0,.32);
            backdrop-filter: blur(18px);
          }

          .favorite-games-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
      `}</style>

      <div className="favorite-games-shell">
        <div className="favorite-games-progress" aria-label="Setup step 1 of 3">
          <div className="favorite-games-progress-dot active" />
          <div className="favorite-games-progress-dot" />
          <div className="favorite-games-progress-dot" />
        </div>

        <section className="favorite-games-heading">
          <div className="favorite-games-eyebrow">STEP 1 OF 3</div>

          <h1 className="favorite-games-title">What do you play?</h1>

          <p className="favorite-games-subtitle">
            Pick your games — this shapes your feed, opponents, and
            leaderboards. You can add more later.
          </p>
        </section>

        <section
          className="favorite-games-grid"
          aria-label="Choose your favorite games"
        >
          {games.map((game) => {
            const selected = selectedGames.includes(game.name);

            return (
              <button
                key={game.name}
                type="button"
                className={`favorite-game-tile ${
                  selected ? 'selected' : ''
                }`}
                aria-pressed={selected}
                onClick={() => onToggleGame(game.name)}
              >
                {selected && (
                  <span className="favorite-game-check" aria-hidden="true">
                    ✓
                  </span>
                )}

                <span className="favorite-game-icon" aria-hidden="true">
                  {game.icon}
                </span>

                <span className="favorite-game-name">{game.name}</span>
              </button>
            );
          })}
        </section>

        <div className="favorite-games-counter">
          {selectedGames.length} selected · pick at least 1
        </div>

        <div className="favorite-games-bottom">
          <button
            type="button"
            className="favorite-games-continue"
            disabled={!canContinue}
            onClick={onContinue}
          >
            Continue
          </button>
        </div>
      </div>
    </main>
  );
}

export default FavoriteGamesScreen;