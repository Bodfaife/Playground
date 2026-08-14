import React, { useState } from "react";

export default function PublicProfileViewScreen(): JSX.Element {
  const [connected, setConnected] = useState(false);
  const [messageSent, setMessageSent] = useState(false);

  return (
    <main className="public-profile-screen">
      <header className="public-profile-topbar">
        <button className="icon-button" aria-label="Go back">←</button>
        <h1>Profile</h1>
        <button className="icon-button" aria-label="More options">•••</button>
      </header>

      <section className="profile-hero">
        <div className="profile-avatar">YA</div>
        <div className="tier-badge">DIAMOND</div>
        <h2>Yusuf Ade</h2>
        <span className="username">@yusuf_ade</span>
        <p className="bio">Competitive EA FC player. Always looking for good H2H.</p>
        <div className="profile-meta"><span>🇳🇬 Nigeria</span><span>•</span><span>842 global rank</span></div>
        <div className="profile-actions">
          <button className={`primary-action ${connected ? "connected" : ""}`} onClick={() => setConnected(v => !v)}>
            {connected ? "Connected" : "Challenge"}
          </button>
          <button className="secondary-action" onClick={() => setMessageSent(true)}>Message</button>
        </div>
        {messageSent && <div className="action-feedback">Message action selected.</div>}
      </section>

      <section className="stats-grid">
        <Stat value="68%" label="Win Rate" />
        <Stat value="42–19" label="H2H Record" />
        <Stat value="92" label="Trust Score" />
      </section>

      <section className="profile-section">
        <div className="section-heading"><h3>MUTUAL CONNECTIONS</h3><span>12 mutuals</span></div>
        <div className="mutual-row">
          <div className="mutual-avatars"><span>AR</span><span>TK</span><span>DM</span></div>
          <div><strong>12 mutual connections</strong><p>You both know Amaka_R and Tunde_K.</p></div>
        </div>
      </section>

      <section className="profile-section">
        <div className="section-heading"><h3>RECENT MATCHES</h3><span>EA SPORTS FC 26</span></div>
        <MatchRow opponent="Marcus_T" result="W" score="4–2" date="2h ago" />
        <MatchRow opponent="Kelechi_9" result="W" score="3–1" date="Yesterday" />
        <MatchRow opponent="SammyFC" result="L" score="1–2" date="2d ago" />
      </section>
    </main>
  );
}

function Stat({ value, label }: { value: string; label: string }): JSX.Element {
  return <div className="profile-stat"><strong>{value}</strong><span>{label}</span></div>;
}

function MatchRow({ opponent, result, score, date }: { opponent: string; result: "W" | "L"; score: string; date: string }): JSX.Element {
  return <article className="match-row"><div className={`result ${result.toLowerCase()}`}>{result}</div><div className="match-info"><strong>{opponent}</strong><span>{date}</span></div><strong className="match-score">{score}</strong></article>;
}

export const publicProfileStyles = `
.public-profile-screen{min-height:100dvh;background:#0B0D12;color:#EDEFF5;font-family:Inter,system-ui,sans-serif;overflow-y:auto}
.public-profile-topbar{position:sticky;top:0;z-index:20;height:58px;padding:10px 18px;display:flex;align-items:center;justify-content:space-between;background:rgba(11,13,18,.95);backdrop-filter:blur(16px);border-bottom:1px solid #262B39}
.public-profile-topbar h1{margin:0;font-size:14px}.icon-button{width:38px;height:38px;border:1px solid #262B39;border-radius:12px;background:#191D28;color:#EDEFF5;font-size:15px;cursor:pointer}
.profile-hero{display:flex;flex-direction:column;align-items:center;padding:22px 20px 18px;text-align:center}.profile-avatar{width:86px;height:86px;display:grid;place-items:center;border-radius:50%;background:#222736;color:#EDEFF5;font-size:25px;font-weight:800}
.tier-badge{margin-top:10px;padding:4px 9px;border-radius:999px;background:#A78BFA22;color:#A78BFA;font-size:9px;font-weight:900;letter-spacing:.06em}.profile-hero h2{margin:8px 0 0;font-size:22px}.username{margin-top:3px;color:#8B92A7;font-size:11px}.bio{max-width:300px;margin:10px 0 0;color:#8B92A7;font-size:11.5px;line-height:1.5}.profile-meta{display:flex;gap:8px;margin-top:9px;color:#565D72;font-size:9.5px}
.profile-actions{width:100%;max-width:330px;display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:18px}.primary-action,.secondary-action{min-height:44px;border-radius:12px;font-size:11.5px;font-weight:800;cursor:pointer}.primary-action{border:0;background:#6C5CE7;color:#fff}.primary-action.connected{background:#00D9A322;color:#00D9A3;border:1px solid #00D9A355}.secondary-action{border:1px solid #262B39;background:#191D28;color:#EDEFF5}.action-feedback{margin-top:8px;color:#00D9A3;font-size:9.5px}
.stats-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:0 18px 18px}.profile-stat{padding:13px 8px;text-align:center;border:1px solid #262B39;border-radius:13px;background:#12151D}.profile-stat strong{display:block;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:15px}.profile-stat span{display:block;margin-top:4px;color:#8B92A7;font-size:9px}
.profile-section{padding:0 18px;margin-bottom:20px}.section-heading{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}.section-heading h3{margin:0;color:#8B92A7;font-size:10px;letter-spacing:.05em}.section-heading span{color:#565D72;font-size:9px}.mutual-row{display:flex;align-items:center;gap:12px;padding:13px;border:1px solid #262B39;border-radius:13px;background:#12151D}.mutual-avatars{display:flex;padding-left:6px}.mutual-avatars span{width:29px;height:29px;margin-left:-6px;display:grid;place-items:center;border:2px solid #12151D;border-radius:50%;background:#222736;color:#EDEFF5;font-size:7.5px;font-weight:800}.mutual-row strong{font-size:11px}.mutual-row p{margin:3px 0 0;color:#8B92A7;font-size:9.5px}
.match-row{display:flex;align-items:center;gap:10px;margin-bottom:7px;padding:11px 12px;border:1px solid #262B39;border-radius:12px;background:#12151D}.result{width:27px;height:27px;display:grid;place-items:center;border-radius:8px;font-size:10px;font-weight:900}.result.w{background:#00D9A322;color:#00D9A3}.result.l{background:#FF475722;color:#FF6975}.match-info{flex:1;display:flex;flex-direction:column;gap:2px}.match-info strong{font-size:11px}.match-info span{color:#8B92A7;font-size:9px}.match-score{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px}
@media (min-width:700px){.public-profile-screen{max-width:520px;margin:0 auto;border-left:1px solid #262B39;border-right:1px solid #262B39}}
`;
