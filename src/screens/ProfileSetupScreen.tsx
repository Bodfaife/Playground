import React from 'react';
import './PlaygroundOnboardingSetup.css';
import { PhoneFrame } from './OnboardingShell';

export type ProfileSetupScreenProps = {
  username: string;
  displayName: string;
  bio: string;
  onUsernameChange: (value: string) => void;
  onDisplayNameChange: (value: string) => void;
  onBioChange: (value: string) => void;
  onContinue: () => void;
};

export function ProfileSetupScreen({
  username,
  displayName,
  bio,
  onUsernameChange,
  onDisplayNameChange,
  onBioChange,
  onContinue,
}: ProfileSetupScreenProps): JSX.Element {
  return (
    <PhoneFrame label="Setup · Step 2 of 3" caption={"04 — Build Profile\nUsername, display name, country, bio, avatar"}>
      <div className="progress">
        <div className="dot on" />
        <div className="dot on" />
        <div className="dot" />
      </div>

      <div className="form-wrap" style={{ paddingTop: 0 }}>
        <div className="step-head">
          <div className="step-eyebrow">STEP 2 OF 3</div>
          <div className="step-title">Build your profile</div>
          <div className="step-sub">
            This is your gaming identity — how opponents and communities will see you.
          </div>
        </div>

        <div className="avatar-pick">
          <button type="button" className="avatar-circle" aria-label="Add profile photo">
            📷
            <span className="avatar-edit">✎</span>
          </button>
          <div style={{ fontSize: '11.5px', color: 'var(--text-dim)', fontWeight: 600 }}>
            Add profile photo
          </div>
        </div>

        <label className="field-label" htmlFor="username">
          USERNAME
        </label>
        <input
          id="username"
          className="field"
          value={username}
          onChange={(event) => onUsernameChange(event.target.value)}
        />

        <label className="field-label" htmlFor="display-name">
          DISPLAY NAME
        </label>
        <input
          id="display-name"
          className="field"
          value={displayName}
          onChange={(event) => onDisplayNameChange(event.target.value)}
          placeholder="How others see your name"
        />

        <div className="field-label">COUNTRY</div>
        <button type="button" className="country-row">
          <span style={{ fontSize: '13px' }}>🇳🇬 Nigeria</span>
          <span style={{ color: 'var(--text-faint)' }}>›</span>
        </button>

        <label className="field-label" htmlFor="bio">
          BIO
        </label>
        <textarea
          id="bio"
          className="textarea"
          maxLength={160}
          value={bio}
          onChange={(event) => onBioChange(event.target.value)}
        />
        <div className="charcount">{bio.length} / 160</div>

        <div className="bottom-actions">
          <button type="button" className="btn btn-primary" style={{ width: '100%' }} onClick={onContinue}>
            Continue
          </button>
        </div>
      </div>
    </PhoneFrame>
  );
}
