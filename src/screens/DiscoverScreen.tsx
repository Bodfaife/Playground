import React from 'react';
import { PrototypePhoneShell } from './PrototypePhoneShell';

type DiscoverScreenProps = {
  onNavigate?: (view: 'home' | 'discover' | 'messages' | 'profile' | 'challengeFlow' | 'communitiesDepth' | 'tournaments' | 'leaderboardProfileDepth' | 'messagingDepth' | 'systemScreens') => void;
};

export function DiscoverScreen({ onNavigate }: DiscoverScreenProps): JSX.Element {
  return (
    <PrototypePhoneShell title="Discover" caption={"02 — Discover\nPlayers / Communities / Tournaments"} activeTab="discover" onTabSelect={(tab) => {
      if (tab !== 'communities' && tab !== 'leaderboard') {
        onNavigate?.(tab);
      }
    }} onCentralAction={() => onNavigate?.('challengeFlow')}>
      <div className="topbar"><div className="brand" style={{ fontSize: '17px' }}>Discover</div><div className="icon-btn">⚙</div></div>
      <div className="segctl">
        <div className="seg active">Players</div>
        <div className="seg">Communities</div>
        <div className="seg">Tournaments</div>
      </div>
      <div className="searchbar">🔍 Search by game, name, or region</div>
      <div className="section-title" style={{ paddingTop: '0' }}>Suggested for you</div>
      <div className="prow">
        <div className="ring" style={{ width: '44px', height: '44px' }}>
          <svg width="44" height="44"><circle cx="22" cy="22" r="18" stroke="#222736" strokeWidth="3" fill="none" /><circle cx="22" cy="22" r="18" stroke="var(--silver)" strokeWidth="3" fill="none" strokeDasharray="113" strokeDashoffset="60" strokeLinecap="round" /></svg>
          <div className="initials" style={{ width: '34px', height: '34px', fontSize: '12px' }}>JB</div>
        </div>
        <div style={{ flex: '1' }}><div className="pn">JideBaller</div><div className="pm">Silver · CODM · Lagos, NG</div></div>
        <button type="button" className="btn btn-ghost" onClick={() => onNavigate?.('communitiesDepth')}>Add</button>
      </div>
      <div className="prow">
        <div className="ring" style={{ width: '44px', height: '44px' }}>
          <svg width="44" height="44"><circle cx="22" cy="22" r="18" stroke="#222736" strokeWidth="3" fill="none" /><circle cx="22" cy="22" r="18" stroke="var(--diamond)" strokeWidth="3" fill="none" strokeDasharray="113" strokeDashoffset="15" strokeLinecap="round" /></svg>
          <div className="initials" style={{ width: '34px', height: '34px', fontSize: '12px' }}>NK</div>
        </div>
        <div style={{ flex: '1' }}><div className="pn">Naija_King</div><div className="pm">Diamond · EA FC 26 · Abuja, NG</div></div>
        <button type="button" className="btn btn-ghost" onClick={() => onNavigate?.('communitiesDepth')}>Add</button>
      </div>
      <div className="prow">
        <div className="ring" style={{ width: '44px', height: '44px' }}>
          <svg width="44" height="44"><circle cx="22" cy="22" r="18" stroke="#222736" strokeWidth="3" fill="none" /><circle cx="22" cy="22" r="18" stroke="var(--bronze)" strokeWidth="3" fill="none" strokeDasharray="113" strokeDashoffset="88" strokeLinecap="round" /></svg>
          <div className="initials" style={{ width: '34px', height: '34px', fontSize: '12px' }}>FS</div>
        </div>
        <div style={{ flex: '1' }}><div className="pn">Fola_Speed</div><div className="pm">Bronze · Clash Royale · Ibadan, NG</div></div>
        <button type="button" className="btn btn-ghost" onClick={() => onNavigate?.('communitiesDepth')}>Add</button>
      </div>
      <div className="section-title">Looking for group right now</div>
      <div className="prow">
        <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'var(--surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>🎮</div>
        <div style={{ flex: '1' }}><div className="pn">CODM · Ranked squad, 2 slots</div><div className="pm">Posted 12 min ago · Any rank</div></div>
        <button type="button" className="btn btn-ghost" style={{ fontSize: '11px', padding: '7px 10px' }} onClick={() => onNavigate?.('communitiesDepth')}>Join</button>
      </div>
      <div className="prow">
        <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'var(--surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>🎮</div>
        <div style={{ flex: '1' }}><div className="pn">DLS · Friendly, no stakes</div><div className="pm">Posted 40 min ago · Casual</div></div>
        <button type="button" className="btn btn-ghost" style={{ fontSize: '11px', padding: '7px 10px' }} onClick={() => onNavigate?.('communitiesDepth')}>Join</button>
      </div>
    </PrototypePhoneShell>
  );
}
