import React, { useState } from "react";

type Badge = {
  id: number;
  icon: string;
  title: string;
  description: string;
  rarity: "Rare" | "Epic" | "Legendary";
  unlocked: boolean;
  progress?: number;
};

const initialBadges: Badge[] = [
  { id: 1, icon: "🔥", title: "Hot Streak", description: "Win 5 matches in a row", rarity: "Rare", unlocked: true },
  { id: 2, icon: "🏆", title: "Tournament Winner", description: "Win a community tournament", rarity: "Epic", unlocked: true },
  { id: 3, icon: "💎", title: "Diamond Mind", description: "Reach Diamond tier", rarity: "Legendary", unlocked: true },
  { id: 4, icon: "👑", title: "Top 100", description: "Reach top 100 global ranking", rarity: "Legendary", unlocked: false, progress: 42 },
];

export default function AchievementsScreen(): JSX.Element {
  const [badges, setBadges] = useState(initialBadges);

  const unlocked = badges.filter((badge) => badge.unlocked);
  const inProgress = badges.filter((badge) => !badge.unlocked);

  return (
    <main className="achievements-screen">
      <header className="achievements-topbar">
        <button className="icon-button" aria-label="Go back">←</button>
        <h1>Achievements</h1>
        <div className="topbar-spacer" />
      </header>

      <section className="achievement-summary">
        <div className="summary-number">{unlocked.length}</div>
        <div>
          <strong>Achievements unlocked</strong>
          <span>Keep playing to collect them all.</span>
        </div>
      </section>

      <section className="achievement-section">
        <div className="section-heading">
          <h2>UNLOCKED</h2>
          <span>{unlocked.length}</span>
        </div>

        <div className="badge-grid">
          {unlocked.map((badge) => (
            <article className="badge-card" key={badge.id}>
              <div className="badge-icon">{badge.icon}</div>
              <div className="badge-copy">
                <strong>{badge.title}</strong>
                <span>{badge.description}</span>
                <em className={`rarity ${badge.rarity.toLowerCase()}`}>{badge.rarity}</em>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="achievement-section">
        <div className="section-heading">
          <h2>IN PROGRESS</h2>
          <span>{inProgress.length}</span>
        </div>

        {inProgress.map((badge) => (
          <article className="progress-card" key={badge.id}>
            <div className="badge-icon locked">{badge.icon}</div>

            <div className="progress-copy">
              <div className="progress-title-row">
                <strong>{badge.title}</strong>
                <span>{badge.progress}%</span>
              </div>
              <span>{badge.description}</span>
              <div className="progress-track">
                <div style={{ width: `${badge.progress}%` }} />
              </div>
              <small>{badge.rarity}</small>
            </div>

            <button
              className="claim-button"
              disabled={(badge.progress ?? 0) < 100}
              onClick={() =>
                setBadges((current) =>
                  current.map((item) =>
                    item.id === badge.id
                      ? { ...item, unlocked: true, progress: 100 }
                      : item
                  )
                )
              }
            >
              {badge.progress === 100 ? "Claim" : "Locked"}
            </button>
          </article>
        ))}
      </section>
    </main>
  );
}

export const achievementsStyles = `
.achievements-screen{min-height:100dvh;background:#0B0D12;color:#EDEFF5;font-family:Inter,system-ui,sans-serif;overflow-y:auto}
.achievements-topbar{position:sticky;top:0;z-index:20;height:58px;padding:10px 18px;display:flex;align-items:center;justify-content:space-between;background:rgba(11,13,18,.95);backdrop-filter:blur(16px);border-bottom:1px solid #262B39}
.achievements-topbar h1{margin:0;font-size:14px}.icon-button,.topbar-spacer{width:38px;height:38px}.icon-button{border:1px solid #262B39;border-radius:12px;background:#191D28;color:#EDEFF5;font-size:18px;cursor:pointer}
.achievement-summary{display:flex;align-items:center;gap:13px;margin:16px 18px;padding:15px;border:1px solid #262B39;border-radius:15px;background:#12151D}
.summary-number{width:48px;height:48px;display:grid;place-items:center;border-radius:13px;background:#6C5CE733;color:#A78BFA;font-size:20px;font-weight:800}
.achievement-summary strong,.achievement-summary span{display:block}.achievement-summary strong{font-size:12.5px}.achievement-summary span{margin-top:3px;color:#8B92A7;font-size:10.5px}
.achievement-section{padding:0 18px;margin-bottom:22px}.section-heading{display:flex;align-items:center;justify-content:space-between;margin-bottom:9px}.section-heading h2{margin:0;color:#8B92A7;font-size:10.5px;letter-spacing:.05em}.section-heading span{color:#565D72;font-size:10px}
.badge-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px}.badge-card,.progress-card{border:1px solid #262B39;border-radius:14px;background:#12151D}.badge-card{min-height:160px;padding:13px;display:flex;flex-direction:column;justify-content:space-between}
.badge-icon{width:48px;height:48px;display:grid;place-items:center;border-radius:14px;background:#222736;font-size:23px}.badge-icon.locked{filter:grayscale(1);opacity:.55}
.badge-copy strong,.badge-copy span{display:block}.badge-copy strong{margin-top:12px;font-size:12px}.badge-copy span{margin-top:4px;color:#8B92A7;font-size:9.5px;line-height:1.35}
.rarity{display:inline-block;margin-top:7px;padding:3px 7px;border-radius:999px;background:#191D28;color:#A78BFA;font-size:8.5px;font-style:normal;font-weight:800}.rarity.rare{color:#4DA6FF}.rarity.epic{color:#A78BFA}.rarity.legendary{color:#FFC53D}
.progress-card{display:flex;align-items:center;gap:10px;margin-bottom:9px;padding:12px}.progress-copy{min-width:0;flex:1}.progress-title-row{display:flex;justify-content:space-between;gap:8px}.progress-title-row strong{font-size:11.5px}.progress-title-row span{color:#8B92A7;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:9px}.progress-copy>span{display:block;margin-top:4px;color:#8B92A7;font-size:9.5px}.progress-track{height:5px;margin-top:9px;overflow:hidden;border-radius:999px;background:#222736}.progress-track div{height:100%;border-radius:inherit;background:#6C5CE7}.progress-copy small{display:block;margin-top:5px;color:#FFC53D;font-size:8px;font-weight:800}
.claim-button{padding:7px 9px;border:1px solid #262B39;border-radius:9px;background:#191D28;color:#8B92A7;font-size:9px;font-weight:800}.claim-button:disabled{opacity:.55}
@media (min-width:700px){.achievements-screen{max-width:520px;margin:0 auto;border-left:1px solid #262B39;border-right:1px solid #262B39}}
`;

