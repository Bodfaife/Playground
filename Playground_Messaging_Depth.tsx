import React, { useState } from "react";

const styles = String.raw`:root{
    --bg:#0B0D12; --surface:#12151D; --surface-2:#191D28; --surface-3:#222736; --line:#262B39;
    --text:#EDEFF5; --text-dim:#8B92A7; --text-faint:#565D72;
    --accent:#6C5CE7; --accent-soft:#6C5CE733;
    --win:#00D9A3; --win-soft:#00D9A322;
    --loss:#FF4757;
    --gold:#FFC53D; --diamond:#A78BFA; --plat:#7FE7E0;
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

  .topbar{padding:6px 16px 10px; display:flex; align-items:center; gap:10px;}
  .icon-btn{width:36px; height:36px; border-radius:12px; background:var(--surface-2); display:flex; align-items:center; justify-content:center; color:var(--text-dim); font-size:16px; border:1px solid var(--line); flex:none;}
  .initials{border-radius:50%; background:var(--surface-3); display:flex; align-items:center; justify-content:center; font-family:var(--font-display); font-weight:700; flex:none;}
  .th-name{font-size:13.5px; font-weight:700;}
  .th-status{font-size:10.5px; color:var(--win); display:flex; align-items:center; gap:4px;}
  .dot-on{width:6px; height:6px; border-radius:50%; background:var(--win);}

  .btn{font-family:var(--font-body); font-weight:700; font-size:14px; border:none; cursor:pointer; border-radius:14px; padding:14px 18px; display:flex; align-items:center; justify-content:center; gap:8px;}
  .btn-primary{background:var(--accent); color:#fff;}
  .btn-ghost{background:var(--surface-2); color:var(--text); border:1px solid var(--line);}
  .btn-sm{padding:8px 13px; font-size:11.5px; border-radius:10px;}

  /* ---- CHAT THREAD (shared) ---- */
  .chat-scroll{flex:1; display:flex; flex-direction:column; justify-content:flex-end; padding:10px 16px 12px; gap:4px;}
  .day-chip{align-self:center; font-size:10px; color:var(--text-faint); font-family:var(--font-mono); background:var(--surface-2); padding:4px 12px; border-radius:20px; margin:10px 0;}
  .row{display:flex; gap:8px; align-items:flex-end; margin-bottom:4px;}
  .row.me{flex-direction:row-reverse;}
  .bubble{max-width:230px; padding:10px 13px; border-radius:16px; font-size:12.5px; line-height:1.45;}
  .bubble.them{background:var(--surface-2); border-bottom-left-radius:4px;}
  .bubble.me{background:var(--accent); color:#fff; border-bottom-right-radius:4px;}
  .bubble.system{background:transparent; color:var(--text-faint); font-family:var(--font-mono); font-size:10.5px; text-align:center; margin:6px auto;}
  .msg-meta{font-size:9.5px; color:var(--text-faint); margin-top:3px;}
  .msg-meta.me{text-align:right; color:#B8B0F5;}
  .media-bubble{width:190px; border-radius:16px; overflow:hidden; background:linear-gradient(135deg,#1c2233,#0e1119); display:flex; align-items:center; justify-content:center; height:130px; color:var(--text-faint); font-size:11.5px; border-bottom-left-radius:4px;}
  .voice-bubble{display:flex; align-items:center; gap:8px; background:var(--surface-2); border-radius:16px; padding:10px 13px; border-bottom-left-radius:4px; width:190px;}
  .voice-wave{flex:1; height:20px; background:repeating-linear-gradient(90deg, var(--text-faint) 0 2px, transparent 2px 5px); opacity:.5; border-radius:4px;}
  .sticker-bubble{font-size:44px; line-height:1;}
  .typing-row{display:flex; gap:8px; align-items:flex-end; padding:0 0 6px;}
  .typing-bubble{background:var(--surface-2); border-radius:16px; border-bottom-left-radius:4px; padding:12px 15px; display:flex; gap:4px;}
  .typing-dot{width:6px; height:6px; border-radius:50%; background:var(--text-faint);}
  .readreceipt{font-size:9px; color:#B8B0F5; text-align:right; margin-top:2px;}

  .chat-inputbar{display:flex; align-items:center; gap:8px; padding:10px 14px 16px; border-top:1px solid var(--line);}
  .plus-btn{width:36px; height:36px; border-radius:50%; background:var(--surface-2); display:flex; align-items:center; justify-content:center; color:var(--text-dim); font-size:17px; flex:none; border:1px solid var(--line);}
  .chat-input{flex:1; background:var(--surface-2); border:1px solid var(--line); border-radius:20px; padding:11px 15px; font-size:12.5px; color:var(--text-faint); display:flex; align-items:center; justify-content:space-between;}
  .mic-inline{color:var(--text-faint); font-size:14px;}
  .send-btn{width:38px; height:38px; border-radius:50%; background:var(--accent); display:flex; align-items:center; justify-content:center; color:#fff; flex:none;}

  /* ---- CHALLENGE INLINE CARD (chat context) ---- */
  .chal-card{background:var(--surface); border:1px solid var(--line); border-radius:16px; padding:12px; width:220px; margin-bottom:4px;}
  .chal-head{display:flex; align-items:center; gap:8px; margin-bottom:8px; font-size:11px; color:var(--text-dim); font-weight:700;}
  .chal-score{display:flex; align-items:center; justify-content:center; gap:12px; margin-bottom:8px;}
  .chal-score .v{font-family:var(--font-mono); font-weight:700; font-size:17px;}

  /* ---- ATTACHMENT SHEET ---- */
  .modal-layer{position:absolute; inset:0; display:flex; align-items:flex-end; z-index:60;}
  .scrim{position:absolute; inset:0; background:#000000CC;}
  .sheet{position:relative; width:100%; background:var(--surface); border-radius:26px 26px 0 0; border:1px solid var(--line); padding:10px 20px 30px;}
  .sheet-handle{width:36px; height:4px; background:var(--line); border-radius:4px; margin:6px auto 16px;}
  .attach-grid{display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin-bottom:18px;}
  .attach-opt{display:flex; flex-direction:column; align-items:center; gap:8px;}
  .attach-icon{width:54px; height:54px; border-radius:16px; display:flex; align-items:center; justify-content:center; font-size:22px;}
  .attach-label{font-size:10px; color:var(--text-dim); font-weight:600;}
  .sticker-row{display:flex; gap:10px; overflow-x:auto; padding-bottom:4px;}
  .sticker-item{flex:none; width:54px; height:54px; background:var(--surface-2); border-radius:14px; display:flex; align-items:center; justify-content:center; font-size:26px; border:1px solid var(--line);}

  /* ---- GROUP CREATION ---- */
  .form-wrap{padding:6px 20px 20px;}
  .field-label{font-size:11.5px; font-weight:700; color:var(--text-dim); margin:16px 0 7px;}
  .field{background:var(--surface); border:1px solid var(--line); border-radius:13px; padding:14px 15px; font-size:13.5px; color:var(--text); display:flex; align-items:center; gap:10px;}
  .field.faint{color:var(--text-faint);}
  .searchbar{background:var(--surface); border:1px solid var(--line); border-radius:13px; padding:11px 14px; font-size:13px; color:var(--text-faint); display:flex; align-items:center; gap:8px; margin:0 20px 12px;}
  .selected-strip{display:flex; gap:8px; padding:0 20px 14px; overflow-x:auto;}
  .sel-chip{flex:none; display:flex; flex-direction:column; align-items:center; gap:4px; width:52px;}
  .sel-chip .x{position:absolute; margin-left:32px; margin-top:-6px; width:16px; height:16px; border-radius:50%; background:var(--loss); color:#fff; font-size:9px; display:flex; align-items:center; justify-content:center;}
  .sel-chip .nm{font-size:9px; color:var(--text-dim); text-align:center;}
  .friend-row{display:flex; align-items:center; gap:12px; padding:11px 20px;}
  .friend-name{font-size:13px; font-weight:700;}
  .friend-meta{font-size:10.5px; color:var(--text-dim);}
  .checkbox{width:20px; height:20px; border-radius:6px; border:1.5px solid var(--text-faint); margin-left:auto; flex:none;}
  .checkbox.sel{background:var(--accent); border-color:var(--accent); display:flex; align-items:center; justify-content:center; color:#fff; font-size:12px;}`;

export default function PlaygroundMessagingDepth(): JSX.Element {
  const [activeAction, setActiveAction] = useState("");

  const action = (label: string) => setActiveAction(label);

  return (
    <>
      <style>{styles}</style>
      <div
        onClick={(event) => {
          const target = event.target as HTMLElement;
          const button = target.closest("button") as HTMLButtonElement | null;
          if (button && !button.disabled) {
            const text = button.innerText.trim();
            if (text) action(text);
          }
        }}
      >
<div className="rig">

  {/* 01 DM CHAT THREAD */}
  <div className="col">
  <div className="phone">
    <div className="notch"></div>
    <div className="statusbar"><span>9:41</span><span>●●●●  📶  🔋</span></div>
    <div className="screen-label">Direct Message</div>
    <div className="content">
      <div className="topbar">
        <div className="icon-btn">←</div>
        <div className="initials" style={{width: "38px", height: "38px", fontSize: "12px"}}>TK</div>
        <div style={{flex: "1"}}><div className="th-name">Tunde_K</div><div className="th-status"><span className="dot-on"></span>Online</div></div>
        <div className="icon-btn">⚔</div>
      </div>

      <div className="chat-scroll">
        <div className="day-chip">TODAY</div>

        <div className="row"><div className="initials" style={{width: "26px", height: "26px", fontSize: "9px"}}>TK</div><div className="bubble them">gg last night, that 89th minute goal was criminal 😭</div></div>
        <div className="row"><div className="initials" style={{width: "26px", height: "26px", fontSize: "9px"}}>TK</div><div className="bubble them">rematch tonight?</div></div>

        <div className="row me"><div className="bubble me">say less. 8pm?</div></div>
        <div className="msg-meta me">Read · 9:12 AM</div>

        <div className="row"><div className="initials" style={{width: "26px", height: "26px", fontSize: "9px"}}>TK</div><div className="media-bubble">📹 Clip · 0:18</div></div>
        <div className="row"><div className="initials" style={{width: "26px", height: "26px", fontSize: "9px"}}>TK</div><div className="voice-bubble"><span>🎙</span><div className="voice-wave"></div><span style={{fontSize: "10px", color: "var(--text-faint)"}}>0:14</span></div></div>

        <div className="row me">
          <div className="chal-card">
            <div className="chal-head">⚔ CHALLENGE SENT</div>
            <div className="chal-score"><div className="v">EA FC 26</div></div>
            <button className="btn btn-ghost btn-sm" style={{width: "100%"}}>View Challenge</button>
          </div>
        </div>
        <div className="msg-meta me">Delivered · 9:15 AM</div>

        <div className="typing-row">
          <div className="initials" style={{width: "26px", height: "26px", fontSize: "9px"}}>TK</div>
          <div className="typing-bubble"><div className="typing-dot"></div><div className="typing-dot"></div><div className="typing-dot"></div></div>
        </div>
      </div>

      <div className="chat-inputbar">
        <div className="plus-btn">＋</div>
        <div className="chat-input">Message… <span className="mic-inline">🎙</span></div>
        <div className="send-btn">➤</div>
      </div>
    </div>
  </div>
  <div className="caption">01 — DM Thread<br />Text, clip, voice note, inline Challenge card, typing indicator, read receipts</div>
  </div>

  {/* 02 ATTACHMENT PICKER */}
  <div className="col">
  <div className="phone">
    <div className="notch"></div>
    <div className="statusbar"><span>9:41</span><span>●●●●  📶  🔋</span></div>
    <div className="screen-label">Attachment Picker</div>
    <div className="content">
      <div className="topbar">
        <div className="icon-btn">←</div>
        <div className="initials" style={{width: "38px", height: "38px", fontSize: "12px"}}>TK</div>
        <div style={{flex: "1"}}><div className="th-name">Tunde_K</div><div className="th-status"><span className="dot-on"></span>Online</div></div>
        <div className="icon-btn">⚔</div>
      </div>
      <div className="chat-scroll">
        <div className="row"><div className="initials" style={{width: "26px", height: "26px", fontSize: "9px"}}>TK</div><div className="bubble them">rematch tonight?</div></div>
        <div className="row me"><div className="bubble me">say less. 8pm?</div></div>
      </div>
      <div className="chat-inputbar" style={{opacity: ".4"}}>
        <div className="plus-btn">＋</div>
        <div className="chat-input">Message…</div>
        <div className="send-btn">➤</div>
      </div>

      <div className="modal-layer">
        <div className="scrim"></div>
        <div className="sheet">
          <div className="sheet-handle"></div>
          <div className="attach-grid">
            <div className="attach-opt"><div className="attach-icon" style={{background: "#6C5CE722", color: "var(--accent)"}}>🖼</div><div className="attach-label">Gallery</div></div>
            <div className="attach-opt"><div className="attach-icon" style={{background: "#00D9A322", color: "var(--win)"}}>📷</div><div className="attach-label">Camera</div></div>
            <div className="attach-opt"><div className="attach-icon" style={{background: "#FFC53D22", color: "var(--gold)"}}>🎙</div><div className="attach-label">Voice Note</div></div>
            <div className="attach-opt"><div className="attach-icon" style={{background: "#A78BFA22", color: "var(--diamond)"}}>⚔</div><div className="attach-label">Challenge</div></div>
          </div>
          <div style={{fontSize: "11px", fontWeight: "700", color: "var(--text-dim)", marginBottom: "10px"}}>STICKERS & GIFS</div>
          <div className="sticker-row">
            <div className="sticker-item">🔥</div>
            <div className="sticker-item">😤</div>
            <div className="sticker-item">🏆</div>
            <div className="sticker-item">💀</div>
            <div className="sticker-item">😭</div>
            <div className="sticker-item">GG</div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div className="caption">02 — Attachment Picker<br />Media, camera, voice note, inline Challenge, stickers/GIFs</div>
  </div>

  {/* 03 CREATE GROUP CHAT */}
  <div className="col">
  <div className="phone">
    <div className="notch"></div>
    <div className="statusbar"><span>9:41</span><span>●●●●  📶  🔋</span></div>
    <div className="screen-label">New Group</div>
    <div className="content">
      <div className="topbar" style={{justifyContent: "space-between", paddingRight: "20px"}}>
        <div className="icon-btn">✕</div>
        <div style={{fontWeight: "700", fontSize: "14px"}}>New Group</div>
        <div style={{fontSize: "12.5px", color: "var(--accent)", fontWeight: "700"}}>Next</div>
      </div>

      <div className="selected-strip">
        <div className="sel-chip"><div className="initials" style={{width: "44px", height: "44px", fontSize: "13px", position: "relative"}}>TK<div className="x">✕</div></div><div className="nm">Tunde_K</div></div>
        <div className="sel-chip"><div className="initials" style={{width: "44px", height: "44px", fontSize: "13px", position: "relative"}}>FS<div className="x">✕</div></div><div className="nm">Fola_S</div></div>
        <div className="sel-chip"><div className="initials" style={{width: "44px", height: "44px", fontSize: "13px", position: "relative"}}>JB<div className="x">✕</div></div><div className="nm">JideB</div></div>
      </div>

      <div className="searchbar">🔍 Search friends</div>

      <div style={{padding: "2px 20px 8px", fontSize: "11px", color: "var(--text-dim)", fontWeight: "700"}}>FRIENDS</div>

      <div className="friend-row">
        <div className="initials" style={{width: "40px", height: "40px", fontSize: "12px"}}>TK</div>
        <div style={{flex: "1"}}><div className="friend-name">Tunde_K</div><div className="friend-meta">Gold · EA FC 26</div></div>
        <div className="checkbox sel">✓</div>
      </div>
      <div className="friend-row">
        <div className="initials" style={{width: "40px", height: "40px", fontSize: "12px"}}>FS</div>
        <div style={{flex: "1"}}><div className="friend-name">Fola_Speed</div><div className="friend-meta">Bronze · Clash Royale</div></div>
        <div className="checkbox sel">✓</div>
      </div>
      <div className="friend-row">
        <div className="initials" style={{width: "40px", height: "40px", fontSize: "12px"}}>JB</div>
        <div style={{flex: "1"}}><div className="friend-name">JideBaller</div><div className="friend-meta">Silver · CODM</div></div>
        <div className="checkbox sel">✓</div>
      </div>
      <div className="friend-row">
        <div className="initials" style={{width: "40px", height: "40px", fontSize: "12px"}}>NK</div>
        <div style={{flex: "1"}}><div className="friend-name">Naija_King</div><div className="friend-meta">Diamond · EA FC 26</div></div>
        <div className="checkbox"></div>
      </div>
      <div className="friend-row">
        <div className="initials" style={{width: "40px", height: "40px", fontSize: "12px"}}>AR</div>
        <div style={{flex: "1"}}><div className="friend-name">Amaka_R</div><div className="friend-meta">Platinum · Clash Royale</div></div>
        <div className="checkbox"></div>
      </div>
      <div style={{height: "16px"}}></div>
    </div>
  </div>
  <div className="caption">03 — Create Group Chat<br />Multi-select friends, selected strip up top</div>
  </div>

  {/* 04 GROUP CHAT NAME + THREAD */}
  <div className="col">
  <div className="phone">
    <div className="notch"></div>
    <div className="statusbar"><span>9:41</span><span>●●●●  📶  🔋</span></div>
    <div className="screen-label">Group Chat</div>
    <div className="content">
      <div className="form-wrap" style={{paddingBottom: "0"}}>
        <div className="field-label">GROUP NAME</div>
        <div className="field faint">e.g. Weekend Grind Squad</div>
      </div>

      <div style={{height: "1px", background: "var(--line)", margin: "10px 0 0"}}></div>

      <div className="topbar" style={{paddingTop: "12px"}}>
        <div className="icon-btn">←</div>
        <div style={{display: "flex"}}><div className="initials" style={{width: "34px", height: "34px", fontSize: "10px", border: "2px solid var(--bg)"}}>TK</div><div className="initials" style={{width: "34px", height: "34px", fontSize: "10px", marginLeft: "-12px", border: "2px solid var(--bg)"}}>FS</div><div className="initials" style={{width: "34px", height: "34px", fontSize: "10px", marginLeft: "-12px", border: "2px solid var(--bg)"}}>JB</div></div>
        <div style={{flex: "1"}}><div className="th-name">Weekend Grind Squad</div><div style={{fontSize: "10.5px", color: "var(--text-dim)"}}>You, Tunde_K, Fola_S, JideB</div></div>
        <div className="icon-btn">⋯</div>
      </div>

      <div className="chat-scroll" style={{flex: "1"}}>
        <div className="bubble system">You created "Weekend Grind Squad"</div>
        <div className="bubble system">Tunde_K, Fola_S, and JideB joined</div>

        <div className="row"><div className="initials" style={{width: "26px", height: "26px", fontSize: "9px"}}>FS</div><div><div style={{fontSize: "10px", color: "var(--text-faint)", marginBottom: "2px"}}>Fola_Speed</div><div className="bubble them">yoo nice, who's grinding this weekend</div></div></div>
        <div className="row"><div className="initials" style={{width: "26px", height: "26px", fontSize: "9px"}}>JB</div><div><div style={{fontSize: "10px", color: "var(--text-faint)", marginBottom: "2px"}}>JideBaller</div><div className="bubble them sticker-bubble" style={{background: "transparent", padding: "0"}}>🔥</div></div></div>
        <div className="row me"><div className="bubble me">count me in, Saturday afternoon works</div></div>
      </div>

      <div className="chat-inputbar">
        <div className="plus-btn">＋</div>
        <div className="chat-input">Message the group…</div>
        <div className="send-btn">➤</div>
      </div>
    </div>
  </div>
  <div className="caption">04 — Group Chat Thread<br />Naming step + stacked-avatar header + system messages</div>
  </div>

</div>      </div>

      {activeAction && (
        <div
          style={{
            position: "fixed",
            left: "50%",
            top: "18px",
            transform: "translateX(-50%)",
            padding: "9px 13px",
            borderRadius: "12px",
            background: "#111",
            color: "#fff",
            fontSize: "11px",
            zIndex: 9999,
            boxShadow: "0 8px 24px rgba(0,0,0,.25)",
          }}
        >
          {activeAction}
        </div>
      )}
    </>
  );
}
