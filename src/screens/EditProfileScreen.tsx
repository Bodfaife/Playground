import React, { useState } from "react";

const games = ["EA Sports FC 26", "Call of Duty Mobile", "Clash Royale"];

export default function EditProfileScreen(): JSX.Element {
  const [displayName, setDisplayName] = useState("Yusuf Ade");
  const [username, setUsername] = useState("yusuf_ade");
  const [country, setCountry] = useState("Nigeria");
  const [bio, setBio] = useState("Competitive EA FC player. Always looking for good H2H.");
  const [favoriteGames, setFavoriteGames] = useState<string[]>(["EA Sports FC 26"]);
  const [publicProfile, setPublicProfile] = useState(true);
  const [showOnline, setShowOnline] = useState(true);
  const [showMatchHistory, setShowMatchHistory] = useState(true);
  const [saved, setSaved] = useState(false);

  const toggleGame = (game: string) => {
    setFavoriteGames((current) =>
      current.includes(game)
        ? current.filter((item) => item !== game)
        : [...current, game]
    );
  };

  return (
    <main className="edit-profile-screen">
      <header className="edit-profile-topbar">
        <button className="icon-button" aria-label="Go back">←</button>
        <h1>Edit Profile</h1>
        <button className="save-link" onClick={() => setSaved(true)}>Save</button>
      </header>

      <form
        className="profile-form"
        onSubmit={(event) => {
          event.preventDefault();
          setSaved(true);
        }}
      >
        <section className="avatar-section">
          <div className="profile-avatar">YA</div>
          <button type="button" className="change-photo">Change photo</button>
        </section>

        <Field label="DISPLAY NAME">
          <input
            className="text-field"
            value={displayName}
            onChange={(event) => setDisplayName(event.target.value)}
          />
        </Field>

        <Field label="USERNAME">
          <input
            className="text-field"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </Field>

        <Field label="COUNTRY">
          <select
            className="text-field"
            value={country}
            onChange={(event) => setCountry(event.target.value)}
          >
            <option>Nigeria</option>
            <option>Ghana</option>
            <option>United Kingdom</option>
            <option>United States</option>
          </select>
        </Field>

        <Field label="BIO">
          <textarea
            className="text-field bio-field"
            value={bio}
            maxLength={160}
            onChange={(event) => setBio(event.target.value)}
          />
          <div className="character-count">{bio.length}/160</div>
        </Field>

        <section className="form-section">
          <span className="field-label">FAVORITE GAMES</span>
          <div className="game-list">
            {games.map((game) => (
              <button
                type="button"
                key={game}
                className={`game-option ${favoriteGames.includes(game) ? "selected" : ""}`}
                onClick={() => toggleGame(game)}
              >
                <span>{game}</span>
                <span className="check">{favoriteGames.includes(game) ? "✓" : ""}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="form-section">
          <span className="field-label">PRIVACY</span>

          <ToggleRow
            title="Public profile"
            description="Anyone can view your profile"
            enabled={publicProfile}
            onToggle={() => setPublicProfile((value) => !value)}
          />

          <ToggleRow
            title="Show online status"
            enabled={showOnline}
            onToggle={() => setShowOnline((value) => !value)}
          />

          <ToggleRow
            title="Show match history"
            enabled={showMatchHistory}
            onToggle={() => setShowMatchHistory((value) => !value)}
          />
        </section>

        <button className="save-button" type="submit">
          Save Changes
        </button>

        {saved && <div className="saved-message">Profile changes saved.</div>}
      </form>
    </main>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}): JSX.Element {
  return (
    <section className="form-section">
      <label className="field-label">{label}</label>
      {children}
    </section>
  );
}

function ToggleRow({
  title,
  description,
  enabled,
  onToggle,
}: {
  title: string;
  description?: string;
  enabled: boolean;
  onToggle: () => void;
}): JSX.Element {
  return (
    <button type="button" className="toggle-row" onClick={onToggle}>
      <span>
        <strong>{title}</strong>
        {description && <small>{description}</small>}
      </span>
      <span className={`switch ${enabled ? "on" : ""}`}>
        <i />
      </span>
    </button>
  );
}

export const editProfileStyles = `
.edit-profile-screen{min-height:100dvh;background:#0B0D12;color:#EDEFF5;font-family:Inter,system-ui,sans-serif;overflow-y:auto}
.edit-profile-topbar{position:sticky;top:0;z-index:20;height:58px;padding:10px 18px;display:flex;align-items:center;justify-content:space-between;background:rgba(11,13,18,.95);backdrop-filter:blur(16px);border-bottom:1px solid #262B39}
.edit-profile-topbar h1{margin:0;font-size:14px}.icon-button{width:38px;height:38px;border:1px solid #262B39;border-radius:12px;background:#191D28;color:#EDEFF5;font-size:18px;cursor:pointer}.save-link{border:0;background:transparent;color:#A78BFA;font-size:12px;font-weight:800;cursor:pointer}
.profile-form{padding:8px 20px 30px}.avatar-section{display:flex;flex-direction:column;align-items:center;padding:14px 0 10px}.profile-avatar{width:78px;height:78px;display:grid;place-items:center;border-radius:50%;background:#222736;color:#EDEFF5;font-size:24px;font-weight:800}.change-photo{margin-top:8px;border:0;background:transparent;color:#A78BFA;font-size:11px;font-weight:800;cursor:pointer}
.form-section{margin-top:16px}.field-label{display:block;margin-bottom:7px;color:#8B92A7;font-size:10.5px;font-weight:800;letter-spacing:.04em}.text-field{width:100%;min-height:46px;padding:12px 14px;border:1px solid #262B39;border-radius:12px;outline:none;background:#12151D;color:#EDEFF5;font:inherit;font-size:12.5px}.text-field:focus{border-color:#6C5CE7}.bio-field{min-height:90px;resize:vertical}.character-count{text-align:right;margin-top:4px;color:#565D72;font-size:9px}
.game-list{display:flex;flex-direction:column;gap:7px}.game-option{display:flex;align-items:center;justify-content:space-between;width:100%;padding:12px 13px;border:1px solid #262B39;border-radius:12px;background:#12151D;color:#EDEFF5;text-align:left;font-size:11.5px;cursor:pointer}.game-option.selected{border-color:#6C5CE7;background:#6C5CE722}.check{color:#A78BFA;font-weight:900}
.toggle-row{width:100%;min-height:60px;display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:7px;padding:11px 13px;border:1px solid #262B39;border-radius:12px;background:#12151D;color:#EDEFF5;text-align:left;cursor:pointer}.toggle-row>span:first-child{display:flex;flex-direction:column;gap:3px}.toggle-row strong{font-size:11.5px}.toggle-row small{color:#8B92A7;font-size:9.5px}.switch{width:40px;height:22px;flex:0 0 40px;position:relative;border-radius:999px;background:#222736}.switch i{position:absolute;top:2px;left:2px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .18s}.switch.on{background:#6C5CE7}.switch.on i{transform:translateX(18px)}
.save-button{width:100%;min-height:48px;margin-top:22px;border:0;border-radius:13px;background:#6C5CE7;color:#fff;font-size:13px;font-weight:800;cursor:pointer}.saved-message{margin-top:9px;text-align:center;color:#00D9A3;font-size:10px}
@media (min-width:700px){.edit-profile-screen{max-width:520px;margin:0 auto;border-left:1px solid #262B39;border-right:1px solid #262B39}}
`;

