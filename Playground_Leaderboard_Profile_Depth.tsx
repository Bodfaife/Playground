import React, { useState } from "react";

const styles = String.raw`:root{
    --bg:#0B0D12; --surface:#12151D; --surface-2:#191D28; --surface-3:#222736; --line:#262B39;
    --text:#EDEFF5; --text-dim:#8B92A7; --text-faint:#565D72;
    --accent:#6C5CE7; --accent-soft:#6C5CE733;
    --win:#00D9A3; --win-soft:#00D9A322;
    --loss:#FF4757; --loss-soft:#FF475722;
    --warn:#FFC53D; --warn-soft:#FFC53D22;
    --bronze:#CD7F32; --silver:#9AA5B1; --gold:#FFC53D; --plat:#7FE7E0; --diamond:#A78BFA;
    --font-display:'Space Grotesk',sans-serif; --font-body:'Inter',sans-serif; --font-mono:'JetBrains Mono',monospace;
  }
  *{box-sizing:border-box; margin:0; padding:0;}
  body{background:#05060A; font-family:var(--font-body); color:var(--text); display:flex; align-items:flex-start; justify-content:center; min-height:100vh; padding:40px 16px;}
  .rig{display:flex; gap:28px; flex-wrap:wrap; justify-content:center; align-items:flex-start;}
  .phone{width:390px; height:844px; background:var(--bg); border-radius:44px; border:10px solid #000; box-shadow:0 30px 80px -20px #000, 0 0 0 1px #1a1d26; overflow:hidden; position:relative; display:flex; flex-direction:column;}
  .notch{position:absolute; top:10px; left:50%; transform:translateX(-50%); width:110px; height:26px; background:#000; border-radius:16px; z-index:50;}
  .statusbar{height:48px; flex:none; display:flex; align-items:flex-end; justify-content:space-between; padding:0 24px 6px; font-family:var(--font-mono); font-size:13px; font-weight:600;}
  .screen-label{text-align:center; font-family:var(--font-mono); font-size:11px; color:#4A5069; margin-top:10px; letter-spacing:.06em; text-transform:uppercase;}
  .content{flex:1; overflow-y:auto; overflow-x:hidden; scrollbar-width:none; display:flex; flex-direction:column;}
  .content::-webkit-scrollbar{display:none;}
  .col{display:flex; flex-direction:column; align-items:center;}
  .caption{text-align:center; font-family:var(--font-mono); font-size:11px; color:#6b7285; max-width:390px; margin-top:12px; line-height:1.5;}

  .topbar{padding:6px 20px 12px; display:flex; align-items:center; justify-content:space-between;}
  .icon-btn{width:36px; height:36px; border-radius:12px; background:var(--surface-2); display:flex; align-items:center; justify-content:center; color:var(--text-dim); font-size:16px; border:1px solid var(--line);}
  .tb-title{font-weight:700; font-size:14px;}

  .ring{position:relative; display:flex; align-items:center; justify-content:center; flex:none;}
  .ring svg{transform:rotate(-90deg);}
  .initials{position:absolute; border-radius:50%; background:var(--surface-3); display:flex; align-items:center; justify-content:center; font-family:var(--font-display); font-weight:700;}

  .btn{font-family:var(--font-body); font-weight:700; font-size:14px; border:none; cursor:pointer; border-radius:14px; padding:14px 18px; display:flex; align-items:center; justify-content:center; gap:8px;}
  .btn-primary{background:var(--accent); color:#fff;}
  .btn-ghost{background:var(--surface-2); color:var(--text); border:1px solid var(--line);}
  .btn-win{background:var(--win); color:#04120D;}
  .btn-sm{padding:9px 14px; font-size:12px; border-radius:10px;}
  .section-title{font-family:var(--font-display); font-weight:600; font-size:14px; padding:16px 20px 10px; display:flex; align-items:center; justify-content:space-between;}
  .section-title span.link{font-family:var(--font-body); font-size:11.5px; font-weight:600; color:var(--accent);}

  /* ---- TIER PROMOTION ---- */
  .promo-wrap{flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:24px 30px;}
  .promo-glow{
    width:150px; height:150px; border-radius:50%; display:flex; align-items:center; justify-content:center;
    background:radial-gradient(circle,#A78BFA33,transparent 68%); margin-bottom:8px; position:relative;
  }
  .promo-ring{position:relative;}
  .promo-eyebrow{font-family:var(--font-mono); font-size:11px; color:var(--diamond); font-weight:700; letter-spacing:.08em; margin-top:18px;}
  .promo-title{font-family:var(--font-display); font-size:26px; font-weight:700; margin-top:8px;}
  .promo-sub{font-size:13px; color:var(--text-dim); margin-top:10px; line-height:1.55; max-width:270px;}
  .promo-stats{display:flex; gap:10px; margin:26px 0 8px; width:100%;}
  .promo-stat{flex:1; background:var(--surface); border:1px solid var(--line); border-radius:14px; padding:12px 8px;}
  .promo-stat .v{font-family:var(--font-mono); font-weight:700; font-size:16px;}
  .promo-stat .k{font-size:9.5px; color:var(--text-dim); margin-top:3px;}
  .promo-actions{display:flex; flex-direction:column; gap:9px; width:100%; margin-top:20px;}

  /* ---- ACHIEVEMENTS ---- */
  .badge-grid{display:grid; grid-template-columns:repeat(3,1fr); gap:10px; padding:6px 20px 18px;}
  .badge-tile{background:var(--surface); border:1px solid var(--line); border-radius:16px; padding:14px 8px; text-align:center;}
  .badge-tile.locked{opacity:.4;}
  .badge-icon{width:46px; height:46px; margin:0 auto 8px; border-radius:14px; display:flex; align-items:center; justify-content:center; font-size:20px;}
  .badge-name{font-size:10.5px; font-weight:700; line-height:1.3;}
  .badge-rarity{font-size:8.5px; font-family:var(--font-mono); margin-top:3px; letter-spacing:.04em;}
  .rarity-common{color:var(--text-dim);}
  .rarity-rare{color:var(--plat);}
  .rarity-epic{color:var(--diamond);}
  .rarity-legendary{color:var(--gold);}
  .progress-track{margin:0 20px 18px; padding:14px; background:var(--surface); border:1px solid var(--line); border-radius:16px;}
  .pt-title{font-size:12.5px; font-weight:700; margin-bottom:8px;}
  .pt-bar-bg{height:8px; background:var(--surface-2); border-radius:8px; overflow:hidden;}
  .pt-bar-fill{height:100%; background:linear-gradient(90deg,var(--accent),#8B7CF6); border-radius:8px;}
  .pt-label{font-size:10.5px; color:var(--text-dim); margin-top:6px; font-family:var(--font-mono);}

  /* ---- EDIT PROFILE ---- */
  .form-wrap{padding:6px 22px 24px;}
  .field-label{font-size:11.5px; font-weight:700; color:var(--text-dim); margin:16px 0 7px;}
  .field{background:var(--surface); border:1px solid var(--line); border-radius:13px; padding:14px 15px; font-size:13.5px; color:var(--text); display:flex; align-items:center; justify-content:space-between;}
  .textarea{background:var(--surface); border:1px solid var(--line); border-radius:13px; padding:14px 15px; font-size:13px; color:var(--text-dim); min-height:64px;}
  .avatar-edit-row{display:flex; align-items:center; gap:14px; margin:4px 0 6px;}
  .av-circle{width:64px; height:64px; border-radius:18px; background:var(--surface-2); border:1px solid var(--line); display:flex; align-items:center; justify-content:center; font-size:22px; flex:none;}
  .game-chip-row{display:flex; gap:8px; flex-wrap:wrap;}
  .game-chip{padding:8px 13px; border-radius:11px; background:var(--surface); border:1.5px solid var(--line); font-size:11.5px; font-weight:600; display:flex; align-items:center; gap:6px;}
  .game-chip.sel{border-color:var(--accent); background:var(--accent-soft);}
  .toggle-row{display:flex; align-items:center; justify-content:space-between; padding:13px 15px; background:var(--surface); border:1px solid var(--line); border-radius:13px; margin-top:8px;}
  .toggle-row .tt{font-size:12.5px; font-weight:600;}
  .toggle-row .ts{font-size:10.5px; color:var(--text-dim); margin-top:2px;}
  .switch{width:40px; height:22px; border-radius:20px; background:var(--accent); position:relative; flex:none;}
  .switch::after{content:''; position:absolute; top:2px; right:2px; width:18px; height:18px; border-radius:50%; background:#fff;}
  .switch.off{background:var(--surface-3);}
  .switch.off::after{right:auto; left:2px;}

  /* ---- PUBLIC PROFILE VIEW ---- */
  .profile-hero{padding:8px 20px 16px; text-align:center;}
  .profile-name{font-family:var(--font-display); font-size:19px; font-weight:700; margin-top:12px;}
  .profile-handle{font-size:12px; color:var(--text-dim); margin-top:2px;}
  .profile-bio{font-size:12px; color:#B8BDCC; margin:9px auto 0; max-width:260px; line-height:1.5;}
  .tier-badge{font-family:var(--font-mono); font-size:10px; font-weight:700; padding:5px 11px; border-radius:20px; display:inline-block; margin-top:10px;}
  .profile-actions{display:flex; gap:10px; padding:14px 20px 4px;}
  .stat-grid{display:grid; grid-template-columns:repeat(3,1fr); gap:10px; padding:14px 20px;}
  .stat-box{background:var(--surface); border:1px solid var(--line); border-radius:14px; padding:11px 8px; text-align:center;}
  .stat-box .v{font-family:var(--font-mono); font-weight:700; font-size:15.5px;}
  .stat-box .k{font-size:9px; color:var(--text-dim); margin-top:2px; text-transform:uppercase; letter-spacing:.02em;}
  .mutual-strip{margin:0 20px 8px; padding:10px 13px; background:var(--surface-2); border-radius:12px; font-size:11px; color:var(--text-dim); display:flex; align-items:center; gap:8px;}
  .h2h-mini2{display:flex; align-items:center; justify-content:center; gap:16px; padding:14px 0; margin:0 20px 12px; background:var(--surface); border:1px solid var(--line); border-radius:16px;}`;

export default function PlaygroundLeaderboardProfileDepth(): JSX.Element {
  const [lastAction, setLastAction] = useState("");

  return (
    <>
      <style>{styles}</style>
      <div className="rig">
        <div className="rig">

  {/* 01 TIER PROMOTION */}
  <div className="col">
  <div className="phone">
    <div className="notch"></div>
    <div className="statusbar"><span>9:41</span><span>●●●●  📶  🔋</span></div>
    <div className="screen-label">Rank Up</div>
    <div className="content">
      <div className="topbar"><div style={{width: "36px"}}></div><div style={{width: "36px"}}></div><div className="icon-btn">✕</div></div>
      <div className="promo-wrap">
        <div className="promo-glow">
          <div className="ring promo-ring" style={{width: "112px", height: "112px"}}>
            <svg width="112" height="112"><circle cx="56" cy="56" r="48" stroke="#222736" stroke-width="5" fill="none"/><circle cx="56" cy="56" r="48" stroke="var(--diamond)" stroke-width="5" fill="none" stroke-dasharray="302" stroke-dashoffset="30" stroke-linecap="round"/></svg>
            <div className="initials" style={{width: "92px", height: "92px", fontSize: "30px"}}>YU</div>
          </div>
        </div>
        <div className="promo-eyebrow">RANK UP · EA SPORTS FC 26</div>
        <div className="promo-title">Platinum → Diamond</div>
        <div className="promo-sub">You've cracked the top 3% of EA FC 26 players. 7-match win streak got you here.</div>

        <div className="promo-stats">
          <div className="promo-stat"><div className="v">#842</div><div className="k">New rank</div></div>
          <div className="promo-stat"><div className="v" style={{color: "var(--win)"}}>+164</div><div className="k">Season points</div></div>
          <div className="promo-stat"><div className="v">7</div><div className="k">Win streak</div></div>
        </div>

        <div className="promo-actions">
          <button className="btn btn-primary" style={{width: "100%"}} onClick={() => setLastAction('Share Achievement')}>Share Achievement</button>
          <button className="btn btn-ghost" style={{width: "100%"}} onClick={() => setLastAction('Continue')}>Continue</button>
        </div>
      </div>
    </div>
  </div>
  <div className="caption">01 — Tier Promotion<br />Celebratory moment triggered after a rank-crossing match</div>
  </div>

  {/* 02 ACHIEVEMENTS */}
  <div className="col">
  <div className="phone">
    <div className="notch"></div>
    <div className="statusbar"><span>9:41</span><span>●●●●  📶  🔋</span></div>
    <div className="screen-label">Achievements</div>
    <div className="content">
      <div className="topbar"><div className="icon-btn">←</div><div className="tb-title">Achievements</div><div style={{width: "36px"}}></div></div>

      <div className="progress-track">
        <div className="pt-title">Badges earned</div>
        <div className="pt-bar-bg"><div className="pt-bar-fill" style={{width: "58%"}}></div></div>
        <div className="pt-label">11 / 19 unlocked</div>
      </div>

      <div className="section-title">Unlocked</div>
      <div className="badge-grid">
        <div className="badge-tile">
          <div className="badge-icon" style={{background: "var(--win-soft)"}}>🔥</div>
          <div className="badge-name">7-Win Streak</div>
          <div className="badge-rarity rarity-rare">RARE</div>
        </div>
        <div className="badge-tile">
          <div className="badge-icon" style={{background: "#A78BFA22"}}>💎</div>
          <div className="badge-name">Diamond Tier</div>
          <div className="badge-rarity rarity-epic">EPIC</div>
        </div>
        <div className="badge-tile">
          <div className="badge-icon" style={{background: "#6C5CE722"}}>⚔</div>
          <div className="badge-name">100 Challenges</div>
          <div className="badge-rarity rarity-common">COMMON</div>
        </div>
        <div className="badge-tile">
          <div className="badge-icon" style={{background: "var(--warn-soft)"}}>🎯</div>
          <div className="badge-name">Perfect Trust</div>
          <div className="badge-rarity rarity-rare">RARE</div>
        </div>
        <div className="badge-tile">
          <div className="badge-icon" style={{background: "#7FE7E022"}}>🏆</div>
          <div className="badge-name">Tournament Win</div>
          <div className="badge-rarity rarity-epic">EPIC</div>
        </div>
        <div className="badge-tile locked">
          <div className="badge-icon" style={{background: "var(--surface-2)"}}>🔒</div>
          <div className="badge-name">Legend Tier</div>
          <div className="badge-rarity rarity-legendary">LEGENDARY</div>
        </div>
      </div>

      <div className="section-title" style={{paddingTop: "2px"}}>In progress</div>
      <div className="progress-track" style={{marginTop: "0"}}>
        <div className="pt-title">🥋 Multi-game master — win a ranked match in 4 different games</div>
        <div className="pt-bar-bg"><div className="pt-bar-fill" style={{width: "75%"}}></div></div>
        <div className="pt-label">3 / 4 games</div>
      </div>
      <div style={{height: "16px"}}></div>
    </div>
  </div>
  <div className="caption">02 — Achievements<br />Rarity-tiered badges + in-progress goals</div>
  </div>

  {/* 03 EDIT PROFILE */}
  <div className="col">
  <div className="phone">
    <div className="notch"></div>
    <div className="statusbar"><span>9:41</span><span>●●●●  📶  🔋</span></div>
    <div className="screen-label">Edit Profile</div>
    <div className="content">
      <div className="topbar"><div className="icon-btn">✕</div><div className="tb-title">Edit Profile</div><div style={{fontSize: "12px", color: "var(--accent)", fontWeight: "700"}}>Save</div></div>

      <div className="form-wrap" style={{paddingTop: "0"}}>
        <div className="avatar-edit-row">
          <div className="av-circle">📷</div>
          <div>
            <div style={{fontSize: "12.5px", fontWeight: "700"}}>Change photo</div>
            <div style={{fontSize: "10.5px", color: "var(--text-dim)", marginTop: "2px"}}>JPG or PNG, up to 5MB</div>
          </div>
        </div>

        <div className="field-label">DISPLAY NAME</div>
        <div className="field">You_Underscore</div>
        <div className="field-label">USERNAME</div>
        <div className="field">@you_ug</div>
        <div className="field-label">COUNTRY</div>
        <div className="field">🇳🇬 Nigeria <span style={{color: "var(--text-faint)"}}>›</span></div>
        <div className="field-label">BIO</div>
        <div className="textarea">Right-back irl, striker in FC 26. Down for ranked 1v1s any time after 6pm.</div>

        <div className="field-label">FAVORITE GAMES</div>
        <div className="game-chip-row">
          <div className="game-chip sel">⚽ EA FC 26</div>
          <div className="game-chip sel">🎯 CODM</div>
          <div className="game-chip sel">👑 Clash Royale</div>
          <div className="game-chip">＋ Add game</div>
        </div>

        <div className="field-label">PRIVACY</div>
        <div className="toggle-row">
          <div><div className="tt">Show Trust Score publicly</div><div className="ts">Visible on your profile to others</div></div>
          <div className="switch"></div>
        </div>
        <div className="toggle-row">
          <div><div className="tt">Appear in Discover</div><div className="ts">Let others find you as a suggested opponent</div></div>
          <div className="switch"></div>
        </div>
        <div className="toggle-row">
          <div><div className="tt">Show country on profile</div></div>
          <div className="switch off"></div>
        </div>
      </div>
    </div>
  </div>
  <div className="caption">03 — Edit Profile<br />Includes privacy toggles for Trust Score visibility</div>
  </div>

  {/* 04 PUBLIC PROFILE VIEW (someone else) */}
  <div className="col">
  <div className="phone">
    <div className="notch"></div>
    <div className="statusbar"><span>9:41</span><span>●●●●  📶  🔋</span></div>
    <div className="screen-label">Public Profile</div>
    <div className="content">
      <div className="topbar"><div className="icon-btn">←</div><div style={{width: "36px"}}></div><div className="icon-btn">⋯</div></div>

      <div className="profile-hero">
        <div className="ring" style={{width: "84px", height: "84px", margin: "0 auto"}}>
          <svg width="84" height="84"><circle cx="42" cy="42" r="36" stroke="#222736" stroke-width="4" fill="none"/><circle cx="42" cy="42" r="36" stroke="var(--gold)" stroke-width="4" fill="none" stroke-dasharray="226" stroke-dashoffset="60" stroke-linecap="round"/></svg>
          <div className="initials" style={{width: "68px", height: "68px", fontSize: "22px"}}>TK</div>
        </div>
        <div className="profile-name">Tunde_K</div>
        <div className="profile-handle">@tunde_k · 🇳🇬 Lagos</div>
        <div className="tier-badge" style={{background: "#FFC53D22", color: "var(--gold)"}}>🥇 Gold · Top 22%</div>
        <div className="profile-bio">6-game win streak and counting. FC 26 mains only.</div>
      </div>

      <div className="mutual-strip">👥 You have 3 mutual friends · 2 shared communities</div>

      <div className="h2h-mini2">
        <div style={{textAlign: "center"}}><div style={{fontFamily: "var(--font-mono)", fontWeight: "700", fontSize: "18px", color: "var(--win)"}}>4</div><div style={{fontSize: "9px", color: "var(--text-dim)"}}>YOUR WINS</div></div>
        <div style={{color: "var(--text-faint)", fontFamily: "var(--font-display)"}}>—</div>
        <div style={{textAlign: "center"}}><div style={{fontFamily: "var(--font-mono)", fontWeight: "700", fontSize: "18px", color: "var(--loss)"}}>3</div><div style={{fontSize: "9px", color: "var(--text-dim)"}}>THEIR WINS</div></div>
      </div>

      <div className="profile-actions">
        <button className="btn btn-primary" style={{flex: "1.4"}} onClick={() => setLastAction('⚔ Challenge')}>⚔ Challenge</button>
        <button className="btn btn-ghost" style={{flex: "1"}} onClick={() => setLastAction('Message')}>Message</button>
      </div>

      <div className="stat-grid">
        <div className="stat-box"><div className="v">218</div><div className="k">Matches</div></div>
        <div className="stat-box"><div className="v">61%</div><div className="k">Win rate</div></div>
        <div className="stat-box"><div className="v">88</div><div className="k">Trust score</div></div>
      </div>
      <div style={{height: "16px"}}></div>
    </div>
  </div>
  <div className="caption">04 — Public Profile View<br />Someone else's profile — H2H record + Challenge CTA replace edit controls</div>
  </div>

</div>
      </div>

      {lastAction && (
        <div
          style={{
            position: "fixed",
            left: "50%",
            bottom: "24px",
            transform: "translateX(-50%)",
            background: "#111",
            color: "#fff",
            padding: "10px 14px",
            borderRadius: "12px",
            fontSize: "11px",
            zIndex: 9999,
            boxShadow: "0 8px 24px rgba(0,0,0,.25)",
          }}
        >
          {lastAction}
        </div>
      )}
    </>
  );
}
