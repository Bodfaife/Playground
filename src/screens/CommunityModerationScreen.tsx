import React, { useState } from "react";

type Member = {
  id: number;
  initials: string;
  name: string;
  joined: string;
  role?: "MODERATOR";
};

type Report = {
  id: number;
  title: string;
  meta: string;
};

const initialMembers: Member[] = [
  { id: 1, initials: "AR", name: "Amaka_R", joined: "Joined 8 months ago", role: "MODERATOR" },
  { id: 2, initials: "TK", name: "Tunde_K", joined: "Joined 5 months ago" },
];

const initialReports: Report[] = [
  { id: 1, title: "Reported post", meta: "Flagged: spam · by 3 members" },
  { id: 2, title: "Reported user", meta: "Flagged: harassment" },
];

export default function CommunityModerationScreen(): JSX.Element {
  const [activeTab, setActiveTab] = useState("Members");
  const [members, setMembers] = useState(initialMembers);
  const [reports, setReports] = useState(initialReports);

  const makeModerator = (id: number) => {
    setMembers((current) =>
      current.map((member) =>
        member.id === id ? { ...member, role: "MODERATOR" } : member
      )
    );
  };

  const reviewReport = (id: number) => {
    setReports((current) => current.filter((report) => report.id !== id));
  };

  return (
    <main className="community-moderation-screen">
      <header className="moderation-topbar">
        <button className="icon-button" aria-label="Go back">←</button>
        <h1>Manage Community</h1>
        <button className="icon-button" aria-label="Community settings">⚙</button>
      </header>

      <nav className="moderation-tabs" aria-label="Moderation sections">
        {["Members", "Reports", "Pinned Posts", "Roles"].map((tab) => (
          <button
            key={tab}
            className={`moderation-tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
            {tab === "Reports" && reports.length > 0 && (
              <span className="report-count">{reports.length}</span>
            )}
          </button>
        ))}
      </nav>

      {activeTab === "Members" && (
        <section className="moderation-content">
          <div className="section-count">2,140 MEMBERS</div>

          {members.map((member) => (
            <article className="member-row" key={member.id}>
              <div className="member-avatar">{member.initials}</div>
              <div className="member-info">
                <strong>{member.name}</strong>
                <span>{member.joined}</span>
              </div>

              {member.role ? (
                <span className="role-pill">{member.role}</span>
              ) : (
                <button className="make-mod-button" onClick={() => makeModerator(member.id)}>
                  Make Mod
                </button>
              )}
            </article>
          ))}

          <div className="pending-heading">⚠ PENDING REPORTS</div>

          {reports.map((report) => (
            <article className="report-row" key={report.id}>
              <div className="report-avatar">??</div>
              <div className="member-info">
                <strong>{report.title}</strong>
                <span>{report.meta}</span>
              </div>
              <button className="review-button" onClick={() => reviewReport(report.id)}>
                Review
              </button>
            </article>
          ))}

          <aside className="escalation-note">
            Community mods handle in-community reports directly. Cross-community harassment
            or platform-wide disputes escalate to the Playground moderation team.
          </aside>
        </section>
      )}

      {activeTab === "Reports" && (
        <section className="moderation-content">
          <div className="section-count">{reports.length} PENDING REPORTS</div>
          {reports.length === 0 ? (
            <div className="empty-state">No pending reports.</div>
          ) : (
            reports.map((report) => (
              <article className="report-row" key={report.id}>
                <div className="report-avatar">??</div>
                <div className="member-info">
                  <strong>{report.title}</strong>
                  <span>{report.meta}</span>
                </div>
                <button className="review-button" onClick={() => reviewReport(report.id)}>
                  Review
                </button>
              </article>
            ))
          )}
        </section>
      )}

      {activeTab === "Pinned Posts" && (
        <section className="moderation-content">
          <div className="section-count">PINNED POSTS</div>
          <article className="pinned-preview">
            <span>📌</span>
            <div>
              <strong>Weekend Cup check-in opens Friday 6pm.</strong>
              <p>Bracket goes live Saturday 12pm sharp.</p>
            </div>
          </article>
          <button className="secondary-action">Manage pinned posts</button>
        </section>
      )}

      {activeTab === "Roles" && (
        <section className="moderation-content">
          <div className="section-count">COMMUNITY ROLES</div>
          <article className="role-row"><strong>Owner</strong><span>Full community management access</span></article>
          <article className="role-row"><strong>Moderator</strong><span>Members, reports and community moderation</span></article>
          <article className="role-row"><strong>Member</strong><span>Participates in the community</span></article>
        </section>
      )}
    </main>
  );
}

export const communityModerationStyles = `
.community-moderation-screen{min-height:100dvh;background:#0B0D12;color:#EDEFF5;font-family:Inter,system-ui,sans-serif;overflow-y:auto}
.moderation-topbar{position:sticky;top:0;z-index:20;height:58px;padding:10px 18px;display:flex;align-items:center;justify-content:space-between;background:rgba(11,13,18,.95);backdrop-filter:blur(16px);border-bottom:1px solid #262B39}
.moderation-topbar h1{margin:0;font-size:14px;font-weight:700}
.icon-button{width:38px;height:38px;border:1px solid #262B39;border-radius:12px;background:#191D28;color:#EDEFF5;font-size:17px;cursor:pointer}
.moderation-tabs{position:sticky;top:58px;z-index:15;display:flex;gap:8px;padding:10px 18px 12px;background:#0B0D12;border-bottom:1px solid #262B39;overflow-x:auto}
.moderation-tab{flex:0 0 auto;padding:8px 13px;border:1px solid #262B39;border-radius:999px;background:#191D28;color:#8B92A7;font-size:11px;font-weight:800;cursor:pointer}
.moderation-tab.active{border-color:#EDEFF5;background:#EDEFF5;color:#0B0D12}
.report-count{display:inline-grid;place-items:center;min-width:17px;height:17px;margin-left:5px;padding:0 4px;border-radius:999px;background:#FF4757;color:#fff;font-size:9px}
.moderation-content{padding:4px 18px 30px}
.section-count{padding:2px 0 9px;color:#8B92A7;font-size:11px;font-weight:800}
.member-row,.report-row{display:flex;align-items:center;gap:11px;min-height:58px;margin-bottom:8px;padding:10px 13px;border:1px solid #262B39;border-radius:13px;background:#12151D}
.member-avatar,.report-avatar{width:36px;height:36px;flex:0 0 36px;display:grid;place-items:center;border-radius:50%;background:#222736;color:#EDEFF5;font-size:11px;font-weight:800}
.member-info{min-width:0;flex:1;display:flex;flex-direction:column;gap:2px}
.member-info strong{font-size:12.5px}
.member-info span{color:#8B92A7;font-size:10px}
.role-pill{flex:0 0 auto;padding:4px 8px;border-radius:999px;background:#6C5CE733;color:#6C5CE7;font-size:9px;font-weight:800}
.make-mod-button,.review-button,.secondary-action{flex:0 0 auto;padding:8px 11px;border:1px solid #262B39;border-radius:10px;background:#191D28;color:#EDEFF5;font-size:10.5px;font-weight:800;cursor:pointer}
.pending-heading{margin:17px 0 8px;color:#FF4757;font-size:11px;font-weight:800}
.report-row{border-color:#FF475744;background:#FF475722}
.report-row .member-info span{color:#FF9AA3}
.review-button{border:0;background:#FF4757;color:#fff}
.escalation-note{margin-top:16px;padding:13px;border-radius:13px;background:#191D28;color:#8B92A7;font-size:11px;line-height:1.5}
.pinned-preview,.role-row{margin-bottom:10px;padding:14px;border:1px solid #262B39;border-radius:13px;background:#12151D}
.pinned-preview{display:flex;gap:11px}
.pinned-preview strong,.role-row strong{font-size:12.5px}
.pinned-preview p,.role-row span{margin:4px 0 0;color:#8B92A7;font-size:10.5px;line-height:1.45}
.secondary-action{width:100%;margin-top:4px;padding:12px}
.empty-state{padding:36px 10px;text-align:center;color:#565D72;font-size:12px}
@media (min-width:700px){.community-moderation-screen{max-width:520px;margin:0 auto;border-left:1px solid #262B39;border-right:1px solid #262B39}}
`;

