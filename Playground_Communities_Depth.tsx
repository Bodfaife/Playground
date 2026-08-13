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

  .topbar{padding:6px 20px 10px; display:flex; align-items:center; justify-content:space-between;}
  .icon-btn{width:36px; height:36px; border-radius:12px; background:var(--surface-2); display:flex; align-items:center; justify-content:center; color:var(--text-dim); font-size:16px; border:1px solid var(--line);}
  .tb-title{font-weight:700; font-size:14px;}

  .btn{font-family:var(--font-body); font-weight:700; font-size:14px; border:none; cursor:pointer; border-radius:14px; padding:14px 18px; display:flex; align-items:center; justify-content:center; gap:8px;}
  .btn-primary{background:var(--accent); color:#fff;}
  .btn-ghost{background:var(--surface-2); color:var(--text); border:1px solid var(--line);}
  .btn-danger{background:transparent; color:var(--loss); border:1px solid #FF475755;}
  .btn-sm{padding:8px 13px; font-size:11.5px; border-radius:10px;}
  .pill{padding:5px 11px; border-radius:20px; font-size:10.5px; font-weight:700; font-family:var(--font-mono);}
  .initials{border-radius:50%; background:var(--surface-3); display:flex; align-items:center; justify-content:center; font-family:var(--font-display); font-weight:700; flex:none;}

  /* ---- COMMUNITY HEADER (shared across detail screens) ---- */
  .comm-banner{height:96px; background:linear-gradient(135deg,#241f3d,#0e1119); position:relative;}
  .comm-avatar{width:58px; height:58px; border-radius:16px; background:var(--surface-2); border:3px solid var(--bg); position:absolute; left:18px; bottom:-24px; display:flex; align-items:center; justify-content:center; font-family:var(--font-display); font-weight:700; font-size:20px;}
  .comm-headinfo{padding:30px 18px 12px;}
  .comm-name{font-family:var(--font-display); font-weight:700; font-size:16.5px;}
  .comm-meta{font-size:11px; color:var(--text-dim); margin-top:4px;}
  .comm-actions{display:flex; gap:8px; margin-top:12px;}
  .tab-row{display:flex; gap:20px; padding:0 18px 12px; border-bottom:1px solid var(--line);}
  .tab-item{font-size:12.5px; font-weight:700; color:var(--text-faint); padding-bottom:10px;}
  .tab-item.active{color:var(--text); border-bottom:2px solid var(--accent);}

  /* ---- FEED TAB ---- */
  .pinned{margin:12px 18px; padding:12px 13px; background:var(--warn-soft); border:1px solid #FFC53D44; border-radius:14px; display:flex; gap:9px; align-items:flex-start;}
  .pinned .ic{font-size:14px;}
  .pinned .tx{font-size:11.5px; color:#F0D48A; line-height:1.5;}
  .post{margin:0 18px 14px; padding:13px; background:var(--surface); border:1px solid var(--line); border-radius:16px;}
  .post-head{display:flex; align-items:center; gap:9px; margin-bottom:9px;}
  .post-meta .name{font-size:12.5px; font-weight:700;}
  .post-meta .sub{font-size:10.5px; color:var(--text-dim);}
  .post-body{font-size:12.5px; line-height:1.5; color:#DCDFEA; margin-bottom:8px;}
  .post-actions{display:flex; gap:16px; color:var(--text-dim); font-size:11px; font-weight:600;}
  .comm-lb-row{display:flex; align-items:center; gap:10px; margin:0 18px 8px; padding:10px 12px; background:var(--surface); border:1px solid var(--line); border-radius:13px;}
  .comm-lb-rank{font-family:var(--font-mono); font-weight:700; font-size:12px; color:var(--text-dim); width:20px;}

  /* ---- CHAT TAB ---- */
  .chat-scroll{flex:1; display:flex; flex-direction:column; justify-content:flex-end; padding:8px 16px 10px; gap:10px;}
  .msg-bubble-row{display:flex; gap:8px; align-items:flex-end;}
  .msg-bubble-row.me{flex-direction:row-reverse;}
  .msg-bubble{max-width:230px; padding:10px 13px; border-radius:16px; font-size:12.5px; line-height:1.45;}
  .msg-bubble.them{background:var(--surface-2); border-bottom-left-radius:4px;}
  .msg-bubble.me{background:var(--accent); color:#fff; border-bottom-right-radius:4px;}
  .msg-sender{font-size:10px; color:var(--text-faint); margin:0 0 3px 40px;}
  .chat-inputbar{display:flex; align-items:center; gap:8px; padding:10px 16px 16px; border-top:1px solid var(--line);}
  .chat-input{flex:1; background:var(--surface-2); border:1px solid var(--line); border-radius:20px; padding:11px 15px; font-size:12.5px; color:var(--text-faint);}
  .send-btn{width:38px; height:38px; border-radius:50%; background:var(--accent); display:flex; align-items:center; justify-content:center; color:#fff;}

  /* ---- EVENTS TAB ---- */
  .event-card{margin:0 18px 12px; background:var(--surface); border:1px solid var(--line); border-radius:16px; overflow:hidden; display:flex;}
  .event-date{width:56px; flex:none; background:var(--surface-2); display:flex; flex-direction:column; align-items:center; justify-content:center; padding:10px 0;}
  .event-date .m{font-size:9.5px; color:var(--accent); font-weight:700; font-family:var(--font-mono);}
  .event-date .d{font-family:var(--font-display); font-size:20px; font-weight:700;}
  .event-body{flex:1; padding:12px 14px;}
  .event-title{font-size:13px; font-weight:700;}
  .event-meta{font-size:10.5px; color:var(--text-dim); margin-top:4px;}
  .event-foot{display:flex; align-items:center; justify-content:space-between; margin-top:9px;}

  /* ---- CREATE COMMUNITY ---- */
  .form-wrap{padding:6px 22px 24px;}
  .field-label{font-size:11.5px; font-weight:700; color:var(--text-dim); margin:16px 0 7px;}
  .field{background:var(--surface); border:1px solid var(--line); border-radius:13px; padding:14px 15px; font-size:13.5px; color:var(--text); display:flex; align-items:center; justify-content:space-between;}
  .field.faint{color:var(--text-faint);}
  .chip-row{display:flex; gap:8px; flex-wrap:wrap;}
  .chip-opt{padding:9px 14px; border-radius:11px; background:var(--surface); border:1.5px solid var(--line); font-size:12px; font-weight:600; color:var(--text-dim);}
  .chip-opt.sel{border-color:var(--accent); background:var(--accent-soft); color:var(--text);}
  .banner-upload{height:90px; border-radius:14px; border:1.5px dashed var(--line); display:flex; align-items:center; justify-content:center; color:var(--text-faint); font-size:12px; margin-top:6px;}
  .toggle-row{display:flex; align-items:center; justify-content:space-between; padding:13px 15px; background:var(--surface); border:1px solid var(--line); border-radius:13px; margin-top:8px;}
  .toggle-row .tt{font-size:12.5px; font-weight:600;}
  .toggle-row .ts{font-size:10.5px; color:var(--text-dim); margin-top:2px;}
  .switch{width:40px; height:22px; border-radius:20px; background:var(--accent); position:relative; flex:none;}
  .switch::after{content:''; position:absolute; top:2px; right:2px; width:18px; height:18px; border-radius:50%; background:#fff;}
  .switch.off{background:var(--surface-3);}
  .switch.off::after{right:auto; left:2px;}

  /* ---- MODERATION ---- */
  .mod-strip{display:flex; gap:8px; padding:2px 18px 12px; overflow-x:auto;}
  .mod-tab{flex:none; padding:8px 14px; border-radius:20px; font-size:11.5px; font-weight:700; background:var(--surface-2); color:var(--text-dim); border:1px solid var(--line);}
  .mod-tab.active{background:var(--text); color:#0B0D12;}
  .mem-row{display:flex; align-items:center; gap:11px; padding:10px 13px; margin:0 18px 8px; background:var(--surface); border:1px solid var(--line); border-radius:13px;}
  .mem-name{font-size:12.5px; font-weight:700;}
  .mem-meta{font-size:10px; color:var(--text-dim); margin-top:1px;}
  .role-pill{font-size:9.5px; font-family:var(--font-mono); font-weight:700; padding:3px 8px; border-radius:20px;}
  .report-row{border:1px solid #FF475744; background:var(--loss-soft);}`;

export default function PlaygroundCommunitiesDepth(): JSX.Element {
  const [lastAction, setLastAction] = useState("");

  return (
    <>
      <style>{styles}</style>

      <div className="rig">
        <div className="rig">

  {/* 01 COMMUNITY DETAIL — FEED */}
  <div className="col">
  <div className="phone">
    <div className="notch"></div>
    <div className="statusbar"><span>9:41</span><span>●●●●  📶  🔋</span></div>
    <div className="screen-label">Community · Feed</div>
    <div className="content">
      <div className="topbar" style={{position: "absolute", top: "38px", left: "0", right: "0", zIndex: "5", padding: "6px 14px"}}><div className="icon-btn">←</div><div style={{width: "36px"}}></div><div className="icon-btn">⋯</div></div>
      <div className="comm-banner"><div className="comm-avatar">🏫</div></div>
      <div className="comm-headinfo">
        <div className="comm-name">UNILAG Gamers</div>
        <div className="comm-meta">2,140 members · EA FC 26, CODM · School community</div>
        <div className="comm-actions">
          <button className="btn btn-ghost btn-sm" style={{flex: "1"}} onClick={() => setLastAction('Joined ✓')}>Joined ✓</button>
          <button className="btn btn-ghost btn-sm" style={{flex: "1"}} onClick={() => setLastAction('Invite')}>Invite</button>
        </div>
      </div>
      <div className="tab-row">
        <div className="tab-item active">Feed</div>
        <div className="tab-item">Chat</div>
        <div className="tab-item">Events</div>
        <div className="tab-item">Leaderboard</div>
      </div>

      <div className="pinned"><div className="ic">📌</div><div className="tx"><b style={{color: "#fff"}}>Pinned:</b> Weekend Cup check-in opens Friday 6pm. Bracket goes live Saturday 12pm sharp.</div></div>

      <div className="post">
        <div className="post-head">
          <div className="initials" style={{width: "32px", height: "32px", fontSize: "11px"}}>AR</div>
          <div className="post-meta"><div className="name">Amaka_R <span className="role-pill" style={{background: "var(--accent-soft)", color: "var(--accent)"}}>MOD</span></div><div className="sub">1h ago</div></div>
        </div>
        <div className="post-body">Bracket's up for the Weekend Cup — 27/32 checked in. Get in before slots close 🏆</div>
        <div className="post-actions"><span>♥ 41</span><span>💬 12</span><span>📋 View bracket</span></div>
      </div>

      <div className="post">
        <div className="post-head">
          <div className="initials" style={{width: "32px", height: "32px", fontSize: "11px"}}>JB</div>
          <div className="post-meta"><div className="name">JideBaller</div><div className="sub">3h ago</div></div>
        </div>
        <div className="post-body">Anyone free for CODM ranked tonight? Need one more for the squad.</div>
        <div className="post-actions"><span>♥ 9</span><span>💬 4</span><span>⚔ Challenge</span></div>
      </div>
      <div style={{height: "16px"}}></div>
    </div>
  </div>
  <div className="caption">01 — Community Detail · Feed tab<br />Pinned announcement + mod badge on posts</div>
  </div>

  {/* 02 COMMUNITY DETAIL — CHAT */}
  <div className="col">
  <div className="phone">
    <div className="notch"></div>
    <div className="statusbar"><span>9:41</span><span>●●●●  📶  🔋</span></div>
    <div className="screen-label">Community · Chat</div>
    <div className="content">
      <div className="topbar"><div className="icon-btn">←</div><div style={{textAlign: "center"}}><div className="tb-title">UNILAG Gamers</div><div style={{fontSize: "10px", color: "var(--text-dim)"}}>248 online</div></div><div className="icon-btn">⋯</div></div>
      <div className="tab-row">
        <div className="tab-item">Feed</div>
        <div className="tab-item active">Chat</div>
        <div className="tab-item">Events</div>
        <div className="tab-item">Leaderboard</div>
      </div>

      <div className="chat-scroll">
        <div>
          <div className="msg-sender">Fola_Speed</div>
          <div className="msg-bubble-row"><div className="initials" style={{width: "30px", height: "30px", fontSize: "10px"}}>FS</div><div className="msg-bubble them">who else checked in for the cup yet?</div></div>
        </div>
        <div>
          <div className="msg-sender">Amaka_R · MOD</div>
          <div className="msg-bubble-row"><div className="initials" style={{width: "30px", height: "30px", fontSize: "10px"}}>AR</div><div className="msg-bubble them">27/32 so far, closes Friday 6pm — don't sleep on it</div></div>
        </div>
        <div className="msg-bubble-row me"><div className="msg-bubble me">just checked in ✅ see you all in the bracket</div></div>
        <div>
          <div className="msg-sender">JideBaller</div>
          <div className="msg-bubble-row"><div className="initials" style={{width: "30px", height: "30px", fontSize: "10px"}}>JB</div><div className="msg-bubble them">gl everyone 🔥</div></div>
        </div>
      </div>
      <div className="chat-inputbar">
        <div className="chat-input">Message the community…</div>
        <div className="send-btn">➤</div>
      </div>
    </div>
  </div>
  <div className="caption">02 — Community Detail · Chat tab<br />Group chat scoped to community members</div>
  </div>

  {/* 03 COMMUNITY DETAIL — EVENTS */}
  <div className="col">
  <div className="phone">
    <div className="notch"></div>
    <div className="statusbar"><span>9:41</span><span>●●●●  📶  🔋</span></div>
    <div className="screen-label">Community · Events</div>
    <div className="content">
      <div className="topbar"><div className="icon-btn">←</div><div className="tb-title">Events</div><div className="icon-btn">＋</div></div>
      <div className="tab-row">
        <div className="tab-item">Feed</div>
        <div className="tab-item">Chat</div>
        <div className="tab-item active">Events</div>
        <div className="tab-item">Leaderboard</div>
      </div>

      <div style={{padding: "14px 18px 6px", fontSize: "11px", color: "var(--text-dim)", fontWeight: "700", letterSpacing: ".03em"}}>UPCOMING</div>

      <div className="event-card">
        <div className="event-date"><div className="m">AUG</div><div className="d">15</div></div>
        <div className="event-body">
          <div className="event-title">UNILAG Weekend Cup</div>
          <div className="event-meta">🏆 Tournament · EA FC 26 · 6:00 PM</div>
          <div className="event-foot"><span className="pill" style={{background: "var(--win-soft)", color: "var(--win)"}}>Going</span><span style={{fontSize: "10.5px", color: "var(--text-faint)"}}>27 going</span></div>
        </div>
      </div>

      <div className="event-card">
        <div className="event-date"><div className="m">AUG</div><div className="d">20</div></div>
        <div className="event-body">
          <div className="event-title">CODM Squad Night</div>
          <div className="event-meta">🎮 Casual meetup · 8:00 PM</div>
          <div className="event-foot"><button className="btn btn-ghost btn-sm" onClick={() => setLastAction('RSVP')}>RSVP</button><span style={{fontSize: "10.5px", color: "var(--text-faint)"}}>14 going</span></div>
        </div>
      </div>

      <div style={{padding: "16px 18px 6px", fontSize: "11px", color: "var(--text-dim)", fontWeight: "700", letterSpacing: ".03em"}}>PAST</div>
      <div className="event-card" style={{opacity: ".55"}}>
        <div className="event-date"><div className="m">JUL</div><div className="d">28</div></div>
        <div className="event-body">
          <div className="event-title">Midweek Clash Cup</div>
          <div className="event-meta">🏆 Tournament · Clash Royale · Ended</div>
        </div>
      </div>
      <div style={{height: "16px"}}></div>
    </div>
  </div>
  <div className="caption">03 — Community Detail · Events tab<br />Upcoming/past, RSVP, links out to Tournament flow</div>
  </div>

  {/* 04 CREATE COMMUNITY */}
  <div className="col">
  <div className="phone">
    <div className="notch"></div>
    <div className="statusbar"><span>9:41</span><span>●●●●  📶  🔋</span></div>
    <div className="screen-label">Create Community</div>
    <div className="content">
      <div className="topbar"><div className="icon-btn">✕</div><div className="tb-title">Create Community</div><div style={{width: "36px"}}></div></div>

      <div className="form-wrap" style={{paddingTop: "0"}}>
        <div className="field-label">BANNER</div>
        <div className="banner-upload">📷 Add a banner image</div>

        <div className="field-label">COMMUNITY NAME</div>
        <div className="field faint">e.g. Port Harcourt Grinders</div>

        <div className="field-label">BUILT AROUND</div>
        <div className="chip-row">
          <div className="chip-opt sel">Game</div>
          <div className="chip-opt">City</div>
          <div className="chip-opt">School</div>
          <div className="chip-opt">Country</div>
          <div className="chip-opt">Interest</div>
        </div>

        <div className="field-label">PRIMARY GAME</div>
        <div className="field">⚽ EA Sports FC 26 <span style={{color: "var(--text-faint)"}}>›</span></div>

        <div className="field-label">DESCRIPTION</div>
        <div className="field faint" style={{minHeight: "56px", alignItems: "flex-start"}}>What's this community about?</div>

        <div className="field-label">SETTINGS</div>
        <div className="toggle-row">
          <div><div className="tt">Public community</div><div className="ts">Anyone can find and join</div></div>
          <div className="switch"></div>
        </div>
        <div className="toggle-row">
          <div><div className="tt">Auto-generate internal leaderboard</div><div className="ts">Ranks members using their existing match history</div></div>
          <div className="switch"></div>
        </div>
        <div className="toggle-row">
          <div><div className="tt">Require approval to join</div></div>
          <div className="switch off"></div>
        </div>

        <button className="btn btn-primary" style={{width: "100%", marginTop: "22px"}} onClick={() => setLastAction('Create Community')}>Create Community</button>
      </div>
    </div>
  </div>
  <div className="caption">04 — Create Community<br />Includes the auto-generated internal leaderboard toggle from the PRD</div>
  </div>

  {/* 05 COMMUNITY MODERATION */}
  <div className="col">
  <div className="phone">
    <div className="notch"></div>
    <div className="statusbar"><span>9:41</span><span>●●●●  📶  🔋</span></div>
    <div className="screen-label">Moderation</div>
    <div className="content">
      <div className="topbar"><div className="icon-btn">←</div><div className="tb-title">Manage Community</div><div className="icon-btn">⚙</div></div>

      <div className="mod-strip">
        <div className="mod-tab active">Members</div>
        <div className="mod-tab">Reports (2)</div>
        <div className="mod-tab">Pinned Posts</div>
        <div className="mod-tab">Roles</div>
      </div>

      <div style={{padding: "2px 18px 8px", fontSize: "11px", color: "var(--text-dim)", fontWeight: "700"}}>2,140 MEMBERS</div>

      <div className="mem-row">
        <div className="initials" style={{width: "36px", height: "36px", fontSize: "11px"}}>AR</div>
        <div style={{flex: "1"}}><div className="mem-name">Amaka_R</div><div className="mem-meta">Joined 8 months ago</div></div>
        <span className="role-pill" style={{background: "var(--accent-soft)", color: "var(--accent)"}}>MODERATOR</span>
      </div>
      <div className="mem-row">
        <div className="initials" style={{width: "36px", height: "36px", fontSize: "11px"}}>TK</div>
        <div style={{flex: "1"}}><div className="mem-name">Tunde_K</div><div className="mem-meta">Joined 5 months ago</div></div>
        <button className="btn btn-ghost btn-sm" onClick={() => setLastAction('Make Mod')}>Make Mod</button>
      </div>

      <div style={{padding: "16px 18px 8px", fontSize: "11px", color: "var(--loss)", fontWeight: "700"}}>⚠ PENDING REPORTS</div>
      <div className="mem-row report-row">
        <div className="initials" style={{width: "36px", height: "36px", fontSize: "11px"}}>??</div>
        <div style={{flex: "1"}}><div className="mem-name">Reported post</div><div className="mem-meta" style={{color: "#FF9AA3"}}>Flagged: spam · by 3 members</div></div>
        <button className="btn btn-sm" style={{background: "var(--loss)", color: "#fff"}} onClick={() => setLastAction('Review')}>Review</button>
      </div>
      <div className="mem-row report-row">
        <div className="initials" style={{width: "36px", height: "36px", fontSize: "11px"}}>??</div>
        <div style={{flex: "1"}}><div className="mem-name">Reported user</div><div className="mem-meta" style={{color: "#FF9AA3"}}>Flagged: harassment</div></div>
        <button className="btn btn-sm" style={{background: "var(--loss)", color: "#fff"}} onClick={() => setLastAction('Review')}>Review</button>
      </div>

      <div style={{margin: "16px 18px 0", padding: "12px 13px", background: "var(--surface-2)", borderRadius: "13px", fontSize: "11px", color: "var(--text-dim)", lineHeight: "1.5"}}>
        Community mods handle in-community reports directly. Cross-community harassment or platform-wide disputes escalate to the Playground moderation team.
      </div>
      <div style={{height: "16px"}}></div>
    </div>
  </div>
  <div className="caption">05 — Community Moderation<br />Member roles, pending reports, escalation note</div>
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
