import React from 'react';
import './PlaygroundOnboardingSetup.css';
import { PhoneFrame } from './OnboardingShell';

export type ConnectedAccountsScreenProps = {
  linkedAccounts: string[];
  onToggleAccount: (name: string) => void;
  onFinish: () => void;
  onSkip: () => void;
};

export function ConnectedAccountsScreen({
  linkedAccounts,
  onToggleAccount,
  onFinish,
  onSkip,
}: ConnectedAccountsScreenProps): JSX.Element {
  const accounts = [
    ['Clash Royale', '👑', 'Not linked · Official API', 'Link'],
    ['Call of Duty Mobile', '🎯', 'No public API · Enter ID manually', 'Add ID'],
    ['EA Sports FC 26', '⚽', 'No public API · Enter ID manually', 'Add ID'],
  ] as const;

  return (
    <PhoneFrame label="Setup · Step 3 of 3" caption={"05 — Connected Accounts\nVerified (API) vs. manual entry, set expectations upfront"}>
      <div className="progress">
        <div className="dot on" />
        <div className="dot on" />
        <div className="dot on" />
      </div>

      <div style={{ padding: '6px 24px 18px' }}>
        <div className="step-eyebrow">STEP 3 OF 3</div>
        <div className="step-title">Connect your accounts</div>
        <div className="step-sub">
          Link what you can — the rest you can add manually and verify through match history instead.
        </div>
      </div>

      {accounts.map(([name, icon, status, action]) => {
        const linked = linkedAccounts.includes(name);
        return (
          <div className="acct-row" key={name}>
            <div className="acct-icon">{icon}</div>
            <div style={{ flex: 1 }}>
              <div className="acct-name">{name}</div>
              <div className="acct-status status-linked">{linked ? 'Connected · Playground' : status}</div>
            </div>
            <button type="button" className="btn btn-ghost btn-sm acct-cta" onClick={() => onToggleAccount(name)}>
              {linked ? 'Unlink' : action}
            </button>
          </div>
        );
      })}

      <div className="info-note">
        ℹ️ Only Clash Royale shows a "Verified" badge from a linked account. Other stats are self-reported until you've built match history on Playground — that's what actually earns a "Playground Verified" badge.
      </div>

      <div className="bottom-actions" style={{ padding: '0 24px 24px', marginTop: 'auto' }}>
        <button type="button" className="btn btn-primary" style={{ width: '100%' }} onClick={onFinish}>
          Finish Setup
        </button>
        <button
          type="button"
          className="switch-line"
          onClick={onSkip}
          style={{ background: 'none', border: 0, cursor: 'pointer', width: '100%' }}
        >
          Skip for now
        </button>
      </div>
    </PhoneFrame>
  );
}
