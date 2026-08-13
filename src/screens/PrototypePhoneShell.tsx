import React, { ReactNode } from 'react';
import './PlaygroundPrototypeStyles.css';

export type TabKey = 'home' | 'discover' | 'messages' | 'profile' | 'communities' | 'leaderboard';

export type PrototypePhoneShellProps = {
  title: string;
  caption: string;
  activeTab: TabKey;
  children: ReactNode;
  onTabSelect?: (tab: TabKey) => void;
  onCentralAction?: () => void;
};

export function PrototypePhoneShell({ title, caption, activeTab, children, onTabSelect, onCentralAction }: PrototypePhoneShellProps): JSX.Element {
  return (
    <div className="col">
      <div className="phone">
        <div className="notch" />
        <div className="statusbar">
          <span>9:41</span>
          <span>●●●●  📶  🔋</span>
        </div>
        <div className="screen-label">{title}</div>
        <div className="content">{children}</div>
        <div className="navbar">
          <div className={`navitem ${activeTab === 'home' ? 'active' : ''}`} onClick={() => onTabSelect?.('home')}>
            <span className="ic">🏠</span>Home
          </div>
          <div className={`navitem ${activeTab === 'discover' ? 'active' : ''}`} onClick={() => onTabSelect?.('discover')}>
            <span className="ic">🧭</span>Discover
          </div>
          <div className="fab" onClick={onCentralAction}>⚔</div>
          <div className={`navitem ${activeTab === 'messages' ? 'active' : ''}`} onClick={() => onTabSelect?.('messages')}>
            <span className="ic">💬</span>Messages
          </div>
          <div className={`navitem ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => onTabSelect?.('profile')}>
            <span className="ic">👤</span>Profile
          </div>
        </div>
      </div>
      <div className="caption">{caption}</div>
    </div>
  );
}
