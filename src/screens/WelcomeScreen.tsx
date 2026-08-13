import React from 'react';
import './PlaygroundOnboardingSetup.css';
import { PhoneFrame } from './OnboardingShell';

export type WelcomeScreenProps = {
  onCreateAccount: () => void;
  onLogIn: () => void;
};

export function WelcomeScreen({ onCreateAccount, onLogIn }: WelcomeScreenProps): JSX.Element {
  return (
    <PhoneFrame
      label="Welcome"
      caption={"01 — Welcome\nFirst screen on cold open, no account yet"}
    >
      <div className="welcome-wrap">
        <div className="welcome-top">
          <div className="logo-badge">🎮</div>
          <div className="welcome-title">
            Play<span style={{ color: 'var(--accent)' }}>•</span>ground
          </div>
          <div className="welcome-sub">
            Find opponents, prove your skill, and build a reputation that follows you across every game.
          </div>
        </div>
        <div className="welcome-btns">
          <button type="button" className="btn btn-primary" onClick={onCreateAccount}>
            Create Account
          </button>
          <button type="button" className="btn btn-outline" onClick={onLogIn}>
            Log In
          </button>
          <div className="legal">
            By continuing you agree to Playground's<br />
            Terms of Service and Privacy Policy
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
