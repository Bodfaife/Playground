import React from 'react';
import { PrototypePhoneShell } from './PrototypePhoneShell';

export function CommunitiesScreen(): JSX.Element {
  return (
    <PrototypePhoneShell title="Communities" caption={"07 — Communities\nExplore groups and communities"} activeTab="communities">
      <div className="topbar"><div className="brand" style={{ fontSize: '17px' }}>Communities</div><div className="icon-btn">＋</div></div>
      <div className="segctl">
        <div className="seg">My Communities</div>
        <div className="seg active">Explore</div>
      </div>
      <div className="comm-card">
        <div className="comm-banner" />
        <div className="comm-avatar">🏫</div>
        <div className="comm-body">
          <div className="comm-name">UNILAG Gamers</div>
          <div className="comm-meta">2,140 members · EA FC 26, CODM · School</div>
          <button type="button" className="btn btn-primary">Join Community</button>
        </div>
      </div>
      <div className="comm-card">
        <div className="comm-banner" style={{ background: 'linear-gradient(135deg,#1c2233,#0e1119)' }} />
        <div className="comm-avatar" style={{ color: 'var(--gold)' }}>👑</div>
        <div className="comm-body">
          <div className="comm-name">Clash Royale Nigeria</div>
          <div className="comm-meta">18,204 members · Clash Royale · Country</div>
          <button type="button" className="btn btn-ghost">Joined ✓</button>
        </div>
      </div>
      <div className="comm-card">
        <div className="comm-banner" style={{ background: 'linear-gradient(135deg,#22203a,#0e1119)' }} />
        <div className="comm-avatar" style={{ color: 'var(--accent)' }}>⚔</div>
        <div className="comm-body">
          <div className="comm-name">PH Weekend Grind</div>
          <div className="comm-meta">312 members · Mixed games · City</div>
          <button type="button" className="btn btn-primary">Join Community</button>
        </div>
      </div>
    </PrototypePhoneShell>
  );
}
