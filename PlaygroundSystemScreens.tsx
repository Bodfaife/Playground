import React, { useState, type ReactNode } from "react";

const styles = String.raw`:root{
    --bg:#0B0D12; --surface:#12151D; --surface-2:#191D28; --surface-3:#222736; --line:#262B39;
    --text:#EDEFF5; --text-dim:#8B92A7; --text-faint:#565D72;
    --accent:#6C5CE7; --accent-soft:#6C5CE733;
    --win:#00D9A3; --win-soft:#00D9A322;
    --loss:#FF4757; --loss-soft:#FF475722;
    --warn:#FFC53D; --warn-soft:#FFC53D22;
    --gold:#FFC53D; --diamond:#A78BFA;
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
  .brand{font-family:var(--font-display); font-weight:700; font-size:17px;}
  .tb-title{font-weight:700; font-size:14px;}
  .initials{border-radius:50%; background:var(--surface-3); display:flex; align-items:center; justify-content:center; font-family:var(--font-display); font-weight:700; flex:none;}

  .btn{font-family:var(--font-body); font-weight:700; font-size:14px; border:none; cursor:pointer; border-radius:14px; padding:14px 18px; display:flex; align-items:center; justify-content:center; gap:8px;}
  .btn-primary{background:var(--accent); color:#fff;}
  .btn-ghost{background:var(--surface-2); color:var(--text); border:1px solid var(--line);}
  .btn-sm{padding:8px 13px; font-size:11.5px; border-radius:10px;}

  /* ---- NOTIFICATIONS ---- */
  .notif-tabs{display:flex; gap:8px; padding:2px 20px 12px; overflow-x:auto;}
  .notif-tab{flex:none; padding:7px 14px; border-radius:20px; font-size:11.5px; font-weight:700; background:var(--surface-2); color:var(--text-dim); border:1px solid var(--line);}
  .notif-tab.active{background:var(--text); color:#0B0D12;}
  .notif-group-label{padding:14px 20px 8px; font-size:11px; font-weight:700; color:var(--text-dim); letter-spacing:.03em;}
  .notif-row{display:flex; align-items:center; gap:12px; padding:11px 20px;}
  .notif-row.unread{background:linear-gradient(90deg,var(--accent-soft),transparent);}
  .n-icon{width:38px; height:38px; border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:16px; flex:none;}
  .n-text{font-size:12.5px; line-height:1.4;}
  .n-text b{font-weight:700;}
  .n-time{font-size:10px; color:var(--text-faint); margin-top:3px;}
  .n-dot{width:7px; height:7px; border-radius:50%; background:var(--accent); flex:none;}

  /* ---- SETTINGS ---- */
  .settings-profile{display:flex; align-items:center; gap:12px; margin:4px 20px 18px; padding:13px; background:var(--surface); border:1px solid var(--line); border-radius:16px;}
  .sp-name{font-size:13.5px; font-weight:700;}
  .sp-sub{font-size:11px; color:var(--text-dim); margin-top:2px;}
  .settings-group-label{padding:6px 20px 8px; font-size:11px; font-weight:700; color:var(--text-dim); letter-spacing:.03em;}
  .settings-block{margin:0 20px 16px; background:var(--surface); border:1px solid var(--line); border-radius:16px; overflow:hidden;}
  .settings-row{display:flex; align-items:center; gap:12px; padding:13px 15px; border-bottom:1px solid var(--line); font-size:13px;}
  .settings-row:last-child{border-bottom:none;}
  .settings-row .si{font-size:15px; width:22px; text-align:center; color:var(--text-dim);}
  .settings-row .chev{margin-left:auto; color:var(--text-faint);}
  .settings-row.danger{color:var(--loss);}
  .settings-row.danger .si{color:var(--loss);}

  /* ---- EMPTY STATES ---- */
  .empty-wrap{flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:30px;}
  .empty-icon{width:88px; height:88px; border-radius:26px; background:var(--surface); border:1px solid var(--line); display:flex; align-items:center; justify-content:center; font-size:34px; margin-bottom:20px;}
  .empty-title{font-family:var(--font-display); font-size:17px; font-weight:700;}
  .empty-sub{font-size:12.5px; color:var(--text-dim); margin-top:8px; line-height:1.55; max-width:260px;}
  .empty-actions{display:flex; flex-direction:column; gap:9px; width:100%; margin-top:24px; max-width:260px;}

  .elig-track{margin:22px 20px 0; padding:14px; background:var(--surface); border:1px solid var(--line); border-radius:16px; width:calc(100% - 40px); max-width:260px;}
  .elig-bar-bg{height:8px; background:var(--surface-2); border-radius:8px; overflow:hidden;}
  .elig-bar-fill{height:100%; background:linear-gradient(90deg,var(--accent),#8B7CF6); border-radius:8px;}
  .elig-label{font-size:10.5px; color:var(--text-dim); margin-top:8px; font-family:var(--font-mono); text-align:center;}

  /* ---- ERROR / OFFLINE ---- */
  .error-wrap{flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:30px;}
  .error-icon{width:80px; height:80px; border-radius:50%; background:var(--loss-soft); display:flex; align-items:center; justify-content:center; font-size:32px; margin-bottom:18px;}
  .banner-offline{position:absolute; top:58px; left:0; right:0; background:var(--warn-soft); border-top:1px solid #FFC53D44; border-bottom:1px solid #FFC53D44; padding:8px 20px; font-size:11px; color:#F0D48A; text-align:center; font-weight:600; z-index:40;}`;

type NotificationFilter = "All" | "Challenges" | "Messages" | "Communities";

const notifications = [
  ["⚔", "Tunde_K", "challenged you to EA FC 26", "4 min ago", true],
  ["🏆", "You", "rank up! Platinum → Diamond in EA FC 26", "1 hr ago", true],
  ["💬", "JideBaller", "sent you a message", "3 hr ago", false],
  ["📈", "You", "moved up 18 spots on the EA FC 26 leaderboard", "5 hr ago", false],
  ["🏫", "UNILAG Gamers", "— bracket for Weekend Cup is live", "6 hr ago", false],
  ["👥", "Naija_King", "accepted your friend request", "Yesterday", false],
  ["🎖", "Achievement unlocked:", "7-Win Streak", "2 days ago", false],
] as const;

function Phone({
  label,
  caption,
  children,
}: {
  label: string;
  caption: string;
  children: ReactNode;
}) {
  return (
    <div className="col">
      <div className="phone">
        <div className="notch" />
        <div className="statusbar">
          <span>9:41</span>
          <span>●●●●  📶  🔋</span>
        </div>
        <div className="screen-label">{label}</div>
        <div className="content">{children}</div>
      </div>
      <div className="caption">{caption}</div>
    </div>
  );
}

export default function PlaygroundSystemScreens(): JSX.Element {
  const [notificationFilter, setNotificationFilter] = useState<NotificationFilter>("All");
  const [settingsMessage, setSettingsMessage] = useState("");
  const [friendAction, setFriendAction] = useState("");
  const [challengeSent, setChallengeSent] = useState(false);
  const [offlineAction, setOfflineAction] = useState<"retry" | "waiting" | "">("");

  const handleSettings = (label: string) => {
    setSettingsMessage(`${label} selected`);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="rig">

        <Phone
          label="Notifications"
          caption={"01 — Notifications\nGrouped by time, filterable by category, unread state"}
        >
          <div className="topbar">
            <div className="brand" style={{ fontSize: "17px" }}>Notifications</div>
            <button className="icon-btn" onClick={() => handleSettings("Notification settings")}>⚙</button>
          </div>

          <div className="notif-tabs">
            {(["All", "Challenges", "Messages", "Communities"] as NotificationFilter[]).map((tab) => (
              <button
                key={tab}
                className={`notif-tab ${notificationFilter === tab ? "active" : ""}`}
                onClick={() => setNotificationFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="notif-group-label">NEW</div>
          {notifications.slice(0, 2).map(([icon, who, message, time, unread]) => (
            <div className={`notif-row ${unread ? "unread" : ""}`} key={who + time}>
              <div className="n-icon" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>{icon}</div>
              <div style={{ flex: 1 }}>
                <div className="n-text"><b>{who}</b> {message}</div>
                <div className="n-time">{time}</div>
              </div>
              {unread && <div className="n-dot" />}
            </div>
          ))}

          <div className="notif-group-label">TODAY</div>
          {notifications.slice(2, 5).map(([icon, who, message, time]) => (
            <div className="notif-row" key={who + time}>
              <div className="n-icon" style={{ background: "var(--surface-2)", color: "var(--text-dim)" }}>{icon}</div>
              <div style={{ flex: 1 }}>
                <div className="n-text"><b>{who}</b> {message}</div>
                <div className="n-time">{time}</div>
              </div>
            </div>
          ))}

          <div className="notif-group-label">EARLIER</div>
          {notifications.slice(5).map(([icon, who, message, time]) => (
            <div className="notif-row" key={who + time}>
              <div className="n-icon" style={{ background: "var(--surface-2)", color: "var(--text-dim)" }}>{icon}</div>
              <div style={{ flex: 1 }}>
                <div className="n-text"><b>{who}</b> {message}</div>
                <div className="n-time">{time}</div>
              </div>
            </div>
          ))}
          <div style={{ height: "16px" }} />
        </Phone>

        <Phone
          label="Settings"
          caption={"02 — Settings\nAccount / Preferences / Support grouping"}
        >
          <div className="topbar">
            <button className="icon-btn" onClick={() => handleSettings("Back")}>←</button>
            <div className="tb-title">Settings</div>
            <div style={{ width: "36px" }} />
          </div>

          <div className="settings-profile">
            <div className="initials" style={{ width: "46px", height: "46px", fontSize: "15px" }}>YU</div>
            <div>
              <div className="sp-name">You_Underscore</div>
              <div className="sp-sub">@you_ug · Diamond · EA FC 26</div>
            </div>
          </div>

          <div className="settings-group-label">ACCOUNT</div>
          <div className="settings-block">
            {["Edit Profile", "Connected Accounts", "Privacy", "Trust & Safety"].map((item) => (
              <button className="settings-row" key={item} onClick={() => handleSettings(item)}>
                <span className="si">{item === "Edit Profile" ? "👤" : item === "Connected Accounts" ? "🔗" : item === "Privacy" ? "🔒" : "🛡"}</span>
                {item}<span className="chev">›</span>
              </button>
            ))}
          </div>

          <div className="settings-group-label">PREFERENCES</div>
          <div className="settings-block">
            {["Notifications", "Appearance", "Language"].map((item) => (
              <button className="settings-row" key={item} onClick={() => handleSettings(item)}>
                <span className="si">{item === "Notifications" ? "🔔" : item === "Appearance" ? "🌙" : "🌐"}</span>
                {item}<span className="chev">›</span>
              </button>
            ))}
          </div>

          <div className="settings-group-label">SUPPORT</div>
          <div className="settings-block">
            {["Help Center", "Terms & Privacy Policy", "Report a Problem"].map((item) => (
              <button className="settings-row" key={item} onClick={() => handleSettings(item)}>
                <span className="si">{item === "Help Center" ? "❓" : item === "Terms & Privacy Policy" ? "📄" : "📣"}</span>
                {item}<span className="chev">›</span>
              </button>
            ))}
          </div>

          <div className="settings-block">
            <button
              className="settings-row danger"
              onClick={() => handleSettings("Log Out")}
            >
              <span className="si">🚪</span>Log Out
            </button>
          </div>

          {settingsMessage && (
            <div style={{ textAlign: "center", fontSize: "11px", color: "var(--accent)", paddingBottom: "8px" }}>
              {settingsMessage}
            </div>
          )}
          <div style={{ textAlign: "center", fontSize: "10px", color: "var(--text-faint)", fontFamily: "var(--font-mono)", paddingBottom: "16px" }}>
            Playground v1.0.0
          </div>
        </Phone>

        <Phone
          label="Empty · Friends"
          caption={"03 — Empty State · No Friends\nAction-oriented, points straight to Discover"}
        >
          <div className="topbar">
            <div className="brand" style={{ fontSize: "17px" }}>Friends</div>
            <button className="icon-btn" onClick={() => setFriendAction("Invite flow opened")}>＋</button>
          </div>
          <div className="empty-wrap">
            <div className="empty-icon">👥</div>
            <div className="empty-title">No opponents yet</div>
            <div className="empty-sub">
              Add a few players to start building your rivalry history — or jump
              straight into Discover to find people in your games.
            </div>
            <div className="empty-actions">
              <button
                className="btn btn-primary"
                style={{ width: "100%" }}
                onClick={() => setFriendAction("Opening Discover")}
              >
                Find Players to Challenge
              </button>
              <button
                className="btn btn-ghost"
                style={{ width: "100%" }}
                onClick={() => setFriendAction("Invite flow opened")}
              >
                Invite Friends
              </button>
              {friendAction && (
                <div style={{ fontSize: "11px", color: "var(--accent)" }}>{friendAction}</div>
              )}
            </div>
          </div>
        </Phone>

        <Phone
          label="Empty · Leaderboard"
          caption={"04 — Empty State · Not Yet Ranked\nTies directly to the 10-match eligibility rule from the PRD"}
        >
          <div className="topbar">
            <button className="icon-btn">←</button>
            <div className="tb-title">Clash Royale Leaderboard</div>
            <div style={{ width: "36px" }} />
          </div>

          <div className="empty-wrap" style={{ paddingTop: "10px" }}>
            <div className="empty-icon">🏆</div>
            <div className="empty-title">Not ranked yet</div>
            <div className="empty-sub">
              Play 10 confirmed matches in Clash Royale to appear on this
              leaderboard — that's the minimum needed for a fair placement.
            </div>

            <div className="elig-track">
              <div className="elig-bar-bg">
                <div className="elig-bar-fill" style={{ width: "40%" }} />
              </div>
              <div className="elig-label">4 / 10 matches played</div>
            </div>

            <div className="empty-actions">
              <button
                className="btn btn-primary"
                style={{ width: "100%" }}
                onClick={() => setChallengeSent(true)}
              >
                {challengeSent ? "Challenge Ready ✓" : "Send a Challenge"}
              </button>
            </div>
          </div>
        </Phone>

        <Phone
          label="Error / Offline"
          caption={"05 — Error / Offline State\nQueues the action instead of losing it — no dead end"}
        >
          <div className="banner-offline">⚠ No connection · Showing cached data</div>

          <div className="topbar" style={{ marginTop: "26px" }}>
            <button className="icon-btn">←</button>
            <div className="tb-title">Match Room</div>
            <div style={{ width: "36px" }} />
          </div>

          <div className="error-wrap">
            <div className="error-icon">📡</div>
            <div className="empty-title">Couldn't submit your result</div>
            <div className="empty-sub">
              You're offline right now. We've saved your result and screenshot —
              it'll send automatically as soon as you're back online.
            </div>
            <div className="empty-actions">
              <button
                className="btn btn-primary"
                style={{ width: "100%" }}
                onClick={() => setOfflineAction("retry")}
              >
                {offlineAction === "retry" ? "Queued for Retry ✓" : "Try Again"}
              </button>
              <button
                className="btn btn-ghost"
                style={{ width: "100%" }}
                onClick={() => setOfflineAction("waiting")}
              >
                {offlineAction === "waiting" ? "Waiting for Connection…" : "Keep Waiting"}
              </button>
            </div>
          </div>
        </Phone>

      </div>
    </>
  );
}
