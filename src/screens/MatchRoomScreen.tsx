import React from 'react';
import { PrototypePhoneShell } from './PrototypePhoneShell';

export function MatchRoomScreen(): JSX.Element {
  return (
    <PrototypePhoneShell title="Match Room" caption={"04 — Match Room\nLobby code + result submission"} activeTab="home">
      <div className="topbar">
        <div className="icon-btn">←</div>
        <div style={{ textAlign: 'center' }}><div style={{ fontWeight: '700', fontSize: '13.5px' }}>vs Tunde_K</div><div style={{ fontSize: '10.5px', color: 'var(--text-dim)' }}>EA FC 26 · Ranked</div></div>
        <div className="icon-btn">⋯</div>
      </div>
      <div style={{ margin: '6px 20px 16px', padding: '14px', background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: '16px', textAlign: 'center' }}>
        <div style={{ fontSize: '11px', color: 'var(--text-dim)', fontWeight: '700', letterSpacing: '.04em' }}>LOBBY CODE</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '24px', fontWeight: '700', letterSpacing: '.1em', marginTop: '4px' }}>7X29-QL</div>
        <div style={{ fontSize: '10.5px', color: 'var(--text-faint)', marginTop: '4px' }}>Shared automatically when both players accepted</div>
      </div>
      <div style={{ margin: '0 20px 10px', padding: '10px 12px', background: 'var(--surface-2)', borderRadius: '12px', fontSize: '11.5px', color: 'var(--text-dim)', textAlign: 'center' }}>📸 Reminder: capture a screenshot of the final score before you leave the match</div>
      <div style={{ margin: '16px 20px 8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
        <div style={{ flex: '1', height: '1px', background: 'var(--line)' }} />
        <div style={{ fontSize: '10.5px', color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>MATCH ENDED · SUBMIT RESULT</div>
        <div style={{ flex: '1', height: '1px', background: 'var(--line)' }} />
      </div>
      <div style={{ margin: '0 20px', padding: '16px', background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: '18px' }}>
        <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-dim)', marginBottom: '10px' }}>FINAL SCORE</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '14px' }}>
          <div style={{ textAlign: 'center' }}><div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>You</div><div style={{ width: '56px', height: '56px', background: 'var(--surface-2)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: '22px', fontWeight: '700', marginTop: '4px' }}>3</div></div>
          <div style={{ fontFamily: 'var(--font-display)', color: 'var(--text-faint)' }}>—</div>
          <div style={{ textAlign: 'center' }}><div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>Tunde_K</div><div style={{ width: '56px', height: '56px', background: 'var(--surface-2)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: '22px', fontWeight: '700', marginTop: '4px' }}>1</div></div>
        </div>
        <div style={{ border: '1.5px dashed var(--line)', borderRadius: '14px', padding: '18px', textAlign: 'center', fontSize: '12px', color: 'var(--text-dim)', marginBottom: '14px' }}>📎 Attach screenshot evidence<br /><span style={{ fontSize: '10.5px', color: 'var(--text-faint)' }}>Required for ranked results</span></div>
        <button type="button" className="btn btn-win" style={{ width: '100%', padding: '13px' }}>Submit Result</button>
      </div>
      <div className="caption" style={{ margin: '14px auto 0', maxWidth: '340px' }}>Once submitted, Tunde_K has 24h to confirm. No response auto-confirms at medium confidence.</div>
    </PrototypePhoneShell>
  );
}
