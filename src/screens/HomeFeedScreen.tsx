import React, { useState } from 'react';
import { PrototypePhoneShell } from './PrototypePhoneShell';

export type HomeFeedScreenProps = {
  onNavigate?: (view: 'home' | 'discover' | 'messages' | 'profile' | 'challengeFlow' | 'communitiesDepth' | 'tournaments' | 'leaderboardProfileDepth' | 'messagingDepth' | 'systemScreens') => void;
  onCentralAction?: () => void;
};

export function HomeFeedScreen({ onNavigate, onCentralAction }: HomeFeedScreenProps): JSX.Element {
  const [challengeOpen, setChallengeOpen] = useState(false);

  const handleChallenge = () => {
    if (onCentralAction) {
      onCentralAction();
    } else {
      setChallengeOpen(true);
    }
  };

  return (
    <PrototypePhoneShell title="Home" caption={"01 — Home Feed\n+ Challenge modal"} activeTab="home" onTabSelect={(tab) => {
      if (tab !== 'communities' && tab !== 'leaderboard') {
        onNavigate?.(tab);
      }
    }} onCentralAction={handleChallenge}>
      <div className="topbar">
        <div className="brand">Play<span className="dot">•</span>ground</div>
        <div className="icon-btn">🔔</div>
      </div>
      <div className="stat-strip">
        <div className="stat-chip"><div className="n" style={{ color: 'var(--win)' }}>7</div><div className="l">Win streak</div></div>
        <div className="stat-chip"><div className="n">#842</div><div className="l">FC 26 rank</div></div>
        <div className="stat-chip"><div className="n">3</div><div className="l">Pending</div></div>
      </div>
      <div className="section-title">Looking for a match <span className="link" onClick={() => onNavigate?.('communitiesDepth')}>See all</span></div>
      <div className="lfg-scroll">
        <div className="lfg-card"><div className="g">CLASH ROYALE</div><div className="t">2v2 tonight, 8pm WAT</div><div className="pill" style={{ background: 'var(--surface-3)', color: 'var(--text-dim)' }}>Gold+</div></div>
        <div className="lfg-card"><div className="g">CODM</div><div className="t">Need a 4th for ranked</div><div className="pill" style={{ background: 'var(--surface-3)', color: 'var(--text-dim)' }}>Any rank</div></div>
        <div className="lfg-card"><div className="g">EA FC 26</div><div className="t">1v1s, best of 3</div><div className="pill" style={{ background: 'var(--surface-3)', color: 'var(--text-dim)' }}>Diamond</div></div>
      </div>
      <div className="section-title" style={{ marginTop: '6px' }}>Feed</div>
      <div className="post">
        <div className="post-head">
          <div className="ring" style={{ width: '38px', height: '38px' }}>
            <svg width="38" height="38"><circle cx="19" cy="19" r="16" stroke="#222736" strokeWidth="3" fill="none" /><circle cx="19" cy="19" r="16" stroke="var(--gold)" strokeWidth="3" fill="none" strokeDasharray="100" strokeDashoffset="30" strokeLinecap="round" /></svg>
            <div className="initials" style={{ width: '30px', height: '30px', fontSize: '11px' }}>TK</div>
          </div>
          <div className="post-meta"><div className="name">Tunde_K</div><div className="sub">Gold · EA FC 26 · 2h ago</div></div>
        </div>
        <div className="post-body">6-game win streak on FC 26 🔥 who's brave enough to end it? Challenge me.</div>
        <div className="post-media">📹 Match clip · 0:24</div>
        <div className="post-actions"><span>♥ 34</span><span>💬 8</span><button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigate?.('challengeFlow')} style={{ padding: '6px 10px', minWidth: 'auto' }}>⚔ Challenge</button></div>
      </div>
      <div className="post">
        <div className="post-head">
          <div className="ring" style={{ width: '38px', height: '38px' }}>
            <svg width="38" height="38"><circle cx="19" cy="19" r="16" stroke="#222736" strokeWidth="3" fill="none" /><circle cx="19" cy="19" r="16" stroke="var(--plat)" strokeWidth="3" fill="none" strokeDasharray="100" strokeDashoffset="55" strokeLinecap="round" /></svg>
            <div className="initials" style={{ width: '30px', height: '30px', fontSize: '11px' }}>AR</div>
          </div>
          <div className="post-meta"><div className="name">Amaka_R</div><div className="sub">Platinum · Clash Royale · 5h ago</div></div>
        </div>
        <div className="post-body">Running a mini bracket for the UNILAG community this weekend. 16 slots, first come first served 🏆</div>
        <div className="post-actions"><span>♥ 61</span><span>💬 19</span><span>📋 View bracket</span></div>
      </div>
      <div className={`modal-layer ${challengeOpen ? 'show' : ''}`}>
        <div className="modal-scrim" onClick={() => setChallengeOpen(false)} />
        <div className="sheet">
          <div className="sheet-handle" />
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
            <div className="ring" style={{ width: '46px', height: '46px' }}>
              <svg width="46" height="46"><circle cx="23" cy="23" r="19" stroke="#222736" strokeWidth="3.5" fill="none" /><circle cx="23" cy="23" r="19" stroke="var(--gold)" strokeWidth="3.5" fill="none" strokeDasharray="120" strokeDashoffset="35" strokeLinecap="round" /></svg>
              <div className="initials" style={{ width: '36px', height: '36px', fontSize: '13px' }}>TK</div>
            </div>
            <div>
              <div className="sheet-title">Challenge Tunde_K</div>
              <div className="sheet-sub">Gold tier · Trust 88</div>
            </div>
          </div>
          <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-dim)', marginBottom: '8px' }}>SHARED GAMES</div>
          <div className="game-pick sel"><span style={{ fontSize: '20px' }}>⚽</span><div><div style={{ fontWeight: '700', fontSize: '13px' }}>EA Sports FC 26</div><div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>You: Gold · Them: Gold</div></div></div>
          <div className="game-pick"><span style={{ fontSize: '20px' }}>👑</span><div><div style={{ fontWeight: '700', fontSize: '13px' }}>Clash Royale</div><div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>You: Silver · Them: Platinum</div></div></div>
          <div className="h2h"><div className="side"><div className="num" style={{ color: 'var(--win)' }}>4</div><div className="lab">YOUR WINS</div></div><div className="vs">VS</div><div className="side"><div className="num" style={{ color: 'var(--loss)' }}>3</div><div className="lab">THEIR WINS</div></div></div>
          <button type="button" className="btn btn-primary" style={{ width: '100%', padding: '14px' }} onClick={() => setChallengeOpen(false)}>Send Challenge — EA FC 26</button>
        </div>
      </div>
      <div className="toast show" style={{ display: challengeOpen ? 'none' : 'flex' }}>⚔ Challenge ready to send</div>
      <div className="fab" onClick={() => setChallengeOpen(true)} style={{ position: 'absolute', right: '20px', bottom: '95px' }}>⚔</div>
    </PrototypePhoneShell>
  );
}
