import React, { useState } from "react";

export default function DMThreadScreen(): JSX.Element {
  const [message, setMessage] = useState("");
  const [sentMessages, setSentMessages] = useState<string[]>([]);

  const sendMessage = () => {
    const value = message.trim();
    if (!value) return;
    setSentMessages((items) => [...items, value]);
    setMessage("");
  };

  return (
    <main className="dm-screen">
      <header className="dm-topbar">
        <button className="icon-button">←</button>
        <div className="avatar small">TK</div>
        <div className="contact">
          <strong>Tunde_K</strong>
          <span><i />Online</span>
        </div>
        <button className="icon-button">⚔</button>
      </header>

      <section className="chat-scroll">
        <div className="day-chip">TODAY</div>

        <Message avatar="TK" text="gg last night, that 89th minute goal was criminal 😭" />
        <Message avatar="TK" text="rematch tonight?" />

        <div className="message-row me">
          <div className="bubble me">say less. 8pm?</div>
        </div>
        <div className="msg-meta me">Read · 9:12 AM</div>

        <div className="message-row">
          <div className="avatar tiny">TK</div>
          <div className="media-bubble">📹 Clip · 0:18</div>
        </div>

        <div className="message-row">
          <div className="avatar tiny">TK</div>
          <div className="voice-bubble">
            <span>🎙</span>
            <div className="voice-wave">▂▅▇▅▃▆▇▅▃▅▆</div>
            <span className="duration">0:14</span>
          </div>
        </div>

        <div className="message-row me">
          <div className="challenge-card">
            <div className="challenge-head">⚔ CHALLENGE SENT</div>
            <div className="challenge-game">EA FC 26</div>
            <button className="ghost-button">View Challenge</button>
          </div>
        </div>
        <div className="msg-meta me">Delivered · 9:15 AM</div>

        <div className="message-row">
          <div className="avatar tiny">TK</div>
          <div className="typing-bubble"><i /><i /><i /></div>
        </div>

        {sentMessages.map((item, index) => (
          <div key={index} className="message-row me">
            <div className="bubble me">{item}</div>
          </div>
        ))}
      </section>

      <form
        className="chat-inputbar"
        onSubmit={(event) => {
          event.preventDefault();
          sendMessage();
        }}
      >
        <button type="button" className="plus-button">＋</button>
        <input
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Message…"
          aria-label="Message"
        />
        <button type="button" className="mic-button">🎙</button>
        <button type="submit" className="send-button">➤</button>
      </form>
    </main>
  );
}

function Message({ avatar, text }: { avatar: string; text: string }): JSX.Element {
  return (
    <div className="message-row">
      <div className="avatar tiny">{avatar}</div>
      <div className="bubble them">{text}</div>
    </div>
  );
}

export const dmThreadStyles = `
.dm-screen{min-height:100dvh;height:100dvh;background:#0B0D12;color:#EDEFF5;font-family:Inter,system-ui,sans-serif;display:flex;flex-direction:column;overflow:hidden}
.dm-topbar{height:64px;flex:0 0 64px;display:flex;align-items:center;gap:10px;padding:10px 16px;background:#11141C;border-bottom:1px solid #262B39}
.icon-button{width:38px;height:38px;flex:0 0 38px;border:1px solid #262B39;border-radius:11px;background:#191D28;color:#EDEFF5;font-size:16px;cursor:pointer}
.avatar{display:grid;place-items:center;border-radius:50%;background:#222736;color:#EDEFF5;font-weight:800}.avatar.small{width:38px;height:38px;font-size:11px}.avatar.tiny{width:26px;height:26px;flex:0 0 26px;font-size:8px}
.contact{flex:1;display:flex;flex-direction:column;gap:3px}.contact strong{font-size:12.5px}.contact span{display:flex;align-items:center;gap:5px;color:#8B92A7;font-size:9.5px}.contact i{width:6px;height:6px;border-radius:50%;background:#00D9A3}
.chat-scroll{flex:1;min-height:0;overflow-y:auto;padding:14px 16px 18px;display:flex;flex-direction:column;gap:9px}
.day-chip{align-self:center;padding:4px 8px;border-radius:999px;background:#191D28;color:#565D72;font-size:8.5px;font-weight:800}
.message-row{display:flex;align-items:flex-end;gap:7px}.message-row.me{justify-content:flex-end}
.bubble{max-width:76%;padding:9px 11px;border-radius:13px;font-size:11px;line-height:1.4}.bubble.them{background:#191D28;border-bottom-left-radius:4px}.bubble.me{background:#6C5CE7;color:#fff;border-bottom-right-radius:4px}
.msg-meta{color:#565D72;font-size:8.5px;margin-top:-4px}.msg-meta.me{text-align:right;margin-right:3px}
.media-bubble{padding:10px 12px;border:1px solid #262B39;border-radius:12px;background:#12151D;font-size:10.5px}
.voice-bubble{display:flex;align-items:center;gap:8px;padding:9px 11px;border:1px solid #262B39;border-radius:12px;background:#12151D}.voice-wave{color:#A78BFA;letter-spacing:1px}.duration{color:#565D72;font-size:9px}
.challenge-card{width:190px;padding:11px;border:1px solid #6C5CE766;border-radius:13px;background:#6C5CE711}.challenge-head{color:#A78BFA;font-size:8.5px;font-weight:900}.challenge-game{margin:8px 0 9px;font-size:14px;font-weight:800}.ghost-button{width:100%;padding:8px;border:1px solid #262B39;border-radius:9px;background:#191D28;color:#EDEFF5;font-size:9.5px;font-weight:800}
.typing-bubble{display:flex;gap:4px;padding:10px 11px;border-radius:13px 13px 13px 4px;background:#191D28}.typing-bubble i{width:5px;height:5px;border-radius:50%;background:#8B92A7}
.chat-inputbar{display:flex;align-items:center;gap:7px;padding:9px 12px;background:#11141C;border-top:1px solid #262B39}.chat-inputbar input{min-width:0;flex:1;height:42px;padding:0 12px;border:1px solid #262B39;border-radius:12px;outline:none;background:#191D28;color:#EDEFF5;font:inherit;font-size:11px}.chat-inputbar input::placeholder{color:#565D72}
.plus-button,.mic-button,.send-button{border:0;cursor:pointer}.plus-button{width:36px;height:36px;border-radius:10px;background:#191D28;color:#A78BFA;font-size:20px}.mic-button{width:28px;background:transparent;color:#8B92A7}.send-button{width:38px;height:38px;border-radius:11px;background:#6C5CE7;color:#fff}
@media (min-width:700px){.dm-screen{max-width:520px;margin:0 auto;border-left:1px solid #262B39;border-right:1px solid #262B39}}
`;
