import React, { type ReactNode } from 'react';

export type PhoneFrameProps = {
  label: string;
  caption: string;
  children: ReactNode;
};

export function PhoneFrame({ label, caption, children }: PhoneFrameProps): JSX.Element {
  return (
    <div className="playground-onboarding-shell">
      <div className="col">
        <div className="phone">
          <div className="notch" />
          <div className="statusbar">
            <span>9:41</span>
            <span>●●●●  📶  🔋</span>
          </div>
          <div className="screen-label">{label}</div>
          <div className="content">{children}</div>
        </div>
        <div className="caption">{caption}</div>
      </div>
    </div>
  );
}

export function ProgressDots({ active }: { active: number }): JSX.Element {
  return (
    <div className="progress">
      <div className={`dot ${active >= 1 ? 'on' : ''}`} />
      <div className={`dot ${active >= 2 ? 'on' : ''}`} />
      <div className={`dot ${active >= 3 ? 'on' : ''}`} />
    </div>
  );
}
