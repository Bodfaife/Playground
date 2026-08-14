import React, { useState } from "react";

type CommunityType = "Game" | "City" | "School" | "Country" | "Interest";

export default function CreateCommunityScreen(): JSX.Element {
  const [name, setName] = useState("");
  const [type, setType] = useState<CommunityType>("Game");
  const [game, setGame] = useState("EA Sports FC 26");
  const [description, setDescription] = useState("");
  const [publicCommunity, setPublicCommunity] = useState(true);
  const [autoLeaderboard, setAutoLeaderboard] = useState(true);
  const [approvalRequired, setApprovalRequired] = useState(false);
  const [banner, setBanner] = useState<File | null>(null);

  const canCreate = name.trim().length > 0;

  const handleBanner = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setBanner(file);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!canCreate) return;

    // Replace with your API/create-community action.
    console.log({
      name,
      type,
      game,
      description,
      publicCommunity,
      autoLeaderboard,
      approvalRequired,
      banner,
    });
  };

  return (
    <main className="create-community-screen">
      <header className="create-topbar">
        <button type="button" className="icon-button" aria-label="Close">
          ✕
        </button>
        <h1>Create Community</h1>
        <div className="topbar-spacer" />
      </header>

      <form className="create-form" onSubmit={handleSubmit}>
        <section className="form-section">
          <label className="field-label" htmlFor="community-banner">
            BANNER
          </label>

          <label className={`banner-upload ${banner ? "has-file" : ""}`}>
            <input
              id="community-banner"
              type="file"
              accept="image/*"
              onChange={handleBanner}
            />
            <span>{banner ? banner.name : "📷 Add a banner image"}</span>
          </label>
        </section>

        <section className="form-section">
          <label className="field-label" htmlFor="community-name">
            COMMUNITY NAME
          </label>
          <input
            id="community-name"
            className="text-field"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Port Harcourt Grinders"
            maxLength={80}
          />
        </section>

        <section className="form-section">
          <span className="field-label">BUILT AROUND</span>

          <div className="chip-row">
            {(["Game", "City", "School", "Country", "Interest"] as CommunityType[]).map(
              (option) => (
                <button
                  key={option}
                  type="button"
                  className={`chip ${type === option ? "selected" : ""}`}
                  onClick={() => setType(option)}
                >
                  {option}
                </button>
              )
            )}
          </div>
        </section>

        <section className="form-section">
          <label className="field-label" htmlFor="primary-game">
            PRIMARY GAME
          </label>

          <select
            id="primary-game"
            className="text-field select-field"
            value={game}
            onChange={(event) => setGame(event.target.value)}
          >
            <option>EA Sports FC 26</option>
            <option>Call of Duty Mobile</option>
            <option>Clash Royale</option>
            <option>Other</option>
          </select>
        </section>

        <section className="form-section">
          <label className="field-label" htmlFor="description">
            DESCRIPTION
          </label>

          <textarea
            id="description"
            className="text-field description-field"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="What's this community about?"
            maxLength={500}
          />
        </section>

        <section className="form-section">
          <span className="field-label">SETTINGS</span>

          <ToggleRow
            title="Public community"
            description="Anyone can find and join"
            enabled={publicCommunity}
            onToggle={() => setPublicCommunity((value) => !value)}
          />

          <ToggleRow
            title="Auto-generate internal leaderboard"
            description="Ranks members using their existing match history"
            enabled={autoLeaderboard}
            onToggle={() => setAutoLeaderboard((value) => !value)}
          />

          <ToggleRow
            title="Require approval to join"
            enabled={approvalRequired}
            onToggle={() => setApprovalRequired((value) => !value)}
          />
        </section>

        <button
          type="submit"
          className="create-button"
          disabled={!canCreate}
        >
          Create Community
        </button>
      </form>
    </main>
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
      <span className="toggle-copy">
        <strong>{title}</strong>
        {description && <small>{description}</small>}
      </span>

      <span
        className={`switch ${enabled ? "on" : "off"}`}
        aria-hidden="true"
      >
        <span />
      </span>
    </button>
  );
}

export const createCommunityStyles = `
.create-community-screen {
  min-height: 100dvh;
  background: #0B0D12;
  color: #EDEFF5;
  font-family: Inter, system-ui, sans-serif;
  overflow-y: auto;
}

.create-topbar {
  position: sticky;
  top: 0;
  z-index: 20;
  height: 58px;
  padding: 10px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(11, 13, 18, .95);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid #262B39;
}

.create-topbar h1 {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
}

.icon-button,
.topbar-spacer {
  width: 38px;
  height: 38px;
}

.icon-button {
  border: 1px solid #262B39;
  border-radius: 12px;
  background: #191D28;
  color: #EDEFF5;
  font-size: 17px;
  cursor: pointer;
}

.create-form {
  padding: 4px 22px 30px;
}

.form-section {
  margin-top: 16px;
}

.field-label {
  display: block;
  margin-bottom: 7px;
  color: #8B92A7;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .03em;
}

.banner-upload {
  height: 96px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  border: 1.5px dashed #262B39;
  border-radius: 14px;
  background: #12151D;
  color: #565D72;
  font-size: 12px;
  text-align: center;
  cursor: pointer;
  overflow: hidden;
}

.banner-upload input {
  display: none;
}

.banner-upload.has-file {
  border-style: solid;
  border-color: #6C5CE7;
  color: #EDEFF5;
}

.text-field {
  width: 100%;
  min-height: 48px;
  padding: 13px 15px;
  border: 1px solid #262B39;
  border-radius: 13px;
  outline: none;
  background: #12151D;
  color: #EDEFF5;
  font: inherit;
  font-size: 13px;
}

.text-field::placeholder {
  color: #565D72;
}

.text-field:focus {
  border-color: #6C5CE7;
}

.select-field {
  appearance: auto;
}

.description-field {
  min-height: 96px;
  resize: vertical;
}

.chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  padding: 9px 14px;
  border: 1.5px solid #262B39;
  border-radius: 11px;
  background: #12151D;
  color: #8B92A7;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.chip.selected {
  border-color: #6C5CE7;
  background: #6C5CE733;
  color: #EDEFF5;
}

.toggle-row {
  width: 100%;
  min-height: 66px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-top: 8px;
  padding: 13px 15px;
  border: 1px solid #262B39;
  border-radius: 13px;
  background: #12151D;
  color: #EDEFF5;
  text-align: left;
  cursor: pointer;
}

.toggle-copy {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.toggle-copy strong {
  font-size: 12.5px;
}

.toggle-copy small {
  color: #8B92A7;
  font-size: 10.5px;
  line-height: 1.4;
}

.switch {
  width: 40px;
  height: 22px;
  flex: 0 0 40px;
  position: relative;
  border-radius: 999px;
  background: #222736;
}

.switch span {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff;
  transition: transform .18s ease;
}

.switch.on {
  background: #6C5CE7;
}

.switch.on span {
  transform: translateX(18px);
}

.create-button {
  width: 100%;
  min-height: 50px;
  margin-top: 22px;
  border: 0;
  border-radius: 14px;
  background: #6C5CE7;
  color: #fff;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
}

.create-button:disabled {
  opacity: .45;
  cursor: not-allowed;
}

@media (min-width: 700px) {
  .create-community-screen {
    max-width: 520px;
    margin: 0 auto;
    border-left: 1px solid #262B39;
    border-right: 1px solid #262B39;
  }
}
`;
