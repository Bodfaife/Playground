import React, { useState } from 'react';

export type MatchRoomScreenProps = {
  onBack?: () => void;
  onSubmitResult?: (score: { you: number; opponent: number }) => void;
};

export function MatchRoomScreen({
  onBack,
  onSubmitResult,
}: MatchRoomScreenProps): JSX.Element {
  const [matchEnded, setMatchEnded] = useState(false);
  const [yourScore, setYourScore] = useState(3);
  const [opponentScore, setOpponentScore] = useState(1);
  const [screenshotAttached, setScreenshotAttached] = useState(false);

  const submitResult = () => {
    onSubmitResult?.({
      you: yourScore,
      opponent: opponentScore,
    });
  };

  return (
    <main className="match-room-screen">
      <style>{`
        .match-room-screen {
          --bg: #07110d;
          --surface: #0d1814;
          --surface-2: #111e18;
          --surface-3: #18251f;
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

        .match-room-shell {
          width: 100%;
          max-width: 480px;
          min-height: 100dvh;
          margin: 0 auto;
          padding: 28px 24px 24px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
        }

        .match-room-topbar {
          display: grid;
          grid-template-columns: 40px 1fr 40px;
          align-items: center;
          gap: 10px;
          margin-bottom: 4px;
        }

        .match-room-icon-button {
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

        .match-room-icon-button:hover {
          background: rgba(255,255,255,.055);
        }

        .match-room-icon-button:active {
          transform: scale(.96);
        }

        .match-room-title {
          text-align: center;
          font-size: 14px;
          font-weight: 750;
        }

        .match-room-label {
          margin: 9px 0 22px;
          text-align: center;
          color: var(--faint);
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 10px;
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        .match-room-players {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          gap: 12px;
          padding: 20px 10px;
          border: 1px solid var(--line);
          border-radius: 18px;
          background: var(--surface);
        }

        .match-room-player {
          text-align: center;
        }

        .match-room-avatar {
          width: 58px;
          height: 58px;
          margin: 0 auto 8px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(16,185,129,.25);
          border-radius: 50%;
          background: rgba(16,185,129,.08);
          color: var(--accent);
          font-size: 15px;
          font-weight: 850;
        }

        .match-room-player-name {
          font-size: 12px;
          font-weight: 800;
        }

        .match-room-player-tier {
          margin-top: 3px;
          color: var(--muted);
          font-size: 10px;
        }

        .match-room-vs {
          color: var(--faint);
          font-size: 12px;
          font-weight: 850;
        }

        .match-room-game {
          margin-top: 12px;
          padding: 13px 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border: 1px solid var(--line);
          border-radius: 14px;
          background: var(--surface-2);
          font-size: 12px;
          font-weight: 750;
        }

        .match-room-code {
          margin-top: 12px;
          padding: 16px;
          border: 1px dashed rgba(16,185,129,.34);
          border-radius: 15px;
          background: rgba(16,185,129,.045);
          text-align: center;
        }

        .match-room-code-label {
          color: var(--muted);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .match-room-code-value {
          margin-top: 7px;
          color: var(--accent);
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 22px;
          font-weight: 850;
          letter-spacing: 2px;
        }

        .match-room-reminder {
          margin-top: 12px;
          padding: 12px 13px;
          border-radius: 12px;
          background: var(--surface-2);
          color: var(--muted);
          font-size: 10.5px;
          line-height: 1.5;
          text-align: center;
        }

        .match-room-status {
          margin-top: 18px;
          padding: 14px;
          border: 1px solid rgba(0,217,160,.16);
          border-radius: 15px;
          background: rgba(0,217,160,.045);
        }

        .match-room-status-title {
          color: var(--win);
          font-size: 10px;
          font-weight: 850;
          letter-spacing: .7px;
        }

        .match-room-status-copy {
          margin-top: 5px;
          color: var(--muted);
          font-size: 11px;
          line-height: 1.5;
        }

        .match-room-score {
          margin-top: 12px;
          padding: 15px;
          border: 1px solid var(--line);
          border-radius: 16px;
          background: var(--surface);
        }

        .match-room-score-label {
          margin-bottom: 12px;
          color: var(--faint);
          font-size: 9px;
          font-weight: 850;
          letter-spacing: 1px;
        }

        .match-room-score-grid {
          display: grid;
          grid-template-columns: 1fr 32px 1fr;
          align-items: center;
          gap: 8px;
        }

        .match-room-score-player {
          text-align: center;
        }

        .match-room-score-name {
          color: var(--muted);
          font-size: 10px;
        }

        .match-room-score-number {
          margin-top: 5px;
          color: var(--text);
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 30px;
          line-height: 1;
          font-weight: 850;
        }

        .match-room-score-number.you {
          color: var(--win);
        }

        .match-room-score-separator {
          color: var(--faint);
          text-align: center;
          font-weight: 800;
        }

        .match-room-evidence {
          margin-top: 12px;
          padding: 13px;
          display: flex;
          align-items: center;
          gap: 11px;
          border: 1px solid var(--line);
          border-radius: 14px;
          background: var(--surface-2);
        }

        .match-room-evidence-thumb {
          width: 48px;
          height: 48px;
          flex: none;
          display: grid;
          place-items: center;
          border-radius: 10px;
          background: rgba(255,255,255,.055);
          font-size: 20px;
        }

        .match-room-evidence-info {
          min-width: 0;
          flex: 1;
        }

        .match-room-evidence-title {
          font-size: 11.5px;
          font-weight: 750;
        }

        .match-room-evidence-meta {
          margin-top: 3px;
          color: var(--muted);
          font-size: 9.5px;
        }

        .match-room-attach {
          min-height: 34px;
          padding: 0 10px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 9px;
          background: transparent;
          color: var(--text);
          font: inherit;
          font-size: 10px;
          font-weight: 750;
          cursor: pointer;
        }

        .match-room-attach.attached {
          color: var(--accent);
          border-color: rgba(16,185,129,.3);
          background: rgba(16,185,129,.07);
        }

        .match-room-submit {
          width: 100%;
          min-height: 54px;
          margin-top: auto;
          padding-top: 12px;
          border: 0;
          border-radius: 14px;
          background: var(--accent);
          color: #fff;
          font: inherit;
          font-size: 14px;
          font-weight: 850;
          cursor: pointer;
          box-shadow: 0 10px 28px rgba(16,185,129,.16);
          transition: background 140ms ease, transform 140ms ease;
        }

        .match-room-submit:hover {
          background: var(--accent-dark);
        }

        .match-room-submit:active,
        .match-room-attach:active {
          transform: scale(.985);
        }

        .match-room-footer-note {
          margin-top: 10px;
          color: var(--faint);
          font-size: 9.5px;
          line-height: 1.45;
          text-align: center;
        }

        .match-room-icon-button:focus-visible,
        .match-room-attach:focus-visible,
        .match-room-submit:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 3px;
        }

        @media (min-width: 700px) {
          .match-room-screen {
            align-items: center;
            justify-content: center;
            padding: 32px;
          }

          .match-room-shell {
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

      <div className="match-room-shell">
        <header className="match-room-topbar">
          <button
            type="button"
            className="match-room-icon-button"
            aria-label="Leave match room"
            onClick={onBack}
          >
            ‹
          </button>

          <div className="match-room-title">Match Room</div>

          <div aria-hidden="true" />
        </header>

        <div className="match-room-label">
          EA SPORTS FC 26 · RANKED 1V1
        </div>

        <section className="match-room-players">
          <div className="match-room-player">
            <div className="match-room-avatar">YU</div>
            <div className="match-room-player-name">You</div>
            <div className="match-room-player-tier">Diamond</div>
          </div>

          <div className="match-room-vs">VS</div>

          <div className="match-room-player">
            <div className="match-room-avatar">TK</div>
            <div className="match-room-player-name">Tunde_K</div>
            <div className="match-room-player-tier">Gold</div>
          </div>
        </section>

        <div className="match-room-game">
          <span aria-hidden="true">⚽</span>
          <span>EA Sports FC 26 · Ranked 1v1</span>
        </div>

        <section className="match-room-code">
          <div className="match-room-code-label">LOBBY CODE</div>
          <div className="match-room-code-value">7X29-QL</div>
        </section>

        <div className="match-room-reminder">
          📸 Remember to capture the final-score screen after the match.
          You&apos;ll need the screenshot when submitting your result.
        </div>

        {matchEnded && (
          <>
            <section className="match-room-status">
              <div className="match-room-status-title">
                MATCH ENDED
              </div>

              <div className="match-room-status-copy">
                Enter the final score exactly as shown in your game and attach
                the final-score screenshot before submitting.
              </div>
            </section>

            <section className="match-room-score">
              <div className="match-room-score-label">FINAL SCORE</div>

              <div className="match-room-score-grid">
                <div className="match-room-score-player">
                  <div className="match-room-score-name">You</div>
                  <div className="match-room-score-number you">
                    {yourScore}
                  </div>
                </div>

                <div className="match-room-score-separator">—</div>

                <div className="match-room-score-player">
                  <div className="match-room-score-name">Tunde_K</div>
                  <div className="match-room-score-number">
                    {opponentScore}
                  </div>
                </div>
              </div>
            </section>

            <section className="match-room-evidence">
              <div className="match-room-evidence-thumb" aria-hidden="true">
                {screenshotAttached ? '✓' : '🖼️'}
              </div>

              <div className="match-room-evidence-info">
                <div className="match-room-evidence-title">
                  Final-score screenshot
                </div>

                <div className="match-room-evidence-meta">
                  {screenshotAttached
                    ? 'Screenshot attached and ready to submit'
                    : 'Required for result verification'}
                </div>
              </div>

              <button
                type="button"
                className={`match-room-attach ${
                  screenshotAttached ? 'attached' : ''
                }`}
                onClick={() => setScreenshotAttached((value) => !value)}
              >
                {screenshotAttached ? 'Attached' : 'Attach'}
              </button>
            </section>
          </>
        )}

        {!matchEnded && (
          <div className="match-room-status" style={{ marginTop: 18 }}>
            <div className="match-room-status-title">
              READY TO PLAY
            </div>

            <div className="match-room-status-copy">
              Use the lobby code above to enter the match. When the game ends,
              return here to submit the final score and screenshot.
            </div>
          </div>
        )}

        <button
          type="button"
          className="match-room-submit"
          onClick={() => {
            if (!matchEnded) {
              setMatchEnded(true);
              return;
            }

            submitResult();
          }}
        >
          {matchEnded ? 'Submit Result' : 'Match Ended'}
        </button>

        <div className="match-room-footer-note">
          Results are automatically confirmed after 24 hours if the opponent
          does not contest them.
        </div>
      </div>
    </main>
  );
}

export default MatchRoomScreen;