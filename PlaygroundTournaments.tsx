import React, { useState, type ReactNode } from "react";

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
  .brand{font-family:var(--font-display); font-weight:700; font-size:17px;}
  .tb-title{font-weight:700; font-size:14px;}
  .tb-sub{font-size:10.5px; color:var(--text-dim); text-align:center; margin-top:1px;}

  .ring{position:relative; display:flex; align-items:center; justify-content:center; flex:none;}
  .initials{position:absolute; border-radius:50%; background:var(--surface-3); display:flex; align-items:center; justify-content:center; font-family:var(--font-display); font-weight:700;}

  .btn{font-family:var(--font-body); font-weight:700; font-size:14px; border:none; cursor:pointer; border-radius:14px; padding:14px 18px; display:flex; align-items:center; justify-content:center; gap:8px;}
  .btn-primary{background:var(--accent); color:#fff;}
  .btn-ghost{background:var(--surface-2); color:var(--text); border:1px solid var(--line);}
  .btn-win{background:var(--win); color:#04120D;}
  .btn-sm{padding:8px 13px; font-size:11.5px; border-radius:10px;}
  .pill{padding:5px 11px; border-radius:20px; font-size:10.5px; font-weight:700; font-family:var(--font-mono);}

  /* ---- BROWSE ---- */
  .segctl{margin:2px 20px 14px; display:flex; background:var(--surface-2); border-radius:12px; padding:3px; border:1px solid var(--line);}
  .seg{flex:1; text-align:center; padding:8px 0; font-size:12px; font-weight:700; border-radius:9px; color:var(--text-dim);}
  .seg.active{background:var(--accent); color:#fff;}
  .filter-scroll{display:flex; gap:8px; padding:0 20px 14px; overflow-x:auto;}
  .filter-chip{flex:none; padding:7px 13px; border-radius:20px; font-size:11px; font-weight:700; background:var(--surface-2); color:var(--text-dim); border:1px solid var(--line);}
  .filter-chip.active{background:var(--text); color:#0B0D12;}
  .tourn-card{margin:0 20px 12px; background:var(--surface); border:1px solid var(--line); border-radius:18px; overflow:hidden;}
  .tc-banner{height:64px; background:linear-gradient(135deg,var(--surface-3),#0e1119); display:flex; align-items:center; justify-content:space-between; padding:0 14px;}
  .tc-status{font-size:9.5px; font-weight:700; font-family:var(--font-mono); padding:4px 9px; border-radius:20px;}
  .tc-body{padding:12px 14px 14px;}
  .tc-title{font-family:var(--font-display); font-weight:700; font-size:14px;}
  .tc-meta{font-size:11px; color:var(--text-dim); margin-top:4px;}
  .tc-foot{display:flex; align-items:center; justify-content:space-between; margin-top:12px;}
  .tc-slots{font-size:10.5px; color:var(--text-faint); font-family:var(--font-mono);}

  /* ---- CREATE ---- */
  .form-wrap{padding:6px 22px 24px;}
  .field-label{font-size:11.5px; font-weight:700; color:var(--text-dim); margin:16px 0 7px;}
  .field{background:var(--surface); border:1px solid var(--line); border-radius:13px; padding:14px 15px; font-size:13.5px; color:var(--text); display:flex; align-items:center; justify-content:space-between;}
  .field.faint{color:var(--text-faint);}
  .chip-row{display:flex; gap:8px; flex-wrap:wrap;}
  .chip-opt{padding:9px 14px; border-radius:11px; background:var(--surface); border:1.5px solid var(--line); font-size:12px; font-weight:600; color:var(--text-dim);}
  .chip-opt.sel{border-color:var(--accent); background:var(--accent-soft); color:var(--text);}
  .stepper{display:flex; align-items:center; justify-content:space-between; background:var(--surface); border:1px solid var(--line); border-radius:13px; padding:10px 14px;}
  .stepper .sv{font-family:var(--font-mono); font-weight:700; font-size:15px;}
  .stepper .sb{width:30px; height:30px; border-radius:9px; background:var(--surface-2); display:flex; align-items:center; justify-content:center; font-weight:700; border:1px solid var(--line);}

  /* ---- TOURNAMENT DETAIL ---- */
  .detail-hero{padding:4px 20px 0;}
  .detail-banner{height:120px; border-radius:18px; background:linear-gradient(140deg,#241f3d,#0e1119); position:relative; display:flex; align-items:flex-end; padding:14px;}
  .detail-hero .status-pill{position:absolute; top:12px; left:14px;}
  .dh-title{font-family:var(--font-display); font-weight:700; font-size:18px;}
  .dh-meta{font-size:11px; color:var(--text-dim); margin-top:8px; display:flex; gap:14px;}
  .info-strip{display:flex; gap:10px; margin:14px 20px;}
  .info-chip{flex:1; background:var(--surface); border:1px solid var(--line); border-radius:14px; padding:11px; text-align:center;}
  .info-chip .v{font-family:var(--font-mono); font-weight:700; font-size:15px;}
  .info-chip .k{font-size:9.5px; color:var(--text-dim); margin-top:3px;}
  .tab-row{display:flex; gap:22px; padding:2px 20px 12px; border-bottom:1px solid var(--line); margin:0 0 4px;}
  .tab-item{font-size:12.5px; font-weight:700; color:var(--text-faint); padding-bottom:10px;}
  .tab-item.active{color:var(--text); border-bottom:2px solid var(--accent);}
  .rules-block{margin:0 20px; font-size:12px; color:#C7CCDA; line-height:1.7;}
  .checkin-card{margin:16px 20px; padding:16px; background:var(--warn-soft); border:1px solid #FFC53D44; border-radius:16px; text-align:center;}
  .checkin-card .t{font-weight:700; font-size:13.5px; margin-bottom:4px;}
  .checkin-card .s{font-size:11px; color:#E4CE94; margin-bottom:12px;}

  /* ---- BRACKET ---- */
  .bracket-scroll{overflow-x:auto; padding:10px 16px 20px;}
  .bracket{display:flex; gap:26px; align-items:center; min-width:640px;}
  .round-col{display:flex; flex-direction:column; gap:14px;}
  .round-label{font-family:var(--font-mono); font-size:10px; color:var(--text-faint); text-align:center; margin-bottom:6px; letter-spacing:.05em;}
  .match-box{width:140px; background:var(--surface); border:1px solid var(--line); border-radius:12px; overflow:hidden;}
  .mb-row{display:flex; align-items:center; justify-content:space-between; padding:8px 9px; font-size:11px; font-weight:600;}
  .mb-row.win{background:var(--win-soft); color:var(--win); font-weight:700;}
  .mb-row.lose{color:var(--text-faint);}
  .mb-row + .mb-row{border-top:1px solid var(--line);}
  .r2{margin-top:44px;}
  .r3{margin-top:120px;}
  .champ-box{width:140px; text-align:center; background:linear-gradient(150deg,#3a2f66,#1a1730); border:1px solid #6C5CE755; border-radius:14px; padding:14px 8px;}
  .champ-box .cr{font-size:22px;}
  .champ-box .cn{font-size:11.5px; font-weight:700; margin-top:6px;}

  /* ---- ORGANIZER TOOLS ---- */
  .admin-strip{display:flex; gap:8px; padding:2px 20px 14px; overflow-x:auto;}
  .admin-tab{flex:none; padding:8px 14px; border-radius:20px; font-size:11.5px; font-weight:700; background:var(--surface-2); color:var(--text-dim); border:1px solid var(--line);}
  .admin-tab.active{background:var(--text); color:#0B0D12;}
  .part-row{display:flex; align-items:center; gap:11px; padding:10px 14px; margin:0 20px 8px; background:var(--surface); border:1px solid var(--line); border-radius:13px;}
  .participant-avatar{width:36px;height:36px;border-radius:10px;background:var(--surface-3);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:11px;}\n  .part-name{font-size:12.5px; font-weight:700;}
  .part-meta{font-size:10px; color:var(--text-dim); margin-top:1px;}
  .flag-row{background:var(--loss-soft); border:1px solid #FF475744;}`;

type Tournament = {
  name: string;
  status: string;
};

const tournamentList: Tournament[] = [
  { name: "UNILAG Weekend Cup", status: "CHECK-IN OPEN" },
  { name: "Lagos CODM Showdown", status: "STARTS IN 2D" },
  { name: "Clash Royale Nigeria Open", status: "LIVE" },
];

export default function PlaygroundTournaments(): JSX.Element {
  const [browseTab, setBrowseTab] = useState<"mine" | "browse">("browse");
  const [filter, setFilter] = useState("All games");
  const [joined, setJoined] = useState<string[]>([]);
  const [created, setCreated] = useState(false);
  const [detailTab, setDetailTab] = useState("Overview");
  const [checkedIn, setCheckedIn] = useState(false);
  const [adminTab, setAdminTab] = useState("Participants");
  const [checkInMinutes, setCheckInMinutes] = useState(30);
  const [format, setFormat] = useState("Single Elimination");
  const [size, setSize] = useState("32");
  const [seeding, setSeeding] = useState("Random");
  const [name, setName] = useState("");

  const toggleJoin = (item: string) => {
    setJoined((current) =>
      current.includes(item)
        ? current.filter((x) => x !== item)
        : [...current, item]
    );
  };

  const Screen = ({
    label,
    caption,
    children,
  }: {
    label: string;
    caption: string;
    children: ReactNode;
  }) => (
    <div className="col">
      <div className="phone">
        <div className="notch" />
        <div className="statusbar">
          <span>9:41</span><span>●●●●  📶  🔋</span>
        </div>
        <div className="screen-label">{label}</div>
        <div className="content">{children}</div>
      </div>
      <div className="caption">{caption}</div>
    </div>
  );

  return (
    <>
      <style>{styles}</style>
      <div className="rig">

        <Screen label="Tournaments" caption={"01 — Browse Tournaments\nMy Tournaments / Browse, with live status states"}>
          <div className="topbar">
            <div className="brand">Tournaments</div>
            <button className="icon-btn">＋</button>
          </div>

          <div className="segctl">
            <button className={`seg ${browseTab === "mine" ? "active" : ""}`} onClick={() => setBrowseTab("mine")}>
              My Tournaments
            </button>
            <button className={`seg ${browseTab === "browse" ? "active" : ""}`} onClick={() => setBrowseTab("browse")}>
              Browse
            </button>
          </div>

          <div className="filter-scroll">
            {["All games", "EA FC 26", "CODM", "Clash Royale", "Open now"].map((item) => (
              <button
                key={item}
                className={`filter-chip ${filter === item ? "active" : ""}`}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {browseTab === "mine" ? (
            <div style={{ padding: "18px 20px", textAlign: "center", color: "var(--text-dim)", fontSize: "12px" }}>
              {joined.length ? `You joined ${joined.length} tournament${joined.length > 1 ? "s" : ""}.` : "You haven't joined any tournaments yet."}
            </div>
          ) : (
            tournamentList.map((t) => {
              const isJoined = joined.includes(t.name);
              const full = t.name === "Clash Royale Nigeria Open";
              return (
                <div className="tourn-card" key={t.name}>
                  <div className="tc-banner">
                    <span
                      className="tc-status"
                      style={{
                        background: t.status === "CHECK-IN OPEN" ? "var(--win-soft)" : "var(--surface-3)",
                        color: t.status === "CHECK-IN OPEN" ? "var(--win)" : "var(--text-dim)",
                      }}
                    >
                      {t.status}
                    </span>
                    <span style={{ fontSize: "22px" }}>{t.name.includes("CODM") ? "🎯" : t.name.includes("Clash") ? "👑" : "⚽"}</span>
                  </div>
                  <div className="tc-body">
                    <div className="tc-title">{t.name}</div>
                    <div className="tc-meta">
                      {t.name.includes("CODM")
                        ? "Call of Duty Mobile · Round Robin · Hosted by Naija_King"
                        : t.name.includes("Clash")
                        ? "Clash Royale · Single Elim · 8,204 followers"
                        : "EA Sports FC 26 · Single Elim · Hosted by UNILAG Gamers"}
                    </div>
                    <div className="tc-foot">
                      <div className="tc-slots">{t.name.includes("Clash") ? "64 / 64 slots" : t.name.includes("CODM") ? "12 / 16 slots" : "27 / 32 slots"}</div>
                      <button
                        className={`btn ${isJoined ? "btn-ghost" : "btn-primary"} btn-sm`}
                        disabled={full}
                        onClick={() => !full && toggleJoin(t.name)}
                      >
                        {t.status === "LIVE" ? "Watch" : isJoined ? "Joined" : "Join"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
          <div style={{ height: "16px" }} />
        </Screen>

        <Screen label="Create Tournament" caption={"02 — Create Tournament\nOrganizer setup: format, size, seeding, check-in"}>
          <div className="topbar">
            <button className="icon-btn">✕</button>
            <div className="tb-title">Create Tournament</div>
            <div style={{ width: "36px" }} />
          </div>

          <div className="form-wrap" style={{ paddingTop: 0 }}>
            <label className="field-label">TOURNAMENT NAME</label>
            <input className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. UNILAG Weekend Cup" />

            <div className="field-label">GAME</div>
            <button className="field" type="button">⚽ EA Sports FC 26 <span style={{ color: "var(--text-faint)" }}>›</span></button>

            <div className="field-label">FORMAT</div>
            <div className="chip-row">
              {["Single Elimination", "Round Robin"].map((x) => (
                <button key={x} className={`chip-opt ${format === x ? "sel" : ""}`} onClick={() => setFormat(x)}>{x}</button>
              ))}
            </div>

            <div className="field-label">MAX PARTICIPANTS</div>
            <div className="chip-row">
              {["8", "16", "32", "64"].map((x) => (
                <button key={x} className={`chip-opt ${size === x ? "sel" : ""}`} onClick={() => setSize(x)}>{x}</button>
              ))}
            </div>

            <div className="field-label">SEEDING</div>
            <div className="chip-row">
              {["Random", "Rank-based"].map((x) => (
                <button key={x} className={`chip-opt ${seeding === x ? "sel" : ""}`} onClick={() => setSeeding(x)}>{x}</button>
              ))}
            </div>

            <div className="field-label">CHECK-IN WINDOW</div>
            <div className="stepper">
              <button className="sb" onClick={() => setCheckInMinutes(Math.max(15, checkInMinutes - 15))}>−</button>
              <div className="sv">{checkInMinutes} min before start</div>
              <button className="sb" onClick={() => setCheckInMinutes(Math.min(120, checkInMinutes + 15))}>+</button>
            </div>

            <div className="field-label">START DATE &amp; TIME</div>
            <button className="field faint">Sat, Aug 15 · 6:00 PM</button>

            <button className="btn btn-primary" style={{ width: "100%", marginTop: "22px" }} onClick={() => setCreated(true)}>
              {created ? "Tournament Created ✓" : "Create Tournament"}
            </button>
          </div>
        </Screen>

        <Screen label="Tournament Detail" caption={"03 — Tournament Detail\nOverview tab with Check-In state"}>
          <div className="topbar">
            <button className="icon-btn">←</button>
            <div style={{ width: "36px" }} />
            <button className="icon-btn">📤</button>
          </div>

          <div className="detail-hero">
            <div className="detail-banner">
              <span className="pill status-pill" style={{ background: "var(--win-soft)", color: "var(--win)" }}>CHECK-IN OPEN</span>
              <div>
                <div className="dh-title">UNILAG Weekend Cup</div>
                <div className="dh-meta"><span>⚽ EA FC 26</span><span>🏆 Single Elim</span></div>
              </div>
            </div>
          </div>

          <div className="info-strip">
            <div className="info-chip"><div className="v">27/32</div><div className="k">Players</div></div>
            <div className="info-chip"><div className="v">Random</div><div className="k">Seeding</div></div>
            <div className="info-chip"><div className="v">6:00 PM</div><div className="k">Sat, Aug 15</div></div>
          </div>

          <div className="tab-row">
            {["Overview", "Bracket", "Participants"].map((tab) => (
              <button key={tab} className={`tab-item ${detailTab === tab ? "active" : ""}`} onClick={() => setDetailTab(tab)}>{tab}</button>
            ))}
          </div>

          {detailTab === "Overview" && (
            <>
              <div className="checkin-card">
                <div className="t">{checkedIn ? "You're checked in ✓" : "Check in to confirm your slot"}</div>
                <div className="s">Check-in closes 30 min before start. No-shows are auto-replaced by waitlist.</div>
                <button className={`btn ${checkedIn ? "btn-ghost" : "btn-win"}`} style={{ width: "100%" }} onClick={() => setCheckedIn(!checkedIn)}>
                  {checkedIn ? "Cancel Check-In" : "Check In Now"}
                </button>
              </div>

              <div className="rules-block">
                <b style={{ color: "var(--text)" }}>Format</b><br />
                32-player single elimination bracket, best-of-1 until the final (best-of-3). Results verified through Playground's standard match evidence flow.<br /><br />
                <b style={{ color: "var(--text)" }}>Disputes</b><br />
                Organizer can override a result directly during the tournament to keep the bracket moving — standard 24h dispute rules don't apply mid-event.
              </div>
            </>
          )}

          {detailTab === "Bracket" && (
            <div style={{ padding: "18px 20px", color: "var(--text-dim)", fontSize: "12px" }}>
              Open the Bracket screen below to view the full live bracket.
            </div>
          )}

          {detailTab === "Participants" && (
            <div style={{ padding: "18px 20px", color: "var(--text-dim)", fontSize: "12px" }}>
              27 checked in · 5 pending.
            </div>
          )}
        </Screen>

        <Screen label="Bracket" caption={"04 — Bracket View\nLive single-elimination bracket, horizontally scrollable"}>
          <div className="topbar">
            <button className="icon-btn">←</button>
            <div className="tb-title">UNILAG Weekend Cup</div>
            <button className="icon-btn">⋯</button>
          </div>

          <div className="tab-row">
            <button className="tab-item">Overview</button>
            <button className="tab-item active">Bracket</button>
            <button className="tab-item">Participants</button>
          </div>

          <div className="bracket-scroll">
            <div className="bracket">
              <div className="round-col">
                <div className="round-label">ROUND OF 8</div>
                <div className="match-box"><div className="mb-row win">Tunde_K <span>3</span></div><div className="mb-row lose">Blaze_9 <span>1</span></div></div>
                <div className="match-box"><div className="mb-row lose">Fola_S <span>0</span></div><div className="mb-row win">You <span>2</span></div></div>
                <div className="match-box"><div className="mb-row win">Zaki_P <span>3</span></div><div className="mb-row lose">Chi_W <span>2</span></div></div>
                <div className="match-box"><div className="mb-row lose">Amaka_R <span>1</span></div><div className="mb-row win">Naija_K <span>3</span></div></div>
              </div>
              <div className="round-col r2">
                <div className="round-label">SEMIFINAL</div>
                <div className="match-box"><div className="mb-row win">Tunde_K <span>2</span></div><div className="mb-row lose">You <span>0</span></div></div>
                <div className="match-box" style={{ opacity: .55 }}><div className="mb-row">Zaki_P <span>—</span></div><div className="mb-row">Naija_K <span>—</span></div></div>
              </div>
              <div className="round-col r3">
                <div className="round-label">FINAL</div>
                <div className="champ-box"><div className="cr">🏆</div><div className="cn">Winner TBD</div></div>
              </div>
            </div>
          </div>
          <div style={{ textAlign: "center", fontSize: "10.5px", color: "var(--text-faint)", fontFamily: "var(--font-mono)", paddingBottom: "16px" }}>
            Scroll to see all rounds →
          </div>
        </Screen>

        <Screen label="Organizer Tools" caption={"05 — Organizer Tools\nParticipant check-in status + fast-track dispute override"}>
          <div className="topbar">
            <button className="icon-btn">←</button>
            <div className="tb-title">Manage Tournament</div>
            <button className="icon-btn">⚙</button>
          </div>

          <div className="admin-strip">
            {["Participants", "Bracket Control", "Disputes (1)"].map((tab) => (
              <button key={tab} className={`admin-tab ${adminTab === tab ? "active" : ""}`} onClick={() => setAdminTab(tab)}>{tab}</button>
            ))}
          </div>

          {adminTab === "Participants" ? (
            <>
              <div className="section-title" style={{ padding: "4px 20px 10px", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "13px", color: "var(--text-dim)" }}>
                27 CHECKED IN · 5 PENDING
              </div>

              <div className="part-row">
                <div className="participant-avatar">TK</div>
                <div style={{ flex: 1 }}><div className="part-name">Tunde_K</div><div className="part-meta">Checked in · Seed #3</div></div>
                <span className="pill" style={{ background: "var(--win-soft)", color: "var(--win)" }}>Ready</span>
              </div>

              <div className="part-row">
                <div className="participant-avatar">FS</div>
                <div style={{ flex: 1 }}><div className="part-name">Fola_Speed</div><div className="part-meta">Not checked in · Seed #14</div></div>
                <button className="btn btn-ghost btn-sm">Remind</button>
              </div>

              <div className="part-row flag-row">
                <div className="participant-avatar">AR</div>
                <div style={{ flex: 1 }}><div className="part-name">Amaka_R</div><div className="part-meta" style={{ color: "#FF9AA3" }}>Disputed result vs Naija_K</div></div>
                <button className="btn btn-sm" style={{ background: "var(--loss)", color: "#fff" }}>Review</button>
              </div>

              <div className="part-row">
                <div className="participant-avatar">JB</div>
                <div style={{ flex: 1 }}><div className="part-name">JideBaller</div><div className="part-meta">Checked in · Seed #8</div></div>
                <span className="pill" style={{ background: "var(--win-soft)", color: "var(--win)" }}>Ready</span>
              </div>
            </>
          ) : adminTab === "Bracket Control" ? (
            <div style={{ padding: "18px 20px", color: "var(--text-dim)", fontSize: "12px", lineHeight: 1.6 }}>
              Bracket control tools manage round progression and result overrides.
            </div>
          ) : (
            <div style={{ padding: "18px 20px", color: "var(--text-dim)", fontSize: "12px", lineHeight: 1.6 }}>
              1 disputed result requires organizer review.
            </div>
          )}

          <div style={{ margin: "18px 20px 0", padding: "13px", background: "var(--surface-2)", borderRadius: "13px", fontSize: "11px", color: "var(--text-dim)", lineHeight: 1.5 }}>
            ⚡ As organizer, you can override a disputed result directly to keep the bracket moving — this bypasses the standard 24h community dispute flow.
          </div>
          <div style={{ height: "20px" }} />
        </Screen>

      </div>
    </>
  );
}
