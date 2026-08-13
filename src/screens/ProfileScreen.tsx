import React from 'react';
import { PrototypePhoneShell } from './PrototypePhoneShell';

type ProfileScreenProps = {
  onNavigate?: (view: 'home' | 'discover' | 'messages' | 'profile' | 'challengeFlow' | 'communitiesDepth' | 'tournaments' | 'leaderboardProfileDepth' | 'messagingDepth' | 'systemScreens') => void;
};

export function ProfileScreen({ onNavigate }: ProfileScreenProps): JSX.Element {
  return (
    <PrototypePhoneShell title="Profile" caption={"03 — Profile\nRank ring + Trust Score"} activeTab="profile" onTabSelect={(tab) => {
      if (tab !== 'communities' && tab !== 'leaderboard') {
        onNavigate?.(tab);
      }
    }} onCentralAction={() => onNavigate?.('challengeFlow')}>
      <div className="topbar"><div /> <div className="icon-btn">⚙</div></div>
      <div className="profile-hero">
        <div className="ring" style={{ width: '88px', height: '88px', margin: '0 auto' }}>
          <svg width="88" height="88"><circle cx="44" cy="44" r="38" stroke="#222736" strokeWidth="4" fill="none" /><circle cx="44" cy="44" r="38" stroke="var(--diamond)" strokeWidth="4" fill="none" strokeDasharray="238" strokeDashoffset="55" strokeLinecap="round" /></svg>
          <div className="initials" style={{ width: '72px', height: '72px', fontSize: '24px' }}>YU</div>
        </div>
        <div className="profile-name">You_Underscore</div>
        <div className="profile-handle">@you_ug · 🇳🇬 Port Harcourt</div>
        <div style={{ marginTop: '10px' }}><span className="tier-badge" style={{ background: '#a78bfa22', color: 'var(--diamond)' }}>💎 Diamond · Top 3%</span></div>
        <div className="profile-bio">Right-back irl, striker in FC 26. Down for ranked 1v1s any time after 6pm.</div>
        <div className="profile-games"><span className="gtag">EA FC 26</span><span className="gtag">Clash Royale</span><span className="gtag">CODM</span></div>
      </div>
      <div className="profile-actions">
        <button type="button" className="btn btn-primary" style={{ flex: '1' }}>Edit Profile</button>
        <button type="button" className="btn btn-ghost" style={{ flex: '1' }}>Share</button>
      </div>
      <div className="stat-grid">
        <div className="stat-box"><div className="v">312</div><div className="k">Matches</div></div>
        <div className="stat-box"><div className="v">68%</div><div className="k">Win rate</div></div>
        <div className="stat-box"><div className="v">91</div><div className="k">Trust score</div></div>
      </div>
      <div className="section-title">Recent matches <span className="link" onClick={() => onNavigate?.('leaderboardProfileDepth')}>See all</span></div>
      <div className="hh-row"><div><div style={{ fontSize: '12.5px', fontWeight: '700' }}>vs Tunde_K</div><div style={{ fontSize: '10.5px', color: 'var(--text-dim)' }}>EA FC 26 · High confidence</div></div><div className="pill" style={{ background: '#00d9a322', color: 'var(--win)' }}>WON 3–1</div></div>
      <div className="hh-row"><div><div style={{ fontSize: '12.5px', fontWeight: '700' }}>vs Amaka_R</div><div style={{ fontSize: '10.5px', color: 'var(--text-dim)' }}>Clash Royale · Medium confidence</div></div><div className="pill" style={{ background: '#ff475722', color: 'var(--loss)' }}>LOST 1–2</div></div>
      <div className="hh-row"><div><div style={{ fontSize: '12.5px', fontWeight: '700' }}>vs JideBaller</div><div style={{ fontSize: '10.5px', color: 'var(--text-dim)' }}>CODM · High confidence</div></div><div className="pill" style={{ background: '#00d9a322', color: 'var(--win)' }}>WON 50–38</div></div>
    </PrototypePhoneShell>
  );
}
