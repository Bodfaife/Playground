import React from 'react';

export type MatchDetailReceiptScreenProps = {
  onBack?: () => void;
  onDone?: () => void;
};

export function MatchDetailReceiptScreen({
  onBack,
  onDone,
}: MatchDetailReceiptScreenProps): JSX.Element {
  return (
    <main className="match-receipt-screen">
      <style>{`
        .match-receipt-screen {
          --bg: #07110d;
          --surface: #0d1814;
          --surface-2: #111e18;
          --surface-3: #18251f;
          --text: #f4f8f5;
          --muted: #9baaa1;
          --faint: #68766e;
          --accent: #10b981;
          --win: #00d9a0;
          --line: rgba(255,255,255,.11);

          min-height: 100dvh;
          width: 100%;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          background:
            radial-gradient(
              circle at 50% 5%,
              rgba(16,185,129,.075),
              transparent 38%
            ),
            var(--bg);
          color: var(--text);
          overflow-y: auto;
        }

        .receipt-shell {
          width: 100%;
          max-width: 480px;
          min-height: 100dvh;
          margin: 0 auto;
          padding: 28px 24px 24px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
        }

        .receipt-topbar {
          display: grid;
          grid-template-columns: 40px 1fr 40px;
          align-items: center;
          gap: 10px;
        }

        .receipt-back {
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          border: 1px solid var(--line);
          border-radius: 12px;
          background: var(--surface-2);
          color: var(--muted);
          font: inherit;
          font-size: 17px;
          cursor: pointer;
        }

        .receipt-back:hover {
          background: rgba(255,255,255,.055);
        }

        .receipt-title {
          text-align: center;
          font-size: 14px;
          font-weight: 800;
        }

        .receipt-label {
          margin: 9px 0 22px;
          text-align: center;
          color: var(--faint);
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 10px;
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        .receipt-result {
          text-align: center;
          padding: 4px 0 20px;
        }

        .receipt-check {
          width: 62px;
          height: 62px;
          margin: 0 auto 15px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(0,217,160,.24);
          border-radius: 50%;
          background: rgba(0,217,160,.075);
          color: var(--win);
          font-size: 25px;
          box-shadow: 0 0 0 8px rgba(0,217,160,.018);
        }

        .receipt-heading {
          margin: 0;
          font-size: 27px;
          line-height: 1.1;
          letter-spacing: -.7px;
          font-weight: 850;
        }

        .receipt-copy {
          max-width: 360px;
          margin: 8px auto 0;
          color: var(--muted);
          font-size: 11.5px;
          line-height: 1.5;
        }

        .receipt-score-card {
          padding: 17px;
          border: 1px solid var(--line);
          border-radius: 18px;
          background: var(--surface);
        }

        .receipt-section-label {
          margin-bottom: 12px;
          color: var(--faint);
          font-size: 9.5px;
          font-weight: 850;
          letter-spacing: .9px;
          text-transform: uppercase;
        }

        .receipt-score {
          display: grid;
          grid-template-columns: 1fr 32px 1fr;
          align-items: center;
          gap: 8px;
        }

        .receipt-player {
          text-align: center;
        }

        .receipt-avatar {
          width: 44px;
          height: 44px;
          margin: 0 auto 7px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: var(--surface-3);
          color: var(--muted);
          font-size: 11px;
          font-weight: 850;
        }

        .receipt-player-name {
          font-size: 11px;
          font-weight: 750;
        }

        .receipt-player-result {
          margin-top: 4px;
          color: var(--muted);
          font-size: 9px;
        }

        .receipt-number {
          margin-top: 7px;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 30px;
          line-height: 1;
          font-weight: 850;
        }

        .receipt-number.winner {
          color: var(--win);
        }

        .receipt-vs {
          color: var(--faint);
          text-align: center;
          font-size: 11px;
          font-weight: 850;
        }

        .receipt-meta {
          margin-top: 12px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 9px;
        }

        .receipt-meta-item {
          padding: 10px;
          border-radius: 11px;
          background: var(--surface-2);
          text-align: center;
        }

        .receipt-meta-label {
          color: var(--faint);
          font-size: 8.5px;
          font-weight: 750;
        }

        .receipt-meta-value {
          margin-top: 3px;
          font-size: 10.5px;
          font-weight: 750;
        }

        .receipt-points {
          margin-top: 12px;
          padding: 13px;
          border: 1px solid rgba(0,217,160,.15);
          border-radius: 14px;
          background: rgba(0,217,160,.045);
        }

        .receipt-points-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .receipt-points-label {
          color: var(--muted);
          font-size: 10px;
        }

        .receipt-points-value {
          color: var(--win);
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 14px;
          font-weight: 850;
        }

        .receipt-divider {
          height: 1px;
          margin: 13px 0;
          background: var(--line);
        }

        .receipt-info {
          margin-top: 12px;
          padding: 14px;
          border: 1px solid var(--line);
          border-radius: 15px;
          background: var(--surface-2);
        }

        .receipt-info-row {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          padding: 6px 0;
        }

        .receipt-info-row + .receipt-info-row {
          border-top: 1px solid rgba(255,255,255,.055);
        }

        .receipt-info-label {
          color: var(--muted);
          font-size: 9.5px;
        }

        .receipt-info-value {
          color: var(--text);
          font-size: 9.5px;
          font-weight: 700;
          text-align: right;
        }

        .receipt-actions {
          margin-top: auto;
          padding-top: 18px;
        }

        .receipt-done {
          width: 100%;
          min-height: 53px;
          border: 0;
          border-radius: 14px;
          background: var(--accent);
          color: #fff;
          font: inherit;
          font-size: 13px;
          font-weight: 850;
          cursor: pointer;
          box-shadow: 0 10px 28px rgba(16,185,129,.16);
          transition: background 140ms ease, transform 140ms ease;
        }

        .receipt-done:hover {
          background: #059669;
        }

        .receipt-done:active {
          transform: scale(.985);
        }

        .receipt-footnote {
          margin-top: 9px;
          color: var(--faint);
          font-size: 9.5px;
          line-height: 1.45;
          text-align: center;
        }

        .receipt-back:focus-visible,
        .receipt-done:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 3px;
        }

        @media (min-width: 700px) {
          .match-receipt-screen {
            align-items: center;
            justify-content: center;
            padding: 32px;
          }

          .receipt-shell {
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

      <div className="receipt-shell">
        <header className="receipt-topbar">
          <button
            type="button"
            className="receipt-back"
            aria-label="Go back"
            onClick={onBack}
          >
            ←
          </button>

          <div className="receipt-title">Match Detail</div>

          <div aria-hidden="true" />
        </header>

        <div className="receipt-label">Match Detail / Receipt</div>

        <section className="receipt-result">
          <div className="receipt-check" aria-hidden="true">
            ✓
          </div>

          <h1 className="receipt-heading">Match Finalized</h1>

          <p className="receipt-copy">
            The dispute has been resolved and this match result is now
            recorded on both players&apos; profiles.
          </p>
        </section>

        <section className="receipt-score-card">
          <div className="receipt-section-label">FINAL RESULT</div>

          <div className="receipt-score">
            <div className="receipt-player">
              <div className="receipt-avatar">YU</div>
              <div className="receipt-player-name">You</div>
              <div className="receipt-player-result">Winner</div>
              <div className="receipt-number winner">3</div>
            </div>

            <div className="receipt-vs">VS</div>

            <div className="receipt-player">
              <div className="receipt-avatar">TK</div>
              <div className="receipt-player-name">Tunde_K</div>
              <div className="receipt-player-result">Opponent</div>
              <div className="receipt-number">1</div>
            </div>
          </div>

          <div className="receipt-meta">
            <div className="receipt-meta-item">
              <div className="receipt-meta-label">GAME</div>
              <div className="receipt-meta-value">EA Sports FC 26</div>
            </div>

            <div className="receipt-meta-item">
              <div className="receipt-meta-label">MODE</div>
              <div className="receipt-meta-value">Ranked 1v1</div>
            </div>
          </div>

          <div className="receipt-points">
            <div className="receipt-points-row">
              <div className="receipt-points-label">
                Points earned
              </div>
              <div className="receipt-points-value">+3 pts</div>
            </div>

            <div className="receipt-divider" />

            <div className="receipt-points-row">
              <div className="receipt-points-label">
                Result status
              </div>
              <div className="receipt-points-value">Confirmed</div>
            </div>
          </div>
        </section>

        <section className="receipt-info">
          <div className="receipt-info-row">
            <div className="receipt-info-label">Opponent</div>
            <div className="receipt-info-value">Tunde_K</div>
          </div>

          <div className="receipt-info-row">
            <div className="receipt-info-label">Match type</div>
            <div className="receipt-info-value">Challenge</div>
          </div>

          <div className="receipt-info-row">
            <div className="receipt-info-label">Verification</div>
            <div className="receipt-info-value">Dispute resolved</div>
          </div>

          <div className="receipt-info-row">
            <div className="receipt-info-label">Receipt status</div>
            <div className="receipt-info-value">Final</div>
          </div>
        </section>

        <div className="receipt-actions">
          <button
            type="button"
            className="receipt-done"
            onClick={onDone}
          >
            Done
          </button>

          <div className="receipt-footnote">
            This match is now part of your official match history.
          </div>
        </div>
      </div>
    </main>
  );
}

export default MatchDetailReceiptScreen;
