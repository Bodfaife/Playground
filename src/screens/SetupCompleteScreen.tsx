import React from 'react';
import './PlaygroundOnboardingSetup.css';
import { PhoneFrame } from './OnboardingShell';

export type Opponent = {
  initials: string;
  name: string;
  meta: string;
};

export type SetupCompleteScreenProps = {
  username: string;
  opponents: Opponent[];
  addedOpponents: string[];
  onToggleOpponent: (name: string) => void;
  onGoHome: () => void;
};

export function SetupCompleteScreen({
  username,
  opponents,
  addedOpponents,
  onToggleOpponent,
  onGoHome,
}: SetupCompleteScreenProps): JSX.Element {
  return (
    <PhoneFrame label="Setup Complete" caption={"06 — Onboarding Complete\nImmediately surfaces suggested opponents to drive first Challenge"}>
      <div className="complete-hero">
        <div className="burst">🎉</div>
        <div className="step-title">You're all set, {username || 'You_Underscore'}</div>
        <div className="step-sub" style={{ margin: '8px auto 0' }}>
          Here are a few players near your skill level in the games you picked. Send your first challenge to get on the board.
        </div>
      </div>

      <div style={{ padding: '18px 0 0' }}>
        {opponents.map((opponent) => {
          const added = addedOpponents.includes(opponent.name);
          return (
            <div className="opp-row" key={opponent.name}>
              <div className="opp-avatar">{opponent.initials}</div>
              <div style={{ flex: 1 }}>
                <div className="opp-name">{opponent.name}</div>
                <div className="opp-meta">{opponent.meta}</div>
              </div>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => onToggleOpponent(opponent.name)}>
                {added ? 'Added' : 'Add'}
              </button>
            </div>
          );
        })}
      </div>

      <div className="bottom-actions" style={{ padding: '20px 24px 24px', marginTop: 'auto' }}>
        <button type="button" className="btn btn-primary" style={{ width: '100%' }} onClick={onGoHome}>
          Go to Home Feed
        </button>
      </div>
    </PhoneFrame>
  );
}
