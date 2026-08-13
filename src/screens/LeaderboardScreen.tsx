import React from 'react';
import { PrototypePhoneShell } from './PrototypePhoneShell';

export function LeaderboardScreen(): JSX.Element {
  return (
    <PrototypePhoneShell title="Leaderboard" caption={"05 — Leaderboard\nPercentile tiers and Elo deltas"} activeTab="home">
      <div className="lb-header">
        <div className="lb-title">Leaderboard</div>
        <div className="lb-sub">EA Sports FC 26 · Nigeria</div>
      </div>
      <div className="lb-tabs">
        <div className="lb-tab active">Global</div>
        <div className="lb-tab">Per-Game</div>
        <div className="lb-tab">Friends</div>
        <div className="lb-tab">Country</div>
      </div>
      <div className="lb-row"><div className="lb-rank">1</div><div style={{ width: '34px', height: '34px', borderRadius: '10px', background: 'var(--surface-3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>👑</div><div><div className="lb-name">Naija_King</div><div className="lb-country">🇳🇬 Abuja · Legend</div></div><div className="lb-pts">2,940<div className="lb-delta" style={{ color: 'var(--win)' }}>▲ 24</div></div></div>
      <div className="lb-row"><div className="lb-rank">2</div><div style={{ width: '34px', height: '34px', borderRadius: '10px', background: 'var(--surface-3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>🎮</div><div><div className="lb-name">Zaki_Plays</div><div className="lb-country">🇳🇬 Kano · Diamond</div></div><div className="lb-pts">2,811<div className="lb-delta" style={{ color: 'var(--win)' }}>▲ 6</div></div></div>
      <div className="lb-row"><div className="lb-rank">3</div><div style={{ width: '34px', height: '34px', borderRadius: '10px', background: 'var(--surface-3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>⚡</div><div><div className="lb-name">Chi_Wave</div><div className="lb-country">🇳🇬 Enugu · Diamond</div></div><div className="lb-pts">2,790<div className="lb-delta" style={{ color: 'var(--loss)' }}>▼ 11</div></div></div>
      <div className="lb-row me"><div className="lb-rank" style={{ color: 'var(--text)' }}>842</div><div className="ring" style={{ width: '34px', height: '34px' }}><svg width="34" height="34"><circle cx="17" cy="17" r="14" stroke="#222736" strokeWidth="2.5" fill="none" /><circle cx="17" cy="17" r="14" stroke="var(--diamond)" strokeWidth="2.5" fill="none" strokeDasharray="88" strokeDashoffset="20" strokeLinecap="round" /></svg><div className="initials" style={{ width: '26px', height: '26px', fontSize: '9px' }}>YU</div></div><div><div className="lb-name">You_Underscore</div><div className="lb-country">🇳🇬 Port Harcourt · Diamond</div></div><div className="lb-pts">1,204<div className="lb-delta" style={{ color: 'var(--win)' }}>▲ 18</div></div></div>
      <div className="lb-row"><div className="lb-rank">843</div><div style={{ width: '34px', height: '34px', borderRadius: '10px', background: 'var(--surface-3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>🛡</div><div><div className="lb-name">Blaze_9</div><div className="lb-country">🇳🇬 Ibadan · Diamond</div></div><div className="lb-pts">1,199<div className="lb-delta" style={{ color: 'var(--text-faint)' }}>— 0</div></div></div>
      <div className="lb-row"><div className="lb-rank">844</div><div style={{ width: '34px', height: '34px', borderRadius: '10px', background: 'var(--surface-3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>🎯</div><div><div className="lb-name">Precision_O</div><div className="lb-country">🇳🇬 Lagos · Diamond</div></div><div className="lb-pts">1,190<div className="lb-delta" style={{ color: 'var(--loss)' }}>▼ 4</div></div></div>
    </PrototypePhoneShell>
  );
}
