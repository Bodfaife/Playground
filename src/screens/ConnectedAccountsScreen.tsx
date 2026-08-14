import React from 'react';

export type ConnectedAccountsScreenProps = {
  linkedAccounts: string[];
  onToggleAccount: (name: string) => void;
  onFinish: () => void;
  onSkip: () => void;
};

type Account = {
  name: string;
  icon: string;
  status: string;
  action: string;
  kind: 'api' | 'manual';
};

const accounts: Account[] = [
  {
    name: 'Clash Royale',
    icon: '👑',
    status: 'Not linked · Official API',
    action: 'Link',
    kind: 'api',
  },
  {
    name: 'Call of Duty Mobile',
    icon: '🎯',
    status: 'No public API · Enter ID manually',
    action: 'Add ID',
    kind: 'manual',
  },
  {
    name: 'EA Sports FC 26',
    icon: '⚽',
    status: 'No public API · Enter ID manually',
    action: 'Add ID',
    kind: 'manual',
  },
];

export function ConnectedAccountsScreen({
  linkedAccounts,
  onToggleAccount,
  onFinish,
  onSkip,
}: ConnectedAccountsScreenProps): JSX.Element {
  return (
    <main className="connected-accounts-screen">
      <style>{`
        .connected-accounts-screen {
          --bg: #07110d;
          --surface: #0d1814;
          --surface-2: #111e18;
          --text: #f4f8f5;
          --muted: #9baaa1;
          --faint: #6f7d75;
          --accent: #10b981;
          --accent-dark: #059669;
          --gold: #ffc53d;
          --border: rgba(255,255,255,.11);

          min-height: 100dvh;
          width: 100%;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          background:
            radial-gradient(
              circle at 50% 0%,
              rgba(16,185,129,.08),
              transparent 40%
            ),
            var(--bg);
          color: var(--text);
          overflow-y: auto;
        }

        .connected-accounts-shell {
          width: 100%;
          max-width: 520px;
          min-height: 100dvh;
          margin: 0 auto;
          padding: 28px 24px 24px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
        }

        .accounts-progress {
          display: flex;
          gap: 6px;
          margin: 4px 0 30px;
        }

        .accounts-progress-dot {
          height: 4px;
          flex: 1;
          max-width: 90px;
          border-radius: 99px;
          background: rgba(255,255,255,.10);
        }

        .accounts-progress-dot.active {
          background: var(--accent);
        }

        .accounts-heading {
          margin-bottom: 22px;
        }

        .accounts-eyebrow {
          margin-bottom: 8px;
          color: var(--accent);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.1px;
        }

        .accounts-title {
          margin: 0;
          font-size: clamp(30px, 7vw, 38px);
          line-height: 1.08;
          letter-spacing: -1.1px;
          font-weight: 800;
        }

        .accounts-subtitle {
          max-width: 400px;
          margin: 12px 0 0;
          color: var(--muted);
          font-size: 14px;
          line-height: 1.55;
        }

        .accounts-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .account-row {
          width: 100%;
          min-height: 68px;
          box-sizing: border-box;
          padding: 12px;
          display: flex;
          align-items: center;
          gap: 12px;
          border: 1px solid var(--border);
          border-radius: 15px;
          background: var(--surface);
        }

        .account-icon {
          width: 42px;
          height: 42px;
          flex: none;
          display: grid;
          place-items: center;
          border-radius: 12px;
          background: rgba(255,255,255,.055);
          font-size: 19px;
        }

        .account-info {
          min-width: 0;
          flex: 1;
        }

        .account-name {
          color: var(--text);
          font-size: 13px;
          font-weight: 750;
        }

        .account-status {
          margin-top: 3px;
          color: var(--muted);
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 10px;
          line-height: 1.35;
        }

        .account-status.api {
          color: var(--gold);
        }

        .account-status.connected {
          color: var(--accent);
        }

        .account-action {
          flex: none;
          min-width: 68px;
          min-height: 36px;
          padding: 0 11px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 10px;
          background: transparent;
          color: var(--text);
          font: inherit;
          font-size: 11px;
          font-weight: 750;
          cursor: pointer;
          transition:
            background 140ms ease,
            border-color 140ms ease,
            color 140ms ease;
        }

        .account-action:hover {
          background: rgba(255,255,255,.045);
          border-color: rgba(255,255,255,.20);
        }

        .account-action.connected {
          color: var(--accent);
          border-color: rgba(16,185,129,.30);
          background: rgba(16,185,129,.07);
        }

        .accounts-note {
          margin-top: 16px;
          padding: 12px 13px;
          border-radius: 12px;
          background: var(--surface-2);
          color: var(--muted);
          font-size: 11px;
          line-height: 1.55;
        }

        .accounts-note-icon {
          margin-right: 5px;
        }

        .accounts-bottom {
          margin-top: auto;
          padding-top: 22px;
        }

        .accounts-finish {
          width: 100%;
          min-height: 54px;
          border: 0;
          border-radius: 14px;
          background: var(--accent);
          color: #fff;
          font: inherit;
          font-size: 15px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 10px 28px rgba(16,185,129,.18);
          transition: background 140ms ease, transform 140ms ease;
        }

        .accounts-finish:hover {
          background: var(--accent-dark);
        }

        .accounts-finish:active {
          transform: scale(.985);
        }

        .accounts-skip {
          display: block;
          margin: 14px auto 0;
          padding: 0;
          border: 0;
          background: transparent;
          color: var(--muted);
          font: inherit;
          font-size: 12px;
          font-weight: 650;
          cursor: pointer;
        }

        .accounts-skip:hover {
          color: var(--text);
        }

        .account-action:focus-visible,
        .accounts-finish:focus-visible,
        .accounts-skip:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 3px;
        }

        @media (min-width: 700px) {
          .connected-accounts-screen {
            align-items: center;
            justify-content: center;
            padding: 32px;
          }

          .connected-accounts-shell {
            min-height: min(760px, calc(100dvh - 64px));
            padding: 40px;
            border: 1px solid var(--border);
            border-radius: 32px;
            background: rgba(7,17,13,.78);
            box-shadow: 0 30px 100px rgba(0,0,0,.32);
            backdrop-filter: blur(18px);
          }
        }
      `}</style>

      <div className="connected-accounts-shell">
        <div className="accounts-progress" aria-label="Setup step 3 of 3">
          <div className="accounts-progress-dot active" />
          <div className="accounts-progress-dot active" />
          <div className="accounts-progress-dot active" />
        </div>

        <section className="accounts-heading">
          <div className="accounts-eyebrow">STEP 3 OF 3</div>

          <h1 className="accounts-title">Connect your accounts</h1>

          <p className="accounts-subtitle">
            Link what you can — the rest you can add manually and verify
            through match history instead.
          </p>
        </section>

        <section className="accounts-list" aria-label="Gaming accounts">
          {accounts.map((account) => {
            const linked = linkedAccounts.includes(account.name);

            return (
              <div className="account-row" key={account.name}>
                <div className="account-icon" aria-hidden="true">
                  {account.icon}
                </div>

                <div className="account-info">
                  <div className="account-name">{account.name}</div>

                  <div
                    className={`account-status ${
                      linked
                        ? 'connected'
                        : account.kind === 'api'
                          ? 'api'
                          : ''
                    }`}
                  >
                    {linked
                      ? 'Connected · Playground'
                      : account.status}
                  </div>
                </div>

                <button
                  type="button"
                  className={`account-action ${linked ? 'connected' : ''}`}
                  onClick={() => onToggleAccount(account.name)}
                  aria-pressed={linked}
                >
                  {linked ? 'Unlink' : account.action}
                </button>
              </div>
            );
          })}
        </section>

        <div className="accounts-note">
          <span className="accounts-note-icon" aria-hidden="true">ℹ️</span>
          Only Clash Royale shows a &quot;Verified&quot; badge from a linked
          account. Other stats are self-reported until you&apos;ve built match
          history on Playground — that&apos;s what actually earns a
          &quot;Playground Verified&quot; badge.
        </div>

        <div className="accounts-bottom">
          <button
            type="button"
            className="accounts-finish"
            onClick={onFinish}
          >
            Finish Setup
          </button>

          <button
            type="button"
            className="accounts-skip"
            onClick={onSkip}
          >
            Skip for now
          </button>
        </div>
      </div>
    </main>
  );
}

export default ConnectedAccountsScreen;