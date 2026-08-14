import React from 'react';

export type Opponent = {
  initials: string;
  name: string;
  meta: string;
};

export type SetupCompleteScreenProps = {
  username: string;
  opponents: Opponent[];
  addedOpponents: string[];
  onToggleOpponent: (name: string) => void;
  onGoHome: () => void;
};

export function SetupCompleteScreen({
  username,
  opponents,
  addedOpponents,
  onToggleOpponent,
  onGoHome,
}: SetupCompleteScreenProps): JSX.Element {
  return (
    <main className="setup-complete-screen">
      <style>{`
        .setup-complete-screen {
          --bg: #07110d;
          --surface: #0d1814;
          --text: #f4f8f5;
          --muted: #9baaa1;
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
              circle at 50% 14%,
              rgba(16,185,129,.13),
              transparent 42%
            ),
            var(--bg);
          color: var(--text);
          overflow-y: auto;
        }

        .complete-shell {
          width: 100%;
          max-width: 520px;
          min-height: 100dvh;
          margin: 0 auto;
          padding: 44px 24px 24px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
        }

        .complete-hero {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 18px 0 10px;
        }

        .complete-burst {
          width: 78px;
          height: 78px;
          margin-bottom: 22px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(16,185,129,.28);
          border-radius: 50%;
          background: rgba(16,185,129,.09);
          font-size: 36px;
          box-shadow:
            0 0 0 9px rgba(16,185,129,.025),
            0 20px 55px rgba(0,0,0,.25);
        }

        .complete-title {
          margin: 0;
          max-width: 400px;
          font-size: clamp(29px, 7vw, 38px);
          line-height: 1.1;
          letter-spacing: -1.1px;
          font-weight: 800;
        }

        .complete-title-accent {
          color: var(--accent);
        }

        .complete-subtitle {
          max-width: 390px;
          margin: 13px auto 0;
          color: var(--muted);
          font-size: 14px;
          line-height: 1.6;
        }

        .complete-opponents {
          padding-top: 20px;
        }

        .complete-section-label {
          margin: 0 0 10px;
          color: var(--muted);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .opponent-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .opponent-row {
          min-height: 66px;
          padding: 10px 11px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          gap: 11px;
          border: 1px solid var(--border);
          border-radius: 15px;
          background: var(--surface);
        }

        .opponent-avatar {
          width: 42px;
          height: 42px;
          flex: none;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: rgba(16,185,129,.11);
          color: var(--accent);
          font-size: 12px;
          font-weight: 850;
        }

        .opponent-info {
          min-width: 0;
          flex: 1;
        }

        .opponent-name {
          color: var(--text);
          font-size: 13px;
          font-weight: 750;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .opponent-meta {
          margin-top: 3px;
          color: var(--muted);
          font-size: 10px;
          line-height: 1.35;
        }

        .opponent-add {
          flex: none;
          min-width: 62px;
          min-height: 34px;
          padding: 0 10px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 10px;
          background: transparent;
          color: var(--text);
          font: inherit;
          font-size: 11px;
          font-weight: 750;
          cursor: pointer;
          transition:
            background 140ms ease,
            border-color 140ms ease,
            color 140ms ease;
        }

        .opponent-add:hover {
          background: rgba(255,255,255,.045);
          border-color: rgba(255,255,255,.20);
        }

        .opponent-add.added {
          color: var(--accent);
          border-color: rgba(16,185,129,.30);
          background: rgba(16,185,129,.07);
        }

        .complete-bottom {
          margin-top: auto;
          padding-top: 24px;
        }

        .complete-home {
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

        .complete-home:hover {
          background: var(--accent-dark);
        }

        .complete-home:active,
        .opponent-add:active {
          transform: scale(.985);
        }

        .opponent-add:focus-visible,
        .complete-home:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 3px;
        }

        @media (min-width: 700px) {
          .setup-complete-screen {
            align-items: center;
            justify-content: center;
            padding: 32px;
          }

          .complete-shell {
            min-height: min(760px, calc(100dvh - 64px));
            padding: 48px 40px 32px;
            border: 1px solid var(--border);
            border-radius: 32px;
            background: rgba(7,17,13,.78);
            box-shadow: 0 30px 100px rgba(0,0,0,.32);
            backdrop-filter: blur(18px);
          }
        }
      `}</style>

      <div className="complete-shell">
        <section className="complete-hero">
          <div className="complete-burst" aria-hidden="true">
            🎉
          </div>

          <h1 className="complete-title">
            You&apos;re all set,{' '}
            <span className="complete-title-accent">
              {username || 'You_Underscore'}
            </span>
          </h1>

          <p className="complete-subtitle">
            Here are a few players near your skill level in the games you
            picked. Send your first challenge to get on the board.
          </p>
        </section>

        <section className="complete-opponents">
          <div className="complete-section-label">
            PLAYERS YOU MIGHT KNOW
          </div>

          <div className="opponent-list">
            {opponents.map((opponent) => {
              const added = addedOpponents.includes(opponent.name);

              return (
                <div className="opponent-row" key={opponent.name}>
                  <div className="opponent-avatar" aria-hidden="true">
                    {opponent.initials}
                  </div>

                  <div className="opponent-info">
                    <div className="opponent-name">
                      {opponent.name}
                    </div>
                    <div className="opponent-meta">
                      {opponent.meta}
                    </div>
                  </div>

                  <button
                    type="button"
                    className={`opponent-add ${added ? 'added' : ''}`}
                    onClick={() => onToggleOpponent(opponent.name)}
                    aria-pressed={added}
                  >
                    {added ? 'Added' : 'Add'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        <div className="complete-bottom">
          <button
            type="button"
            className="complete-home"
            onClick={onGoHome}
          >
            Go to Home Feed
          </button>
        </div>
      </div>
    </main>
  );
}

export default SetupCompleteScreen;