import React, { useState } from 'react';

export type DisputeSubmitEvidenceScreenProps = {
  onBack?: () => void;
  onSubmitContest?: (reason: string, evidenceAttached: boolean) => void;
};

const reasons = [
  'Score doesn’t match what happened',
  'We didn’t actually play this match',
  'Screenshot looks edited or reused',
  'Other',
];

export function DisputeSubmitEvidenceScreen({
  onBack,
  onSubmitContest,
}: DisputeSubmitEvidenceScreenProps): JSX.Element {
  const [selectedReason, setSelectedReason] = useState('');
  const [evidenceAttached, setEvidenceAttached] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const submitContest = () => {
    if (!selectedReason) return;

    setSubmitted(true);
    onSubmitContest?.(selectedReason, evidenceAttached);
  };

  return (
    <main className="dispute-submit-screen">
      <style>{`
        .dispute-submit-screen {
          --bg: #07110d;
          --surface: #0d1814;
          --surface-2: #111e18;
          --surface-3: #18251f;
          --text: #f4f8f5;
          --muted: #9baaa1;
          --faint: #68766e;
          --accent: #10b981;
          --accent-dark: #059669;
          --danger: #ff5261;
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
              rgba(255,82,97,.055),
              transparent 36%
            ),
            var(--bg);
          color: var(--text);
          overflow-y: auto;
        }

        .dispute-shell {
          width: 100%;
          max-width: 480px;
          min-height: 100dvh;
          margin: 0 auto;
          padding: 28px 24px 24px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
        }

        .dispute-topbar {
          display: grid;
          grid-template-columns: 40px 1fr 40px;
          align-items: center;
          gap: 10px;
          margin-bottom: 4px;
        }

        .dispute-back {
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
          transition: background 140ms ease, transform 140ms ease;
        }

        .dispute-back:hover {
          background: rgba(255,255,255,.055);
        }

        .dispute-back:active {
          transform: scale(.96);
        }

        .dispute-title {
          text-align: center;
          font-size: 14px;
          font-weight: 800;
        }

        .dispute-label {
          margin: 9px 0 22px;
          text-align: center;
          color: var(--faint);
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 10px;
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        .dispute-heading {
          margin: 0;
          text-align: center;
          font-size: 25px;
          line-height: 1.15;
          letter-spacing: -.5px;
          font-weight: 850;
        }

        .dispute-copy {
          max-width: 365px;
          margin: 9px auto 20px;
          color: var(--muted);
          font-size: 11.5px;
          line-height: 1.55;
          text-align: center;
        }

        .dispute-warning {
          margin-bottom: 18px;
          padding: 12px 13px;
          border: 1px solid rgba(244,189,69,.16);
          border-radius: 13px;
          background: rgba(244,189,69,.045);
          color: var(--muted);
          font-size: 10px;
          line-height: 1.5;
          text-align: center;
        }

        .dispute-warning strong {
          color: var(--warning);
        }

        .dispute-section {
          margin-bottom: 18px;
        }

        .dispute-section-title {
          margin-bottom: 9px;
          color: var(--faint);
          font-size: 9.5px;
          font-weight: 850;
          letter-spacing: .9px;
          text-transform: uppercase;
        }

        .dispute-reasons {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .dispute-reason {
          width: 100%;
          min-height: 48px;
          padding: 0 13px;
          display: flex;
          align-items: center;
          gap: 11px;
          border: 1px solid var(--line);
          border-radius: 13px;
          background: var(--surface);
          color: var(--text);
          font: inherit;
          font-size: 11.5px;
          font-weight: 650;
          text-align: left;
          cursor: pointer;
          transition:
            background 140ms ease,
            border-color 140ms ease,
            transform 140ms ease;
        }

        .dispute-reason:hover {
          background: rgba(255,255,255,.035);
        }

        .dispute-reason:active {
          transform: scale(.99);
        }

        .dispute-reason.selected {
          border-color: rgba(16,185,129,.48);
          background: rgba(16,185,129,.075);
        }

        .dispute-radio {
          width: 18px;
          height: 18px;
          flex: none;
          display: grid;
          place-items: center;
          border: 1.5px solid var(--faint);
          border-radius: 50%;
        }

        .dispute-reason.selected .dispute-radio {
          border-color: var(--accent);
        }

        .dispute-radio-inner {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: transparent;
        }

        .dispute-reason.selected .dispute-radio-inner {
          background: var(--accent);
        }

        .dispute-upload {
          min-height: 108px;
          padding: 15px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          gap: 12px;
          border: 1px dashed rgba(255,255,255,.17);
          border-radius: 14px;
          background: var(--surface);
        }

        .dispute-upload-icon {
          width: 48px;
          height: 48px;
          flex: none;
          display: grid;
          place-items: center;
          border-radius: 11px;
          background: var(--surface-3);
          font-size: 20px;
        }

        .dispute-upload-content {
          min-width: 0;
          flex: 1;
        }

        .dispute-upload-title {
          font-size: 11.5px;
          font-weight: 750;
        }

        .dispute-upload-copy {
          margin-top: 4px;
          color: var(--muted);
          font-size: 9.5px;
          line-height: 1.4;
        }

        .dispute-upload-button {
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

        .dispute-upload-button.attached {
          color: var(--accent);
          border-color: rgba(16,185,129,.3);
          background: rgba(16,185,129,.07);
        }

        .dispute-submit {
          width: 100%;
          min-height: 54px;
          margin-top: auto;
          padding: 0 18px;
          border: 0;
          border-radius: 14px;
          background: var(--danger);
          color: #fff;
          font: inherit;
          font-size: 13.5px;
          font-weight: 850;
          cursor: pointer;
          box-shadow: 0 10px 28px rgba(255,82,97,.12);
          transition:
            background 140ms ease,
            opacity 140ms ease,
            transform 140ms ease;
        }

        .dispute-submit:hover:not(:disabled) {
          background: #e94757;
        }

        .dispute-submit:active:not(:disabled) {
          transform: scale(.985);
        }

        .dispute-submit:disabled {
          cursor: not-allowed;
          opacity: .42;
        }

        .dispute-footnote {
          margin-top: 9px;
          color: var(--faint);
          font-size: 9.5px;
          line-height: 1.45;
          text-align: center;
        }

        .dispute-success {
          margin-top: auto;
          padding: 20px 16px;
          border: 1px solid rgba(0,217,160,.18);
          border-radius: 16px;
          background: rgba(0,217,160,.05);
          text-align: center;
        }

        .dispute-success-icon {
          width: 46px;
          height: 46px;
          margin: 0 auto 10px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: rgba(0,217,160,.09);
          color: #00d9a0;
          font-size: 19px;
        }

        .dispute-success-title {
          font-size: 14px;
          font-weight: 800;
        }

        .dispute-success-copy {
          margin-top: 5px;
          color: var(--muted);
          font-size: 10.5px;
          line-height: 1.45;
        }

        .dispute-back:focus-visible,
        .dispute-reason:focus-visible,
        .dispute-upload-button:focus-visible,
        .dispute-submit:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 3px;
        }

        @media (min-width: 700px) {
          .dispute-submit-screen {
            align-items: center;
            justify-content: center;
            padding: 32px;
          }

          .dispute-shell {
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

      <div className="dispute-shell">
        <header className="dispute-topbar">
          <button
            type="button"
            className="dispute-back"
            aria-label="Go back"
            onClick={onBack}
          >
            ←
          </button>

          <div className="dispute-title">Contest Result</div>

          <div aria-hidden="true" />
        </header>

        <div className="dispute-label">Dispute · Submit Evidence</div>

        {!submitted ? (
          <>
            <h1 className="dispute-heading">Contest this result</h1>

            <p className="dispute-copy">
              Tell us why you believe the submitted result is incorrect.
              Your evidence will be reviewed before the match is finalized.
            </p>

            <div className="dispute-warning">
              <strong>⚠ Contest carefully.</strong> False or misleading
              disputes can affect your Trust Score and may result in a rank
              penalty.
            </div>

            <section className="dispute-section">
              <div className="dispute-section-title">What&apos;s Wrong?</div>

              <div className="dispute-reasons">
                {reasons.map((reason) => {
                  const selected = selectedReason === reason;

                  return (
                    <button
                      key={reason}
                      type="button"
                      className={`dispute-reason ${
                        selected ? 'selected' : ''
                      }`}
                      aria-pressed={selected}
                      onClick={() => setSelectedReason(reason)}
                    >
                      <span className="dispute-radio" aria-hidden="true">
                        <span className="dispute-radio-inner" />
                      </span>

                      <span>{reason}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="dispute-section">
              <div className="dispute-section-title">
                Your Evidence
              </div>

              <div className="dispute-upload">
                <div className="dispute-upload-icon" aria-hidden="true">
                  {evidenceAttached ? '✓' : '📎'}
                </div>

                <div className="dispute-upload-content">
                  <div className="dispute-upload-title">
                    Screenshot or image
                  </div>

                  <div className="dispute-upload-copy">
                    Add evidence that helps explain why the submitted result
                    should be disputed.
                  </div>
                </div>

                <button
                  type="button"
                  className={`dispute-upload-button ${
                    evidenceAttached ? 'attached' : ''
                  }`}
                  onClick={() => setEvidenceAttached((value) => !value)}
                >
                  {evidenceAttached ? 'Attached' : 'Add'}
                </button>
              </div>
            </section>

            <button
              type="button"
              className="dispute-submit"
              disabled={!selectedReason}
              onClick={submitContest}
            >
              Submit Contest
            </button>

            <div className="dispute-footnote">
              Submitting sends the match into review. You can&apos;t change
              your dispute after submission.
            </div>
          </>
        ) : (
          <section className="dispute-success">
            <div className="dispute-success-icon">✓</div>

            <div className="dispute-success-title">
              Contest submitted
            </div>

            <div className="dispute-success-copy">
              Your evidence has been submitted. The match is now under review.
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default DisputeSubmitEvidenceScreen;
