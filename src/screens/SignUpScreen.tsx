import React from 'react';

export type SignUpScreenProps = {
  email: string;
  password: string;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onContinue: () => void;
  onSocialContinue: () => void;
  onBackToWelcome: () => void;
};

export function SignUpScreen({
  email,
  password,
  onEmailChange,
  onPasswordChange,
  onContinue,
  onSocialContinue,
  onBackToWelcome,
}: SignUpScreenProps): JSX.Element {
  return (
    <main className="signup-screen">
      <style>{`
        .signup-screen {
          --bg: #07110d;
          --surface: #0d1814;
          --text: #f4f8f5;
          --muted: #9baaa1;
          --faint: #6f7d75;
          --accent: #10b981;
          --accent-dark: #059669;
          --border: rgba(255,255,255,.11);

          min-height: 100dvh;
          width: 100%;
          box-sizing: border-box;
          background:
            radial-gradient(
              circle at 50% 0%,
              rgba(16,185,129,.08),
              transparent 42%
            ),
            var(--bg);
          color: var(--text);
          overflow-y: auto;
        }

        .signup-shell {
          width: 100%;
          max-width: 480px;
          min-height: 100dvh;
          margin: 0 auto;
          padding: 28px 24px 30px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
        }

        .signup-header {
          padding-top: 18px;
          margin-bottom: 28px;
        }

        .signup-back {
          width: 40px;
          height: 40px;
          margin-bottom: 28px;
          display: grid;
          place-items: center;
          border: 1px solid var(--border);
          border-radius: 12px;
          background: transparent;
          color: var(--text);
          font-size: 21px;
          cursor: pointer;
          transition: background 140ms ease, transform 140ms ease;
        }

        .signup-back:hover {
          background: rgba(255,255,255,.045);
        }

        .signup-back:active {
          transform: scale(.96);
        }

        .signup-eyebrow {
          margin-bottom: 8px;
          color: var(--accent);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.3px;
        }

        .signup-title {
          margin: 0;
          font-size: clamp(30px, 7vw, 38px);
          line-height: 1.08;
          letter-spacing: -1.1px;
          font-weight: 800;
        }

        .signup-subtitle {
          max-width: 360px;
          margin: 12px 0 0;
          color: var(--muted);
          font-size: 14px;
          line-height: 1.55;
        }

        .signup-form {
          display: flex;
          flex-direction: column;
        }

        .signup-social {
          width: 100%;
          min-height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-bottom: 10px;
          border: 1px solid var(--border);
          border-radius: 14px;
          background: var(--surface);
          color: var(--text);
          font: inherit;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: background 140ms ease, border-color 140ms ease;
        }

        .signup-social:hover {
          background: rgba(255,255,255,.045);
          border-color: rgba(255,255,255,.18);
        }

        .signup-social-icon {
          font-size: 17px;
          line-height: 1;
        }

        .signup-divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 22px 0;
          color: var(--faint);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .signup-divider-line {
          flex: 1;
          height: 1px;
          background: var(--border);
        }

        .signup-field-label {
          margin: 0 0 8px;
          color: var(--muted);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .signup-field {
          width: 100%;
          min-height: 52px;
          box-sizing: border-box;
          margin-bottom: 18px;
          padding: 0 15px;
          border: 1px solid var(--border);
          border-radius: 14px;
          outline: none;
          background: var(--surface);
          color: var(--text);
          font: inherit;
          font-size: 14px;
          transition:
            border-color 140ms ease,
            box-shadow 140ms ease,
            background 140ms ease;
        }

        .signup-field::placeholder {
          color: var(--faint);
        }

        .signup-field:focus {
          border-color: rgba(16,185,129,.7);
          box-shadow: 0 0 0 3px rgba(16,185,129,.10);
          background: #0f1d17;
        }

        .signup-actions {
          margin-top: auto;
          padding-top: 22px;
        }

        .signup-continue {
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

        .signup-continue:hover {
          background: var(--accent-dark);
        }

        .signup-continue:active {
          transform: scale(.985);
        }

        .signup-switch {
          margin: 15px 0 0;
          text-align: center;
          color: var(--muted);
          font-size: 12px;
        }

        .signup-login {
          padding: 0 0 0 5px;
          border: 0;
          background: transparent;
          color: var(--accent);
          font: inherit;
          font-weight: 750;
          cursor: pointer;
        }

        .signup-back:focus-visible,
        .signup-social:focus-visible,
        .signup-field:focus-visible,
        .signup-continue:focus-visible,
        .signup-login:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 3px;
        }

        @media (min-width: 700px) {
          .signup-screen {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 32px;
          }

          .signup-shell {
            min-height: min(760px, calc(100dvh - 64px));
            padding: 40px;
            border: 1px solid var(--border);
            border-radius: 32px;
            background: rgba(7,17,13,.78);
            box-shadow: 0 30px 100px rgba(0,0,0,.32);
            backdrop-filter: blur(18px);
          }
        }
      `}</style>

      <div className="signup-shell">
        <header className="signup-header">
          <button
            type="button"
            className="signup-back"
            aria-label="Back to welcome"
            onClick={onBackToWelcome}
          >
            ‹
          </button>

          <div className="signup-eyebrow">GET STARTED</div>
          <h1 className="signup-title">Create your account</h1>
          <p className="signup-subtitle">
            Takes about a minute. You&apos;ll set up your gaming profile next.
          </p>
        </header>

        <form
          className="signup-form"
          onSubmit={(event) => {
            event.preventDefault();
            onContinue();
          }}
        >
          <button
            type="button"
            className="signup-social"
            onClick={onSocialContinue}
          >
            <span className="signup-social-icon" aria-hidden="true">🟢</span>
            Continue with Google
          </button>

          <button
            type="button"
            className="signup-social"
            onClick={onSocialContinue}
          >
            <span className="signup-social-icon" aria-hidden="true"></span>
            Continue with Apple
          </button>

          <div className="signup-divider" aria-hidden="true">
            <span className="signup-divider-line" />
            <span>OR</span>
            <span className="signup-divider-line" />
          </div>

          <label className="signup-field-label" htmlFor="signup-email">
            PHONE OR EMAIL
          </label>

          <input
            id="signup-email"
            className="signup-field"
            value={email}
            onChange={(event) => onEmailChange(event.target.value)}
            placeholder="you@example.com"
            type="email"
            autoComplete="email"
          />

          <label className="signup-field-label" htmlFor="signup-password">
            PASSWORD
          </label>

          <input
            id="signup-password"
            className="signup-field"
            value={password}
            onChange={(event) => onPasswordChange(event.target.value)}
            placeholder="Minimum 8 characters"
            type="password"
            autoComplete="new-password"
            minLength={8}
          />

          <div className="signup-actions">
            <button type="submit" className="signup-continue">
              Continue
            </button>

            <p className="signup-switch">
              Already have an account?
              <button
                type="button"
                className="signup-login"
                onClick={onBackToWelcome}
              >
                Log in
              </button>
            </p>
          </div>
        </form>
      </div>
    </main>
  );
}

export default SignUpScreen;