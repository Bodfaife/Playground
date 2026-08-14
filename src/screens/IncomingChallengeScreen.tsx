import React from 'react';

export type IncomingChallengeScreenProps = {
  onDecline: () => void;
  onAccept: () => void;
};

export function IncomingChallengeScreen({
  onDecline,
  onAccept,
}: IncomingChallengeScreenProps): JSX.Element {
  return (
    <main className="incoming-challenge-screen">
      <style>{`
        .incoming-challenge-screen {
          --bg: #07110d;
          --surface: #0d1814;
          --surface-2: #111e18;
          --surface-3: #18251f;
          --text: #f4f8f5;
          --text-dim: #9baaa1;
          --text-faint: #68766e;
          --accent: #10b981;
          --accent-dark: #059669;
          --gold: #f4bd45;
          --diamond: #8c7dff;
          --win: #00d9a0;
          --loss: #ff5261;
          --line: rgba(255,255,255,.11);

          min-height: 100dvh;
          width: 100%;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          background:
            radial-gradient(
              circle at 50% 10%,
              rgba(16,185,129,.09),
              transparent 38%
            ),
            var(--bg);
          color: var(--text);
          overflow-y: auto;
        }

        .challenge-shell {
          width: 100%;
          max-width: 480px;
          min-height: 100dvh;
          margin: 0 auto;
          padding: 28px 24px 24px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
        }

        .challenge-topbar {
          display: grid;
          grid-template-columns: 40px 1fr 40px;
          align-items: center;
          gap: 10px;
          margin-bottom: 4px;
        }

        .challenge-icon-button {
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          border: 1px solid var(--line);
          border-radius: 12px;
          background: var(--surface-2);
          color: var(--text-dim);
          font: inherit;
          font-size: 16px;
          cursor: pointer;
          transition: background 140ms ease, transform 140ms ease;
        }

        .challenge-icon-button:hover {
          background: rgba(255,255,255,.055);
        }

        .challenge-icon-button:active {
          transform: scale(.96);
        }

        .challenge-top-title {
          text-align: center;
          font-size: 14px;
          font-weight: 750;
        }

        .challenge-screen-label {
          margin: 9px 0 23px;
          text-align: center;
          color: var(--text-faint);
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 10px;
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        .challenge-hero {
          padding: 18px 0 6px;
          text-align: center;
        }

        .challenge-from {
          color: var(--accent);
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 11px;
          font-weight: 750;
          letter-spacing: .05em;
        }

        .challenge-vs {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          margin: 22px 0 8px;
        }

        .challenge-player {
          min-width: 92px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .challenge-ring {
          position: relative;
          width: 68px;
          height: 68px;
          display: grid;
          place-items: center;
        }

        .challenge-ring svg {
          position: absolute;
          inset: 0;
          width: 68px;
          height: 68px;
          transform: rotate(-90deg);
        }

        .challenge-initials {
          position: relative;
          z-index: 1;
          width: 54px;
          height: 54px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: var(--surface-3);
          font-family: ui-sans-serif, system-ui, sans-serif;
          font-size: 17px;
          font-weight: 800;
        }

        .challenge-player-name {
          margin-top: 8px;
          font-size: 12.5px;
          font-weight: 750;
        }

        .challenge-player-meta {
          margin-top: 2px;
          color: var(--text-dim);
          font-size: 10.5px;
        }

        .challenge-vs-label {
          color: var(--text-faint);
          font-family: ui-sans-serif, system-ui, sans-serif;
          font-size: 15px;
          font-weight: 800;
        }

        .challenge-game {
          width: fit-content;
          max-width: 100%;
          margin: 14px auto 20px;
          padding: 10px 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border: 1px solid var(--line);
          border-radius: 14px;
          background: var(--surface);
        }

        .challenge-game-icon {
          font-size: 16px;
          line-height: 1;
        }

        .challenge-game-name {
          font-size: 12.5px;
          font-weight: 750;
        }

        .challenge-h2h {
          margin: 0 0 18px;
          padding: 14px 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 22px;
          border: 1px solid var(--line);
          border-radius: 16px;
          background: var(--surface);
        }

        .challenge-h2h-side {
          min-width: 80px;
          text-align: center;
        }

        .challenge-h2h-number {
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 20px;
          font-weight: 800;
        }

        .challenge-h2h-number.win {
          color: var(--win);
        }

        .challenge-h2h-number.loss {
          color: var(--loss);
        }

        .challenge-h2h-label {
          margin-top: 3px;
          color: var(--text-dim);
          font-size: 9px;
          font-weight: 700;
        }

        .challenge-h2h-dash {
          color: var(--text-faint);
          font-size: 15px;
        }

        .challenge-stake {
          margin: 0 0 20px;
          padding: 11px 13px;
          border-radius: 12px;
          background: var(--surface-2);
          color: var(--text-dim);
          font-size: 11px;
          line-height: 1.5;
          text-align: center;
        }

        .challenge-actions {
          display: flex;
          gap: 10px;
          margin-top: auto;
          padding-top: 12px;
        }

        .challenge-button {
          min-height: 54px;
          border-radius: 14px;
          padding: 0 18px;
          font: inherit;
          font-size: 14px;
          font-weight: 750;
          cursor: pointer;
          transition:
            transform 140ms ease,
            background 140ms ease,
            border-color 140ms ease;
        }

        .challenge-button:active {
          transform: scale(.985);
        }

        .challenge-button-decline {
          flex: 1;
          border: 1px solid var(--line);
          background: var(--surface-2);
          color: var(--text);
        }

        .challenge-button-decline:hover {
          background: rgba(255,255,255,.05);
          border-color: rgba(255,255,255,.18);
        }

        .challenge-button-accept {
          flex: 1.4;
          border: 0;
          background: var(--accent);
          color: #fff;
          box-shadow: 0 10px 28px rgba(16,185,129,.16);
        }

        .challenge-button-accept:hover {
          background: var(--accent-dark);
        }

        .challenge-button:focus-visible,
        .challenge-icon-button:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 3px;
        }

        @media (min-width: 700px) {
          .incoming-challenge-screen {
            align-items: center;
            justify-content: center;
            padding: 32px;
          }

          .challenge-shell {
            min-height: min(760px, calc(100dvh - 64px));
            padding: 40px;
            border: 1px solid var(--line);
            border-radius: 32px;
            background: rgba(7,17,13,.78);
            box-shadow: 0 30px 100px rgba(0,0,0,.32);
            backdrop-filter: blur(18px);
          }
        }
      `}</style>

      <div className="challenge-shell">
        <header className="challenge-topbar">
          <button
            type="button"
            className="challenge-icon-button"
            aria-label="Close challenge request"
            onClick={onDecline}
          >
            ✕
          </button>

          <div className="challenge-top-title">Challenge Request</div>

          <div aria-hidden="true" />
        </header>

        <div className="challenge-screen-label">Incoming Challenge</div>

        <section className="challenge-hero">
          <div className="challenge-from">TUNDE_K WANTS TO PLAY</div>

          <div className="challenge-vs">
            <div className="challenge-player">
              <div className="challenge-ring">
                <svg viewBox="0 0 68 68" aria-hidden="true">
                  <circle
                    cx="34"
                    cy="34"
                    r="29"
                    stroke="#222b26"
                    strokeWidth="3.5"
                    fill="none"
                  />
                  <circle
                    cx="34"
                    cy="34"
                    r="29"
                    stroke="var(--gold)"
                    strokeWidth="3.5"
                    fill="none"
                    strokeDasharray="182"
                    strokeDashoffset="54"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="challenge-initials">TK</div>
              </div>

              <div className="challenge-player-name">Tunde_K</div>
              <div className="challenge-player-meta">Gold · Trust 88</div>
            </div>

            <div className="challenge-vs-label">VS</div>

            <div className="challenge-player">
              <div className="challenge-ring">
                <svg viewBox="0 0 68 68" aria-hidden="true">
                  <circle
                    cx="34"
                    cy="34"
                    r="29"
                    stroke="#222b26"
                    strokeWidth="3.5"
                    fill="none"
                  />
                  <circle
                    cx="34"
                    cy="34"
                    r="29"
                    stroke="var(--diamond)"
                    strokeWidth="3.5"
                    fill="none"
                    strokeDasharray="182"
                    strokeDashoffset="37"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="challenge-initials">YU</div>
              </div>

              <div className="challenge-player-name">You</div>
              <div className="challenge-player-meta">Diamond · Trust 91</div>
            </div>
          </div>
        </section>

        <div className="challenge-game">
          <span className="challenge-game-icon" aria-hidden="true">⚽</span>
          <span className="challenge-game-name">
            EA Sports FC 26 · Ranked 1v1
          </span>
        </div>

        <section className="challenge-h2h" aria-label="Head to head record">
          <div className="challenge-h2h-side">
            <div className="challenge-h2h-number win">4</div>
            <div className="challenge-h2h-label">YOUR WINS</div>
          </div>

          <div className="challenge-h2h-dash">—</div>

          <div className="challenge-h2h-side">
            <div className="challenge-h2h-number loss">3</div>
            <div className="challenge-h2h-label">THEIR WINS</div>
          </div>
        </section>

        <div className="challenge-stake">
          ⚡ This match affects both players&apos; EA FC 26 leaderboard rank.
          Winner submits score with screenshot evidence after the match.
        </div>

        <div className="challenge-actions">
          <button
            type="button"
            className="challenge-button challenge-button-decline"
            onClick={onDecline}
          >
            Decline
          </button>

          <button
            type="button"
            className="challenge-button challenge-button-accept"
            onClick={onAccept}
          >
            Accept Challenge
          </button>
        </div>
      </div>
    </main>
  );
}

export default IncomingChallengeScreen;
