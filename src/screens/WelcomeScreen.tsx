import React from 'react';
import './WelcomeScreen.css';

export type WelcomeScreenProps = {
  onCreateAccount: () => void;
  onLogIn: () => void;
};

export function WelcomeScreen({
  onCreateAccount,
  onLogIn,
}: WelcomeScreenProps): JSX.Element {
  return (
    <main className="welcome-screen">
      <div className="welcome-content">
        <section className="welcome-hero" aria-labelledby="welcome-title">
          <div className="welcome-logo" aria-hidden="true">
            <span>🎮</span>
          </div>

          <h1 id="welcome-title" className="welcome-title">
            Play<span>•</span>ground
          </h1>

          <p className="welcome-description">
            Find opponents, prove your skill, and build a reputation that
            follows you across every game.
          </p>
        </section>

        <section className="welcome-actions" aria-label="Account actions">
          <button
            type="button"
            className="welcome-button welcome-button-primary"
            onClick={onCreateAccount}
          >
            Create Account
          </button>

          <button
            type="button"
            className="welcome-button welcome-button-secondary"
            onClick={onLogIn}
          >
            Log In
          </button>

          <p className="welcome-legal">
            By continuing you agree to Playground&apos;s{' '}
            <button type="button" className="welcome-legal-link">
              Terms of Service
            </button>{' '}
            and{' '}
            <button type="button" className="welcome-legal-link">
              Privacy Policy
            </button>
          </p>
        </section>
      </div>
    </main>
  );
}

export default WelcomeScreen;