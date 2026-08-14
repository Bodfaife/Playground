import React from 'react';

export type MatchConfirmationScreenProps = {
  onContestResult: () => void;
  onConfirmResult: () => void;
};

export function MatchConfirmationScreen({
  onContestResult,
  onConfirmResult,
}: MatchConfirmationScreenProps): JSX.Element {
  return (
    <main className="match-confirmation-screen">
      <style>{`
        .match-confirmation-screen {
          --bg: #07110d;
          --surface: #0d1814;
          --surface-2: #111e18;
          --text: #f4f8f5;
          --muted: #9baaa1;
          --faint: #68766e;
          --accent: #10b981;
          --accent-dark: #059669;
          --gold: #f4bd45;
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
              circle at 50% 8%,
              rgba(16,185,129,.08),
              transparent 38%
            ),
            var(--bg);
          color: var(--text);
          overflow-y: auto;
        }

        .confirmation-shell {
          width: 100%;
          max-width: 480px;
          min-height: 100dvh;
          margin: 0 auto;
          padding: 28px 24px 24px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
        }

        .confirmation-topbar {
          display: grid;
          grid-template-columns: 40px 1fr 40px;
          align-items: center;
          gap: 10px;
          margin-bottom: 4px;
        }

        .confirmation-icon-button {
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          border: 1px solid var(--line);
          border-radius: 12px;
          background: var(--surface-2);
          color: var(--muted);
          font: inherit;
          font-size: 16px;
          cursor: pointer;
          transition: background 140ms ease, transform 140ms ease;
        }

        .confirmation-icon-button:hover {
          background: rgba(255,255,255,.055);
        }

        .confirmation-icon-button:active {
          transform: scale(.96);
        }

        .confirmation-top-title {
          text-align: center;
          font-size: 14px;
          font-weight: 750;
        }

        .confirmation-label {
          margin: 9px 0 22px;
          text-align: center;
          color: var(--faint);
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 10px;
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        .confirmation-result {
          padding: 8px 0 18px;
          text-align: center;
        }

        .confirmation-result-icon {
          width: 60px;
          height: 60px;
          margin: 0 auto 15px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(0,217,160,.24);
          border-radius: 50%;
          background: rgba(0,217,160,.08);
          color: var(--win);
          font-size: 25px;
          box-shadow: 0 0 0 8px rgba(0,217,160,.02);
        }

        .confirmation-title {
          margin: 0;
          font-size: 27px;
          line-height: 1.12;
          letter-spacing: -.7px;
          font-weight: 800;
        }

        .confirmation-subtitle {
          max-width: 360px;
          margin: 9px auto 0;
          color: var(--muted);
          font-size: 13px;
          line-height: 1.5;
        }

        .confirmation-score-card {
          margin-bottom: 14px;
          padding: 16px;
          border: 1px solid var(--line);
          border-radius: 17px;
          background: var(--surface);
        }

        .confirmation-card-label {
          margin-bottom: 12px;
          color: var(--faint);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .confirmation-score {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 24px;
        }

        .confirmation-score-player {
          min-width: 92px;
          text-align: center;
        }

        .confirmation-score-name {
          color: var(--muted);
          font-size: 10px;
          font-weight: 650;
        }

        .confirmation-score-number {
          margin-top: 3px;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 32px;
          line-height: 1;
          font-weight: 850;
        }

        .confirmation-score-number.winner {
          color: var(--win);
        }

        .confirmation-score-number.loser {
          color: var(--loss);
        }

        .confirmation-score-separator {
          color: var(--faint);
          font-size: 18px;
          font-weight: 800;
        }

        .confirmation-evidence {
          margin-bottom: 14px;
          padding: 13px;
          border: 1px solid var(--line);
          border-radius: 15px;
          background: var(--surface-2);
        }

        .confirmation-evidence-row {
          display: flex;
          align-items: center;
          gap: 11px;
        }

        .confirmation-evidence-thumb {
          width: 52px;
          height: 52px;
          flex: none;
          display: grid;
          place-items: center;
          border: 1px solid rgba(255,255,255,.10);
          border-radius: 10px;
          background:
            linear-gradient(
              135deg,
              rgba(255,255,255,.08),
              rgba(255,255,255,.02)
            );
          font-size: 21px;
        }

        .confirmation-evidence-info {
          min-width: 0;
          flex: 1;
        }

        .confirmation-evidence-title {
          font-size: 12px;
          font-weight: 750;
        }

        .confirmation-evidence-meta {
          margin-top: 3px;
          color: var(--muted);
          font-size: 10px;
          line-height: 1.35;
        }

        .confirmation-verified {
          color: var(--accent);
          font-size: 10px;
          font-weight: 800;
        }

        .confirmation-impact {
          margin-bottom: 14px;
          padding: 13px;
          border: 1px solid rgba(244,189,69,.15);
          border-radius: 15px;
          background: rgba(244,189,69,.045);
        }

        .confirmation-impact-title {
          margin-bottom: 8px;
          color: var(--gold);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .6px;
        }

        .confirmation-impact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }

        .confirmation-impact-item {
          padding: 9px 10px;
          border-radius: 10px;
          background: rgba(0,0,0,.10);
        }

        .confirmation-impact-label {
          color: var(--muted);
          font-size: 9px;
        }

        .confirmation-impact-value {
          margin-top: 3px;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 13px;
          font-weight: 800;
        }

        .confirmation-impact-value.positive {
          color: var(--win);
        }

        .confirmation-impact-value.negative {
          color: var(--loss);
        }

        .confirmation-actions {
          margin-top: auto;
          padding-top: 12px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .confirmation-button {
          width: 100%;
          min-height: 52px;
          border-radius: 14px;
          font: inherit;
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
          transition:
            background 140ms ease,
            border-color 140ms ease,
            transform 140ms ease;
        }

        .confirmation-button:active {
          transform: scale(.985);
        }

        .confirmation-button-primary {
          border: 0;
          background: var(--accent);
          color: #fff;
          box-shadow: 0 10px 28px rgba(16,185,129,.16);
        }

        .confirmation-button-primary:hover {
          background: var(--accent-dark);
        }

        .confirmation-button-secondary {
          border: 1px solid var(--line);
          background: var(--surface-2);
          color: var(--text);
        }

        .confirmation-button-secondary:hover {
          background: rgba(255,255,255,.045);
          border-color: rgba(255,255,255,.18);
        }

        .confirmation-icon-button:focus-visible,
        .confirmation-button:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 3px;
        }

        @media (min-width: 700px) {
          .match-confirmation-screen {
            align-items: center;
            justify-content: center;
            padding: 32px;
          }

          .confirmation-shell {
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

      <div className="confirmation-shell">
        <header className="confirmation-topbar">
          <button
            type="button"
            className="confirmation-icon-button"
            aria-label="Close match confirmation"
            onClick={onConfirmResult}
          >
            ✕
          </button>

          <div className="confirmation-top-title">Match Result</div>

          <div aria-hidden="true" />
        </header>

        <div className="confirmation-label">Result submitted by Tunde_K</div>

        <section className="confirmation-result">
          <div className="confirmation-result-icon" aria-hidden="true">
            ✓
          </div>

          <h1 className="confirmation-title">Tunde_K submitted a result</h1>

          <p className="confirmation-subtitle">
            Review the score and screenshot evidence below before confirming
            the result.
          </p>
        </section>

        <section className="confirmation-score-card">
          <div className="confirmation-card-label">SUBMITTED SCORE</div>

          <div className="confirmation-score">
            <div className="confirmation-score-player">
              <div className="confirmation-score-name">Tunde_K</div>
              <div className="confirmation-score-number winner">3</div>
            </div>

            <div className="confirmation-score-separator">—</div>

            <div className="confirmation-score-player">
              <div className="confirmation-score-name">You</div>
              <div className="confirmation-score-number loser">1</div>
            </div>
          </div>
        </section>

        <section className="confirmation-evidence">
          <div className="confirmation-card-label">SCREENSHOT EVIDENCE</div>

          <div className="confirmation-evidence-row">
            <div className="confirmation-evidence-thumb" aria-hidden="true">
              🖼️
            </div>

            <div className="confirmation-evidence-info">
              <div className="confirmation-evidence-title">
                Match result screenshot
              </div>
              <div className="confirmation-evidence-meta">
                Submitted by Tunde_K · Evidence attached
              </div>
            </div>

            <div className="confirmation-verified">✓</div>
          </div>
        </section>

        <section className="confirmation-impact">
          <div className="confirmation-impact-title">
            LEADERBOARD IMPACT
          </div>

          <div className="confirmation-impact-grid">
            <div className="confirmation-impact-item">
              <div className="confirmation-impact-label">Tunde_K</div>
              <div className="confirmation-impact-value positive">
                +3 points
              </div>
            </div>

            <div className="confirmation-impact-item">
              <div className="confirmation-impact-label">You</div>
              <div className="confirmation-impact-value negative">
                −3 points
              </div>
            </div>
          </div>
        </section>

        <div className="confirmation-actions">
          <button
            type="button"
            className="confirmation-button confirmation-button-primary"
            onClick={onConfirmResult}
          >
            Confirm Result
          </button>

          <button
            type="button"
            className="confirmation-button confirmation-button-secondary"
            onClick={onContestResult}
          >
            Contest Result
          </button>
        </div>
      </div>
    </main>
  );
}

export default MatchConfirmationScreen;
