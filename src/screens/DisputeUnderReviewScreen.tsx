import React, { useState } from 'react';

export type DisputeUnderReviewScreenProps = {
  onBack?: () => void;
  onViewMatch?: () => void;
};

export function DisputeUnderReviewScreen({
  onBack,
  onViewMatch,
}: DisputeUnderReviewScreenProps): JSX.Element {
  const [viewed, setViewed] = useState(false);

  const handleViewMatch = () => {
    setViewed(true);
    onViewMatch?.();
  };

  return (
    <main className="dispute-review-screen">
      <style>{`
        .dispute-review-screen {
          --bg: #07110d;
          --surface: #0d1814;
          --surface-2: #111e18;
          --surface-3: #18251f;
          --text: #f4f8f5;
          --muted: #9baaa1;
          --faint: #68766e;
          --accent: #10b981;
          --accent-soft: rgba(16,185,129,.075);
          --warning: #f4bd45;
          --line: rgba(255,255,255,.11);

          min-height: 100dvh;
          width: 100%;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          background:
            radial-gradient(
              circle at 50% 5%,
              rgba(16,185,129,.07),
              transparent 38%
            ),
            var(--bg);
          color: var(--text);
          overflow-y: auto;
        }

        .review-shell {
          width: 100%;
          max-width: 480px;
          min-height: 100dvh;
          margin: 0 auto;
          padding: 28px 24px 24px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
        }

        .review-topbar {
          display: grid;
          grid-template-columns: 40px 1fr 40px;
          align-items: center;
          gap: 10px;
          margin-bottom: 4px;
        }

        .review-back {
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

        .review-back:hover {
          background: rgba(255,255,255,.055);
        }

        .review-title {
          text-align: center;
          font-size: 14px;
          font-weight: 800;
        }

        .review-label {
          margin: 9px 0 25px;
          text-align: center;
          color: var(--faint);
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 10px;
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        .review-status {
          text-align: center;
        }

        .review-status-icon {
          width: 66px;
          height: 66px;
          margin: 0 auto 17px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(16,185,129,.25);
          border-radius: 50%;
          background: var(--accent-soft);
          color: var(--accent);
          font-size: 25px;
          position: relative;
        }

        .review-status-icon::after {
          content: "";
          position: absolute;
          inset: -7px;
          border: 1px solid rgba(16,185,129,.08);
          border-radius: 50%;
        }

        .review-heading {
          margin: 0;
          font-size: 27px;
          line-height: 1.12;
          letter-spacing: -.7px;
          font-weight: 850;
        }

        .review-copy {
          max-width: 355px;
          margin: 9px auto 0;
          color: var(--muted);
          font-size: 11.5px;
          line-height: 1.55;
        }

        .review-card {
          margin-top: 23px;
          padding: 16px;
          border: 1px solid var(--line);
          border-radius: 17px;
          background: var(--surface);
        }

        .review-card-label {
          margin-bottom: 11px;
          color: var(--faint);
          font-size: 9.5px;
          font-weight: 850;
          letter-spacing: .9px;
          text-transform: uppercase;
        }

        .review-match-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .review-game-icon {
          width: 48px;
          height: 48px;
          flex: none;
          display: grid;
          place-items: center;
          border-radius: 11px;
          background: var(--surface-3);
          font-size: 20px;
        }

        .review-match-info {
          min-width: 0;
          flex: 1;
        }

        .review-match-title {
          font-size: 12px;
          font-weight: 800;
        }

        .review-match-meta {
          margin-top: 3px;
          color: var(--muted);
          font-size: 9.5px;
          line-height: 1.4;
        }

        .review-pill {
          padding: 5px 8px;
          border: 1px solid rgba(244,189,69,.16);
          border-radius: 999px;
          background: rgba(244,189,69,.045);
          color: var(--warning);
          font-size: 8.5px;
          font-weight: 850;
          white-space: nowrap;
        }

        .review-timeline {
          margin-top: 14px;
          padding: 14px;
          border: 1px solid var(--line);
          border-radius: 15px;
          background: var(--surface-2);
        }

        .review-step {
          display: grid;
          grid-template-columns: 20px 1fr;
          gap: 10px;
          position: relative;
        }

        .review-step + .review-step {
          margin-top: 14px;
        }

        .review-step:not(:last-child)::after {
          content: "";
          position: absolute;
          left: 9px;
          top: 20px;
          bottom: -14px;
          width: 1px;
          background: rgba(255,255,255,.10);
        }

        .review-dot {
          width: 20px;
          height: 20px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: var(--surface-3);
          color: var(--faint);
          font-size: 9px;
          font-weight: 850;
          z-index: 1;
        }

        .review-step.done .review-dot {
          background: rgba(16,185,129,.12);
          color: var(--accent);
        }

        .review-step.current .review-dot {
          border: 1px solid rgba(244,189,69,.35);
          background: rgba(244,189,69,.08);
          color: var(--warning);
        }

        .review-step-title {
          font-size: 10.5px;
          font-weight: 750;
        }

        .review-step-copy {
          margin-top: 2px;
          color: var(--muted);
          font-size: 9.5px;
          line-height: 1.4;
        }

        .review-note {
          margin-top: 14px;
          padding: 12px 13px;
          border-radius: 13px;
          background: var(--surface-2);
          color: var(--muted);
          font-size: 10px;
          line-height: 1.5;
          text-align: center;
        }

        .review-note strong {
          color: var(--text);
        }

        .review-button {
          width: 100%;
          min-height: 52px;
          margin-top: auto;
          padding: 0 16px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 14px;
          background: var(--surface-2);
          color: var(--text);
          font: inherit;
          font-size: 12.5px;
          font-weight: 800;
          cursor: pointer;
          transition: background 140ms ease, transform 140ms ease;
        }

        .review-button:hover {
          background: rgba(255,255,255,.05);
        }

        .review-button:active {
          transform: scale(.985);
        }

        .review-button.success {
          border-color: rgba(16,185,129,.25);
          background: rgba(16,185,129,.07);
          color: var(--accent);
        }

        .review-footer {
          margin-top: 9px;
          color: var(--faint);
          font-size: 9.5px;
          line-height: 1.45;
          text-align: center;
        }

        .review-back:focus-visible,
        .review-button:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 3px;
        }

        @media (min-width: 700px) {
          .dispute-review-screen {
            align-items: center;
            justify-content: center;
            padding: 32px;
          }

          .review-shell {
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

      <div className="review-shell">
        <header className="review-topbar">
          <button
            type="button"
            className="review-back"
            aria-label="Go back"
            onClick={onBack}
          >
            ←
          </button>

          <div className="review-title">Dispute Review</div>

          <div aria-hidden="true" />
        </header>

        <div className="review-label">Dispute · Under Review</div>

        <section className="review-status">
          <div className="review-status-icon" aria-hidden="true">
            ⏳
          </div>

          <h1 className="review-heading">Under Review</h1>

          <p className="review-copy">
            Your contest has been submitted successfully. The match is
            temporarily frozen while the evidence is reviewed.
          </p>
        </section>

        <section className="review-card">
          <div className="review-card-label">MATCH</div>

          <div className="review-match-row">
            <div className="review-game-icon" aria-hidden="true">
              ⚽
            </div>

            <div className="review-match-info">
              <div className="review-match-title">
                EA Sports FC 26 · Ranked 1v1
              </div>

              <div className="review-match-meta">
                You vs Tunde_K · Result disputed
              </div>
            </div>

            <div className="review-pill">FROZEN</div>
          </div>
        </section>

        <section className="review-timeline" aria-label="Review progress">
          <div className="review-step done">
            <div className="review-dot">✓</div>

            <div>
              <div className="review-step-title">
                Contest submitted
              </div>

              <div className="review-step-copy">
                Your dispute and evidence were received.
              </div>
            </div>
          </div>

          <div className="review-step current">
            <div className="review-dot">2</div>

            <div>
              <div className="review-step-title">
                Evidence being reviewed
              </div>

              <div className="review-step-copy">
                The submitted result and supporting evidence are being
                checked.
              </div>
            </div>
          </div>

          <div className="review-step">
            <div className="review-dot">3</div>

            <div>
              <div className="review-step-title">
                Final decision
              </div>

              <div className="review-step-copy">
                The match result will be finalized after the review.
              </div>
            </div>
          </div>
        </section>

        <div className="review-note">
          <strong>Your points and rank are temporarily protected.</strong>
          <br />
          No leaderboard change will be finalized while this dispute is
          under review.
        </div>

        <button
          type="button"
          className={`review-button ${viewed ? 'success' : ''}`}
          onClick={handleViewMatch}
        >
          {viewed ? 'Match Details Opened' : 'View Match Details'}
        </button>

        <div className="review-footer">
          You&apos;ll be notified when the review is resolved.
        </div>
      </div>
    </main>
  );
}

export default DisputeUnderReviewScreen;
