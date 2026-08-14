import React, { useState } from "react";

type Message = {
  id: number;
  initials?: string;
  sender?: string;
  role?: "MOD";
  text: string;
  mine?: boolean;
};

const initialMessages: Message[] = [
  {
    id: 1,
    initials: "FS",
    sender: "Fola_Speed",
    text: "who else checked in for the cup yet?",
  },
  {
    id: 2,
    initials: "AR",
    sender: "Amaka_R",
    role: "MOD",
    text: "27/32 so far, closes Friday 6pm — don't sleep on it",
  },
  {
    id: 3,
    text: "just checked in ✅ see you all in the bracket",
    mine: true,
  },
  {
    id: 4,
    initials: "JB",
    sender: "JideBaller",
    text: "gl everyone 🔥",
  },
];

export default function CommunityChatScreen(): JSX.Element {
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState("");

  const sendMessage = () => {
    const text = draft.trim();
    if (!text) return;

    setMessages((current) => [
      ...current,
      {
        id: Date.now(),
        text,
        mine: true,
      },
    ]);

    setDraft("");
  };

  return (
    <main className="community-chat-screen">
      <header className="chat-topbar">
        <button className="icon-button" aria-label="Go back">
          ←
        </button>

        <div className="chat-title">
          <strong>UNILAG Gamers</strong>
          <span>248 online</span>
        </div>

        <button className="icon-button" aria-label="Community options">
          ⋯
        </button>
      </header>

      <nav className="chat-tabs" aria-label="Community sections">
        <button className="chat-tab">Feed</button>
        <button className="chat-tab active">Chat</button>
        <button className="chat-tab">Events</button>
        <button className="chat-tab">Leaderboard</button>
      </nav>

      <section className="messages" aria-label="Community messages">
        {messages.map((message) => (
          <div
            className={`message-group ${message.mine ? "mine" : ""}`}
            key={message.id}
          >
            {!message.mine && (
              <div className="sender-name">
                {message.sender}
                {message.role && <span className="mod-badge">MOD</span>}
              </div>
            )}

            <div className="message-row">
              {!message.mine && (
                <div className="message-avatar">{message.initials}</div>
              )}

              <div className={`message-bubble ${message.mine ? "mine" : ""}`}>
                {message.text}
              </div>
            </div>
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
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Message the community…"
          aria-label="Message the community"
        />

        <button type="submit" className="send-button" aria-label="Send message">
          ➤
        </button>
      </form>
    </main>
  );
}

export const communityChatStyles = `
.community-chat-screen {
  min-height: 100dvh;
  height: 100dvh;
  display: flex;
  flex-direction: column;
  background: #0B0D12;
  color: #EDEFF5;
  font-family: Inter, system-ui, sans-serif;
  overflow: hidden;
}

.chat-topbar {
  flex: 0 0 58px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 18px;
  border-bottom: 1px solid #262B39;
  background: rgba(11, 13, 18, .96);
}

.icon-button {
  width: 38px;
  height: 38px;
  border: 1px solid #262B39;
  border-radius: 12px;
  background: #191D28;
  color: #EDEFF5;
  font-size: 19px;
  cursor: pointer;
}

.chat-title {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
}

.chat-title strong {
  font-size: 14px;
}

.chat-title span {
  color: #8B92A7;
  font-size: 10px;
}

.chat-tabs {
  flex: 0 0 auto;
  display: flex;
  gap: 20px;
  padding: 0 20px;
  border-bottom: 1px solid #262B39;
  background: #0B0D12;
  overflow-x: auto;
}

.chat-tab {
  flex: 0 0 auto;
  padding: 13px 0 11px;
  border: 0;
  border-bottom: 2px solid transparent;
  background: transparent;
  color: #565D72;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.chat-tab.active {
  color: #EDEFF5;
  border-bottom-color: #6C5CE7;
}

.messages {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 14px 16px 16px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 12px;
}

.message-group {
  max-width: 300px;
}

.message-group.mine {
  align-self: flex-end;
}

.sender-name {
  margin: 0 0 4px 40px;
  color: #565D72;
  font-size: 10px;
}

.mod-badge {
  margin-left: 6px;
  padding: 3px 7px;
  border-radius: 999px;
  background: #6C5CE733;
  color: #6C5CE7;
  font-size: 8px;
  font-weight: 800;
}

.message-row {
  display: flex;
  align-items: flex-end;
  gap: 8px;
}

.message-group.mine .message-row {
  justify-content: flex-end;
}

.message-avatar {
  width: 30px;
  height: 30px;
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #222736;
  color: #EDEFF5;
  font-size: 10px;
  font-weight: 800;
}

.message-bubble {
  max-width: 250px;
  padding: 10px 13px;
  border-radius: 16px;
  border-bottom-left-radius: 4px;
  background: #191D28;
  color: #EDEFF5;
  font-size: 12.5px;
  line-height: 1.45;
}

.message-bubble.mine {
  border-bottom-left-radius: 16px;
  border-bottom-right-radius: 4px;
  background: #6C5CE7;
  color: #fff;
}

.chat-inputbar {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px 16px;
  border-top: 1px solid #262B39;
  background: #0B0D12;
}

.chat-inputbar input {
  min-width: 0;
  flex: 1;
  height: 42px;
  padding: 0 15px;
  border: 1px solid #262B39;
  border-radius: 21px;
  outline: none;
  background: #191D28;
  color: #EDEFF5;
  font-size: 12.5px;
}

.chat-inputbar input::placeholder {
  color: #565D72;
}

.chat-inputbar input:focus {
  border-color: #6C5CE7;
}

.send-button {
  width: 40px;
  height: 40px;
  flex: 0 0 auto;
  border: 0;
  border-radius: 50%;
  background: #6C5CE7;
  color: #fff;
  display: grid;
  place-items: center;
  cursor: pointer;
}

@media (min-width: 700px) {
  .community-chat-screen {
    max-width: 520px;
    margin: 0 auto;
    border-left: 1px solid #262B39;
    border-right: 1px solid #262B39;
  }
}
`;

