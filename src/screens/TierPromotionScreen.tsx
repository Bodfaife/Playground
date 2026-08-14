import React, { useState } from "react";

export default function TierPromotionScreen(): JSX.Element {
  const [lastAction, setLastAction] = useState("");

  return (
    <main className="tier-promotion-screen">
      <header className="tier-topbar">
        <div className="topbar-spacer" />
        <div className="topbar-spacer" />

        <button
          className="icon-button"
          aria-label="Close"
          onClick={() => setLastAction("Close")}
        >
          ✕
        </button>
      </header>

      <section className="promotion-content">
        <div className="promotion-glow">
          <div className="rank-ring">
            <svg width="112" height="112" viewBox="0 0 112 112" aria-hidden="true">
              <circle
                cx="56"
                cy="56"
                r="48"
                stroke="#222736"
                strokeWidth="5"
                fill="none"
              />
              <circle
                cx="56"
                cy="56"
                r="48"
                stroke="#A78BFA"
                strokeWidth="5"
                fill="none"
                strokeDasharray="302"
                strokeDashoffset="30"
                strokeLinecap="round"
              />
            </svg>

            <div className="rank-avatar">YU</div>
          </div>
        </div>

        <div className="promotion-eyebrow">
          RANK UP · EA SPORTS FC 26
        </div>

        <h1>Platinum → Diamond</h1>

        <p className="promotion-subtitle">
          You've cracked the top 3% of EA FC 26 players. 7-match win streak
          got you here.
        </p>

        <div className="promotion-stats">
          <div className="promotion-stat">
            <strong>#842</strong>
            <span>New rank</span>
          </div>

          <div className="promotion-stat">
            <strong className="positive">+164</strong>
            <span>Season points</span>
          </div>

          <div className="promotion-stat">
            <strong>7</strong>
            <span>Win streak</span>
          </div>
        </div>

        <div className="promotion-actions">
          <button
            className="primary-button"
            onClick={() => setLastAction("Share Achievement")}
          >
            Share Achievement
          </button>

          <button
            className="secondary-button"
            onClick={() => setLastAction("Continue")}
          >
            Continue
          </button>
        </div>

        {lastAction && (
          <div className="action-feedback" role="status">
            {lastAction}
          </div>
        )}
      </section>
    </main>
  );
}

export const tierPromotionStyles = `
.tier-promotion-screen {
  min-height: 100dvh;
  background: #0B0D12;
  color: #EDEFF5;
  font-family: Inter, system-ui, sans-serif;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.tier-topbar {
  height: 58px;
  flex: 0 0 58px;
  padding: 10px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.topbar-spacer,
.icon-button {
  width: 38px;
  height: 38px;
}

.icon-button {
  border: 1px solid #262B39;
  border-radius: 12px;
  background: #191D28;
  color: #8B92A7;
  font-size: 16px;
  cursor: pointer;
}

.promotion-content {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px 30px 32px;
  text-align: center;
  overflow-y: auto;
}

.promotion-glow {
  width: 150px;
  height: 150px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
  border-radius: 50%;
  background: radial-gradient(circle, #A78BFA33, transparent 68%);
}

.rank-ring {
  position: relative;
  width: 112px;
  height: 112px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.rank-ring svg {
  transform: rotate(-90deg);
}

.rank-avatar {
  position: absolute;
  width: 92px;
  height: 92px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #222736;
  color: #EDEFF5;
  font-size: 30px;
  font-weight: 800;
  letter-spacing: -.03em;
}

.promotion-eyebrow {
  margin-top: 18px;
  color: #A78BFA;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .08em;
}

.promotion-content h1 {
  margin: 8px 0 0;
  font-size: 26px;
  line-height: 1.15;
  letter-spacing: -.03em;
}

.promotion-subtitle {
  max-width: 270px;
  margin: 10px 0 0;
  color: #8B92A7;
  font-size: 13px;
  line-height: 1.55;
}

.promotion-stats {
  width: 100%;
  display: flex;
  gap: 10px;
  margin: 26px 0 8px;
}

.promotion-stat {
  flex: 1;
  padding: 12px 8px;
  border: 1px solid #262B39;
  border-radius: 14px;
  background: #12151D;
}

.promotion-stat strong {
  display: block;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 16px;
  font-weight: 800;
}

.promotion-stat strong.positive {
  color: #00D9A3;
}

.promotion-stat span {
  display: block;
  margin-top: 3px;
  color: #8B92A7;
  font-size: 9.5px;
}

.promotion-actions {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 9px;
  margin-top: 20px;
}

.primary-button,
.secondary-button {
  width: 100%;
  min-height: 48px;
  border-radius: 14px;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
}

.primary-button {
  border: 0;
  background: #6C5CE7;
  color: #fff;
}

.secondary-button {
  border: 1px solid #262B39;
  background: #191D28;
  color: #EDEFF5;
}

.action-feedback {
  margin-top: 10px;
  color: #8B92A7;
  font-size: 10px;
}

@media (min-width: 700px) {
  .tier-promotion-screen {
    max-width: 520px;
    min-height: 844px;
    margin: 0 auto;
    border-left: 1px solid #262B39;
    border-right: 1px solid #262B39;
  }
}
`;
