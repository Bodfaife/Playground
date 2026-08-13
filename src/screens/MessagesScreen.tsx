import React from 'react';
import { PrototypePhoneShell } from './PrototypePhoneShell';

type MessagesScreenProps = {
  onNavigate?: (view: 'home' | 'discover' | 'messages' | 'profile' | 'challengeFlow' | 'communitiesDepth' | 'tournaments' | 'leaderboardProfileDepth' | 'messagingDepth' | 'systemScreens') => void;
};

export function MessagesScreen({ onNavigate }: MessagesScreenProps): JSX.Element {
  return (
    <PrototypePhoneShell title="Messages" caption={"06 — Messages\nDMs and community threads"} activeTab="messages" onTabSelect={(tab) => {
      if (tab !== 'communities' && tab !== 'leaderboard') {
        onNavigate?.(tab);
      }
    }} onCentralAction={() => onNavigate?.('challengeFlow')}>
      <div className="topbar"><div className="brand" style={{ fontSize: '17px' }}>Messages</div><div className="icon-btn">✎</div></div>
      <div className="searchbar">🔍 Search conversations</div>
      <div className="msg-row" style={{ cursor: 'pointer' }} onClick={() => onNavigate?.('messagingDepth')}><div style={{ width: '46px', height: '46px', borderRadius: '13px', background: 'var(--surface-3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontFamily: 'var(--font-display)' }}>TK</div><div style={{ flex: '1' }}><div className="msg-name">Tunde_K</div><div className="msg-prev">Lobby code sent — 7X29-QL 🎮</div></div><div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}><div className="msg-time">2m</div><div className="unread-dot" /></div></div>
      <div className="msg-row"><div style={{ width: '46px', height: '46px', borderRadius: '13px', background: 'var(--surface-3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>🏫</div><div style={{ flex: '1' }}><div className="msg-name">UNILAG Gamers</div><div className="msg-prev">Amaka_R: bracket's up, check it 🏆</div></div><div className="msg-time">14m</div></div>
      <div className="msg-row"><div style={{ width: '46px', height: '46px', borderRadius: '13px', background: 'var(--surface-3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontFamily: 'var(--font-display)' }}>JB</div><div style={{ flex: '1' }}><div className="msg-name">JideBaller</div><div className="msg-prev">gg, that was close 😤</div></div><div className="msg-time">1h</div></div>
      <div className="msg-row"><div style={{ width: '46px', height: '46px', borderRadius: '13px', background: 'var(--surface-3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>👑</div><div style={{ flex: '1' }}><div className="msg-name">Squad: Weekend Grind</div><div className="msg-prev">Fola_Speed: who's on tonight</div></div><div className="msg-time">3h</div></div>
      <div className="msg-row"><div style={{ width: '46px', height: '46px', borderRadius: '13px', background: 'var(--surface-3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontFamily: 'var(--font-display)' }}>NK</div><div style={{ flex: '1' }}><div className="msg-name">Naija_King</div><div className="msg-prev">rematch? I want my points back</div></div><div className="msg-time">1d</div></div>
    </PrototypePhoneShell>
  );
}
