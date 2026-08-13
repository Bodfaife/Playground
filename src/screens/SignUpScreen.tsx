import React from 'react';
import './PlaygroundOnboardingSetup.css';
import { PhoneFrame } from './OnboardingShell';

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
    <PhoneFrame label="Sign Up" caption={"02 — Sign Up\nSocial auth first, email/password fallback"}>
      <div className="form-wrap">
        <div className="step-head" style={{ marginTop: '24px' }}>
          <div className="step-eyebrow">GET STARTED</div>
          <div className="step-title">Create your account</div>
          <div className="step-sub">
            Takes about a minute. You'll set up your gaming profile next.
          </div>
        </div>

        <button type="button" className="social-btn" onClick={onSocialContinue}>
          🟢 Continue with Google
        </button>
        <button type="button" className="social-btn" onClick={onSocialContinue}>
          Continue with Apple
        </button>

        <div className="divider-row">
          <div className="ln" />
          <span>OR</span>
          <div className="ln" />
        </div>

        <label className="field-label" htmlFor="signup-email">
          PHONE OR EMAIL
        </label>
        <input
          id="signup-email"
          className="field"
          value={email}
          onChange={(event) => onEmailChange(event.target.value)}
          placeholder="you@example.com"
          type="email"
        />

        <label className="field-label" htmlFor="signup-password">
          PASSWORD
        </label>
        <input
          id="signup-password"
          className="field"
          value={password}
          onChange={(event) => onPasswordChange(event.target.value)}
          placeholder="Minimum 8 characters"
          type="password"
        />

        <div className="bottom-actions">
          <button type="button" className="btn btn-primary" style={{ width: '100%' }} onClick={onContinue}>
            Continue
          </button>
          <div className="switch-line">
            Already have an account?
            <button
              type="button"
              onClick={onBackToWelcome}
              style={{
                background: 'none',
                border: 0,
                color: 'var(--accent)',
                fontWeight: 700,
                cursor: 'pointer',
                paddingLeft: '6px',
              }}
            >
              Log in
            </button>
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
