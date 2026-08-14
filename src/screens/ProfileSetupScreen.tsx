import React from 'react';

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
    <main className="profile-setup-screen">
      <style>{`
        .profile-setup-screen {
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
          display: flex;
          flex-direction: column;
          background:
            radial-gradient(
              circle at 50% 0%,
              rgba(16,185,129,.08),
              transparent 40%
            ),
            var(--bg);
          color: var(--text);
          overflow-y: auto;
        }

        .profile-setup-shell {
          width: 100%;
          max-width: 520px;
          min-height: 100dvh;
          margin: 0 auto;
          padding: 28px 24px 24px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
        }

        .profile-progress {
          display: flex;
          gap: 6px;
          margin: 4px 0 30px;
        }

        .profile-progress-dot {
          height: 4px;
          flex: 1;
          max-width: 90px;
          border-radius: 99px;
          background: rgba(255,255,255,.10);
        }

        .profile-progress-dot.active {
          background: var(--accent);
        }

        .profile-heading {
          margin-bottom: 22px;
        }

        .profile-eyebrow {
          margin-bottom: 8px;
          color: var(--accent);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.1px;
        }

        .profile-title {
          margin: 0;
          font-size: clamp(30px, 7vw, 38px);
          line-height: 1.08;
          letter-spacing: -1.1px;
          font-weight: 800;
        }

        .profile-subtitle {
          max-width: 390px;
          margin: 12px 0 0;
          color: var(--muted);
          font-size: 14px;
          line-height: 1.55;
        }

        .profile-avatar-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin: 0 0 24px;
        }

        .profile-avatar-button {
          position: relative;
          width: 82px;
          height: 82px;
          margin-bottom: 10px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(16,185,129,.28);
          border-radius: 50%;
          background: rgba(16,185,129,.09);
          color: var(--text);
          font-size: 25px;
          cursor: pointer;
          box-shadow: 0 0 0 8px rgba(16,185,129,.025);
          transition: transform 140ms ease, background 140ms ease;
        }

        .profile-avatar-button:hover {
          background: rgba(16,185,129,.14);
        }

        .profile-avatar-button:active {
          transform: scale(.96);
        }

        .profile-avatar-edit {
          position: absolute;
          right: -2px;
          bottom: 1px;
          width: 25px;
          height: 25px;
          display: grid;
          place-items: center;
          border: 3px solid var(--bg);
          border-radius: 50%;
          background: var(--accent);
          color: #fff;
          font-size: 11px;
          font-style: normal;
          font-weight: 900;
        }

        .profile-avatar-label {
          color: var(--muted);
          font-size: 11.5px;
          font-weight: 600;
        }

        .profile-form {
          display: flex;
          flex-direction: column;
        }

        .profile-field-label {
          margin: 0 0 8px;
          color: var(--muted);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .profile-field {
          width: 100%;
          min-height: 52px;
          box-sizing: border-box;
          margin-bottom: 17px;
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

        .profile-field::placeholder,
        .profile-textarea::placeholder {
          color: var(--faint);
        }

        .profile-field:focus,
        .profile-textarea:focus {
          border-color: rgba(16,185,129,.7);
          box-shadow: 0 0 0 3px rgba(16,185,129,.10);
          background: #0f1d17;
        }

        .profile-country {
          width: 100%;
          min-height: 52px;
          box-sizing: border-box;
          margin-bottom: 17px;
          padding: 0 15px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border: 1px solid var(--border);
          border-radius: 14px;
          background: var(--surface);
          color: var(--text);
          font: inherit;
          font-size: 14px;
          cursor: pointer;
          transition: background 140ms ease, border-color 140ms ease;
        }

        .profile-country:hover {
          background: rgba(255,255,255,.035);
          border-color: rgba(255,255,255,.18);
        }

        .profile-country-arrow {
          color: var(--faint);
          font-size: 20px;
          line-height: 1;
        }

        .profile-textarea {
          width: 100%;
          min-height: 96px;
          box-sizing: border-box;
          resize: vertical;
          margin-bottom: 5px;
          padding: 13px 15px;
          border: 1px solid var(--border);
          border-radius: 14px;
          outline: none;
          background: var(--surface);
          color: var(--text);
          font: inherit;
          font-size: 14px;
          line-height: 1.5;
          transition:
            border-color 140ms ease,
            box-shadow 140ms ease,
            background 140ms ease;
        }

        .profile-charcount {
          align-self: flex-end;
          margin-bottom: 18px;
          color: var(--faint);
          font-size: 10px;
        }

        .profile-bottom {
          margin-top: auto;
          padding-top: 8px;
        }

        .profile-continue {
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

        .profile-continue:hover {
          background: var(--accent-dark);
        }

        .profile-continue:active {
          transform: scale(.985);
        }

        .profile-avatar-button:focus-visible,
        .profile-country:focus-visible,
        .profile-field:focus-visible,
        .profile-textarea:focus-visible,
        .profile-continue:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 3px;
        }

        @media (min-width: 700px) {
          .profile-setup-screen {
            align-items: center;
            justify-content: center;
            padding: 32px;
          }

          .profile-setup-shell {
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

      <div className="profile-setup-shell">
        <div className="profile-progress" aria-label="Setup step 2 of 3">
          <div className="profile-progress-dot active" />
          <div className="profile-progress-dot active" />
          <div className="profile-progress-dot" />
        </div>

        <section className="profile-heading">
          <div className="profile-eyebrow">STEP 2 OF 3</div>

          <h1 className="profile-title">Build your profile</h1>

          <p className="profile-subtitle">
            This is your gaming identity — how opponents and communities will
            see you.
          </p>
        </section>

        <section className="profile-avatar-section">
          <button
            type="button"
            className="profile-avatar-button"
            aria-label="Add profile photo"
          >
            📷
            <span className="profile-avatar-edit" aria-hidden="true">
              ✎
            </span>
          </button>

          <span className="profile-avatar-label">
            Add profile photo
          </span>
        </section>

        <div className="profile-form">
          <label className="profile-field-label" htmlFor="profile-username">
            USERNAME
          </label>

          <input
            id="profile-username"
            className="profile-field"
            value={username}
            onChange={(event) => onUsernameChange(event.target.value)}
            autoComplete="username"
          />

          <label className="profile-field-label" htmlFor="profile-display-name">
            DISPLAY NAME
          </label>

          <input
            id="profile-display-name"
            className="profile-field"
            value={displayName}
            onChange={(event) => onDisplayNameChange(event.target.value)}
            placeholder="How others see your name"
          />

          <div className="profile-field-label">COUNTRY</div>

          <button type="button" className="profile-country">
            <span>🇳🇬 Nigeria</span>
            <span className="profile-country-arrow" aria-hidden="true">
              ›
            </span>
          </button>

          <label className="profile-field-label" htmlFor="profile-bio">
            BIO
          </label>

          <textarea
            id="profile-bio"
            className="profile-textarea"
            maxLength={160}
            value={bio}
            onChange={(event) => onBioChange(event.target.value)}
            placeholder="Tell the Playground community about yourself"
          />

          <div className="profile-charcount">
            {bio.length} / 160
          </div>
        </div>

        <div className="profile-bottom">
          <button
            type="button"
            className="profile-continue"
            onClick={onContinue}
          >
            Continue
          </button>
        </div>
      </div>
    </main>
  );
}

export default ProfileSetupScreen;