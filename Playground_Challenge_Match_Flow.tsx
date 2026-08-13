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
  .tb-sub{font-size:10.5px; color:var(--text-dim); text-align:center; margin-top:1px;}

  .ring{position:relative; display:flex; align-items:center; justify-content:center; flex:none;}
  .ring svg{transform:rotate(-90deg);}
  .initials{position:absolute; border-radius:50%; background:var(--surface-3); display:flex; align-items:center; justify-content:center; font-family:var(--font-display); font-weight:700;}

  .btn{font-family:var(--font-body); font-weight:700; font-size:14px; border:none; cursor:pointer; border-radius:14px; padding:14px 18px; display:flex; align-items:center; justify-content:center; gap:8px;}
  .btn-primary{background:var(--accent); color:#fff;}
  .btn-ghost{background:var(--surface-2); color:var(--text); border:1px solid var(--line);}
  .btn-win{background:var(--win); color:#04120D;}
  .btn-danger-outline{background:transparent; color:var(--loss); border:1px solid #FF475755;}
  .btn-sm{padding:9px 14px; font-size:12px; border-radius:10px;}
  .pill{padding:5px 11px; border-radius:20px; font-size:11px; font-weight:700; font-family:var(--font-mono);}

  /* ---- INCOMING CHALLENGE ---- */
  .challenge-hero{padding:30px 24px 6px; text-align:center;}
  .from-tag{font-family:var(--font-mono); font-size:11px; color:var(--accent); font-weight:700; letter-spacing:.05em;}
  .vs-block{display:flex; align-items:center; justify-content:center; gap:18px; margin:20px 0 6px;}
  .vs-name{font-size:12.5px; font-weight:700; margin-top:8px;}
  .vs-meta{font-size:10.5px; color:var(--text-dim); margin-top:2px;}
  .vs-mid{font-family:var(--font-display); font-weight:700; font-size:15px; color:var(--text-faint);}
  .game-strip{display:flex; align-items:center; justify-content:center; gap:8px; margin:14px 0 20px; padding:10px 16px; background:var(--surface); border:1px solid var(--line); border-radius:14px; width:fit-content; margin-left:auto; margin-right:auto;}
  .h2h-mini{display:flex; align-items:center; justify-content:center; gap:16px; padding:14px 0; margin:0 24px 18px; background:var(--surface); border:1px solid var(--line); border-radius:16px;}
  .h2h-mini .num{font-family:var(--font-mono); font-weight:700; font-size:19px;}
  .h2h-mini .lab{font-size:9px; color:var(--text-dim); margin-top:2px;}
  .stake-note{margin:0 24px 20px; padding:11px 13px; background:var(--surface-2); border-radius:12px; font-size:11px; color:var(--text-dim); line-height:1.5; text-align:center;}
  .action-row{display:flex; gap:10px; padding:0 24px; margin-top:auto; margin-bottom:24px;}

  /* ---- MATCH CONFIRMATION ---- */
  .result-card{margin:6px 20px 16px; padding:18px; background:var(--surface); border:1px solid var(--line); border-radius:20px;}
  .rc-label{font-size:11px; font-weight:700; color:var(--text-dim); text-align:center; margin-bottom:12px; letter-spacing:.04em;}
  .rc-score{display:flex; align-items:center; justify-content:center; gap:20px; margin-bottom:14px;}
  .rc-side{text-align:center;}
  .rc-side .nm{font-size:11.5px; color:var(--text-dim); margin-bottom:6px;}
  .rc-side .val{width:60px; height:60px; border-radius:15px; background:var(--surface-2); display:flex; align-items:center; justify-content:center; font-family:var(--font-mono); font-weight:700; font-size:24px;}
  .rc-side.winner .val{background:var(--win-soft); color:var(--win); border:1.5px solid #00D9A355;}
  .evidence-thumb{
    height:150px; border-radius:14px; background:linear-gradient(135deg,#1c2233,#0e1119); display:flex; align-items:center; justify-content:center;
    color:var(--text-faint); font-size:12px; border:1px solid var(--line); margin-bottom:14px;
  }
  .confirm-copy{text-align:center; font-size:12.5px; color:var(--text-dim); padding:0 30px; line-height:1.5; margin-bottom:16px;}
  .impact-row{display:flex; justify-content:center; gap:20px; margin:0 24px 6px; padding:12px; background:var(--surface-2); border-radius:13px;}
  .impact-item{text-align:center;}
  .impact-item .v{font-family:var(--font-mono); font-weight:700; font-size:14px; color:var(--loss);}
  .impact-item .k{font-size:9.5px; color:var(--text-dim); margin-top:2px;}

  /* ---- DISPUTE: SUBMIT EVIDENCE ---- */
  .dispute-banner{margin:6px 20px 16px; padding:13px 15px; background:var(--warn-soft); border:1px solid #FFC53D44; border-radius:14px; display:flex; gap:10px; align-items:flex-start;}
  .dispute-banner .ic{font-size:18px;}
  .dispute-banner .tx{font-size:11.5px; color:#F0D48A; line-height:1.5;}
  .upload-box{margin:0 20px 14px; border:1.5px dashed var(--line); border-radius:16px; padding:26px; text-align:center; color:var(--text-dim); font-size:12.5px;}
  .reason-list .rrow{display:flex; align-items:center; gap:10px; padding:12px 14px; margin:0 20px 8px; background:var(--surface); border:1px solid var(--line); border-radius:13px; font-size:12.5px;}
  .radio{width:16px; height:16px; border-radius:50%; border:1.5px solid var(--text-faint); flex:none;}
  .radio.sel{border-color:var(--accent); background:radial-gradient(circle,var(--accent) 0 40%, transparent 42%);}

  /* ---- DISPUTE: UNDER REVIEW ---- */
  .status-hero{text-align:center; padding:34px 24px 8px;}
  .status-badge{width:78px; height:78px; margin:0 auto 16px; border-radius:50%; background:var(--warn-soft); display:flex; align-items:center; justify-content:center; font-size:32px;}
  .timeline{margin:22px 24px 0; position:relative; padding-left:26px;}
  .tl-item{position:relative; padding-bottom:22px;}
  .tl-item:before{content:''; position:absolute; left:-26px; top:2px; width:12px; height:12px; border-radius:50%; background:var(--win); border:3px solid var(--bg);}
  .tl-item.pending:before{background:var(--warn);}
  .tl-item.future:before{background:var(--surface-3);}
  .tl-item:after{content:''; position:absolute; left:-21px; top:14px; width:2px; height:100%; background:var(--line);}
  .tl-item:last-child:after{display:none;}
  .tl-title{font-size:12.5px; font-weight:700;}
  .tl-sub{font-size:10.5px; color:var(--text-dim); margin-top:2px;}
  .tl-item.future .tl-title, .tl-item.future .tl-sub{color:var(--text-faint);}

  /* ---- MATCH DETAIL / RECEIPT ---- */
  .receipt-hero{text-align:center; padding:22px 24px 4px;}
  .result-chip{display:inline-block; padding:7px 16px; border-radius:20px; font-family:var(--font-mono); font-weight:700; font-size:13px; margin-bottom:8px;}
  .receipt-score{font-family:var(--font-display); font-size:32px; font-weight:700; margin:4px 0 2px;}
  .receipt-meta{font-size:11.5px; color:var(--text-dim);}
  .detail-block{margin:16px 20px 0; background:var(--surface); border:1px solid var(--line); border-radius:16px; overflow:hidden;}
  .detail-row{display:flex; align-items:center; justify-content:space-between; padding:12px 15px; border-bottom:1px solid var(--line); font-size:12.5px;}
  .detail-row:last-child{border-bottom:none;}
  .detail-row .k{color:var(--text-dim);}
  .detail-row .v{font-weight:600;}
  .conf-tag{display:flex; align-items:center; gap:6px;}
  .conf-dot{width:7px; height:7px; border-radius:50%;}`;

export default function PlaygroundChallengeMatchFlow(): JSX.Element {
  const [lastAction, setLastAction] = useState("");

  return (
    <>
      <style>{styles}</style>

      <div className="rig">
        <div className="rig">

  {/* 01 INCOMING CHALLENGE */}
  <div className="col">
  <div className="phone">
    <div className="notch"></div>
    <div className="statusbar"><span>9:41</span><span>●●●●  📶  🔋</span></div>
    <div className="screen-label">Incoming Challenge</div>
    <div className="content">
      <div className="topbar"><div className="icon-btn">✕</div><div style={{textAlign: "center"}}><div className="tb-title">Challenge Request</div></div><div style={{width: "36px"}}></div></div>

      <div className="challenge-hero">
        <div className="from-tag">TUNDE_K WANTS TO PLAY</div>
        <div className="vs-block">
          <div>
            <div className="ring" style={{width: "64px", height: "64px"}}>
              <svg width="64" height="64"><circle cx="32" cy="32" r="27" stroke="#222736" stroke-width="3.5" fill="none"/><circle cx="32" cy="32" r="27" stroke="var(--gold)" stroke-width="3.5" fill="none" stroke-dasharray="170" stroke-dashoffset="50" stroke-linecap="round"/></svg>
              <div className="initials" style={{width: "52px", height: "52px", fontSize: "17px"}}>TK</div>
            </div>
            <div className="vs-name">Tunde_K</div><div className="vs-meta">Gold · Trust 88</div>
          </div>
          <div className="vs-mid">VS</div>
          <div>
            <div className="ring" style={{width: "64px", height: "64px"}}>
              <svg width="64" height="64"><circle cx="32" cy="32" r="27" stroke="#222736" stroke-width="3.5" fill="none"/><circle cx="32" cy="32" r="27" stroke="var(--diamond)" stroke-width="3.5" fill="none" stroke-dasharray="170" stroke-dashoffset="35" stroke-linecap="round"/></svg>
              <div className="initials" style={{width: "52px", height: "52px", fontSize: "17px"}}>YU</div>
            </div>
            <div className="vs-name">You</div><div className="vs-meta">Diamond · Trust 91</div>
          </div>
        </div>
      </div>

      <div className="game-strip"><span style={{fontSize: "16px"}}>⚽</span><span style={{fontSize: "12.5px", fontWeight: "700"}}>EA Sports FC 26 · Ranked 1v1</span></div>

      <div className="h2h-mini">
        <div><div className="num" style={{color: "var(--win)"}}>4</div><div className="lab">YOUR WINS</div></div>
        <div style={{color: "var(--text-faint)", fontFamily: "var(--font-display)"}}>—</div>
        <div><div className="num" style={{color: "var(--loss)"}}>3</div><div className="lab">THEIR WINS</div></div>
      </div>

      <div className="stake-note">⚡ This match affects both players' EA FC 26 leaderboard rank. Winner submits score with screenshot evidence after the match.</div>

      <div className="action-row">
        <button className="btn btn-ghost" style={{flex: "1"}} onClick={() => setLastAction("Decline")}>Decline</button>
        <button className="btn btn-primary" style={{flex: "1.4"}} onClick={() => setLastAction("Accept Challenge")}>Accept Challenge</button>
      </div>
    </div>
  </div>
  <div className="caption">01 — Incoming Challenge<br />Opened from a push notification</div>
  </div>

  {/* 02 MATCH CONFIRMATION */}
  <div className="col">
  <div className="phone">
    <div className="notch"></div>
    <div className="statusbar"><span>9:41</span><span>●●●●  📶  🔋</span></div>
    <div className="screen-label">Confirm Result</div>
    <div className="content">
      <div className="topbar"><div className="icon-btn">←</div><div style={{textAlign: "center"}}><div className="tb-title">Tunde_K submitted a result</div><div className="tb-sub">EA Sports FC 26 · Ranked</div></div><div style={{width: "36px"}}></div></div>

      <div className="confirm-copy" style={{marginTop: "8px"}}>Tunde_K says he won. Review the score and evidence below, then confirm or contest.</div>

      <div className="result-card">
        <div className="rc-label">FINAL SCORE</div>
        <div className="rc-score">
          <div className="rc-side winner"><div className="nm">Tunde_K</div><div className="val">3</div></div>
          <div style={{fontFamily: "var(--font-display)", color: "var(--text-faint)"}}>—</div>
          <div className="rc-side"><div className="nm">You</div><div className="val">1</div></div>
        </div>
        <div className="evidence-thumb">📸 Screenshot evidence · tap to view full size</div>
        <div style={{fontSize: "10.5px", color: "var(--text-faint)", textAlign: "center"}}>Uploaded 6 minutes ago</div>
      </div>

      <div className="impact-row">
        <div className="impact-item"><div className="v">−18 pts</div><div className="k">If confirmed</div></div>
        <div className="impact-item"><div className="v" style={{color: "var(--text-dim)"}}>#842 → #857</div><div className="k">Rank change</div></div>
      </div>

      <div className="action-row">
        <button className="btn btn-danger-outline" style={{flex: "1"}} onClick={() => setLastAction("Contest Result")}>Contest Result</button>
        <button className="btn btn-win" style={{flex: "1.4"}} onClick={() => setLastAction("Confirm — It's Correct")}>Confirm — It's Correct</button>
      </div>
    </div>
  </div>
  <div className="caption">02 — Match Confirmation<br />Opponent's screen after you submit a result</div>
  </div>

  {/* 03 DISPUTE: SUBMIT EVIDENCE */}
  <div className="col">
  <div className="phone">
    <div className="notch"></div>
    <div className="statusbar"><span>9:41</span><span>●●●●  📶  🔋</span></div>
    <div className="screen-label">Contest Result</div>
    <div className="content">
      <div className="topbar"><div className="icon-btn">←</div><div style={{textAlign: "center"}}><div className="tb-title">Contest this result</div></div><div style={{width: "36px"}}></div></div>

      <div className="dispute-banner">
        <div className="ic">⚠️</div>
        <div className="tx">Contesting affects both players' Trust Score based on the outcome — not your Skill Rank. Only contest if the submitted result is genuinely wrong.</div>
      </div>

      <div className="rc-label" style={{textAlign: "left", padding: "0 20px"}}>WHAT'S WRONG?</div>
      <div className="reason-list" style={{marginTop: "8px"}}>
        <div className="rrow"><div className="radio sel"></div>Score doesn't match what happened</div>
        <div className="rrow"><div className="radio"></div>We didn't actually play this match</div>
        <div className="rrow"><div className="radio"></div>Screenshot looks edited or reused</div>
        <div className="rrow"><div className="radio"></div>Other</div>
      </div>

      <div className="rc-label" style={{textAlign: "left", padding: "8px 20px 0"}}>YOUR EVIDENCE</div>
      <div className="upload-box" style={{marginTop: "10px"}}>📎 Upload your own screenshot<br /><span style={{fontSize: "10.5px", color: "var(--text-faint)"}}>Required to submit a contest</span></div>

      <div className="action-row">
        <button className="btn btn-primary" style={{flex: "1", width: "100%"}} onClick={() => setLastAction("Submit Contest")}>Submit Contest</button>
      </div>
    </div>
  </div>
  <div className="caption">03 — Dispute · Submit Evidence<br />Reason selection + counter-evidence upload</div>
  </div>

  {/* 04 DISPUTE: UNDER REVIEW */}
  <div className="col">
  <div className="phone">
    <div className="notch"></div>
    <div className="statusbar"><span>9:41</span><span>●●●●  📶  🔋</span></div>
    <div className="screen-label">Dispute Status</div>
    <div className="content">
      <div className="topbar"><div className="icon-btn">←</div><div style={{textAlign: "center"}}><div className="tb-title">Dispute #DP-2291</div></div><div className="icon-btn">💬</div></div>

      <div className="status-hero">
        <div className="status-badge">⏳</div>
        <div style={{fontFamily: "var(--font-display)", fontSize: "18px", fontWeight: "700"}}>Under Review</div>
        <div style={{fontSize: "12px", color: "var(--text-dim)", marginTop: "6px", maxWidth: "270px", marginLeft: "auto", marginRight: "auto", lineHeight: "1.5"}}>Both sides submitted conflicting evidence, so this needs a moderator. Typically resolved within 24 hours.</div>
      </div>

      <div className="timeline">
        <div className="tl-item">
          <div className="tl-title">Result submitted</div>
          <div className="tl-sub">Tunde_K · 3–1 · 2 days ago</div>
        </div>
        <div className="tl-item">
          <div className="tl-title">Contested by you</div>
          <div className="tl-sub">Reason: score mismatch · 1 day ago</div>
        </div>
        <div className="tl-item pending">
          <div className="tl-title">Moderator review</div>
          <div className="tl-sub">In queue · both screenshots attached</div>
        </div>
        <div className="tl-item future">
          <div className="tl-title">Resolution</div>
          <div className="tl-sub">Rank & Trust Score updated accordingly</div>
        </div>
      </div>

      <div className="stake-note" style={{marginTop: "24px"}}>Neither player's Skill Rank changes until this is resolved. The confirmed-false side will have the match reversed and take a Trust Score penalty.</div>
    </div>
  </div>
  <div className="caption">04 — Dispute · Under Review<br />Status timeline while queued for moderation</div>
  </div>

  {/* 05 MATCH DETAIL / RECEIPT */}
  <div className="col">
  <div className="phone">
    <div className="notch"></div>
    <div className="statusbar"><span>9:41</span><span>●●●●  📶  🔋</span></div>
    <div className="screen-label">Match Detail</div>
    <div className="content">
      <div className="topbar"><div className="icon-btn">←</div><div style={{textAlign: "center"}}><div className="tb-title">Match Receipt</div></div><div className="icon-btn">⋯</div></div>

      <div className="receipt-hero">
        <div className="result-chip" style={{background: "var(--win-soft)", color: "var(--win)"}}>WON</div>
        <div className="receipt-score">3 – 1</div>
        <div className="receipt-meta">vs Tunde_K · EA Sports FC 26 · Ranked</div>
      </div>

      <div className="evidence-thumb" style={{margin: "16px 20px 0"}}>📸 Full match evidence</div>

      <div className="detail-block">
        <div className="detail-row"><span className="k">Date</span><span className="v">Aug 6, 2026 · 8:42 PM</span></div>
        <div className="detail-row"><span className="k">Confirmed by</span><span className="v">Both players</span></div>
        <div className="detail-row"><span className="k">Confidence</span><span className="v conf-tag"><span className="conf-dot" style={{background: "var(--win)"}}></span>High</span></div>
        <div className="detail-row"><span className="k">Points earned</span><span className="v" style={{color: "var(--win)"}}>+22 pts</span></div>
        <div className="detail-row"><span className="k">Rank change</span><span className="v">#864 → #842</span></div>
      </div>

      <div className="detail-block">
        <div className="detail-row"><span className="k">Opponent tier</span><span className="v">Gold</span></div>
        <div className="detail-row"><span className="k">Head-to-head (all-time)</span><span className="v">5 – 3</span></div>
      </div>

      <div className="action-row" style={{marginBottom: "20px"}}>
        <button className="btn btn-ghost" style={{flex: "1"}} onClick={() => setLastAction("Rematch")}>Rematch</button>
        <button className="btn btn-ghost" style={{flex: "1"}} onClick={() => setLastAction("Share Result")}>Share Result</button>
      </div>
    </div>
  </div>
  <div className="caption">05 — Match Detail / Receipt<br />Single confirmed match, full history record</div>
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
