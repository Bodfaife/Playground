import React, { useState } from "react";

type Post = {
  id: number;
  initials: string;
  name: string;
  role?: "MOD";
  time: string;
  body: string;
  likes: number;
  comments: number;
  action?: string;
};

const posts: Post[] = [
  {
    id: 1,
    initials: "AR",
    name: "Amaka_R",
    role: "MOD",
    time: "1h ago",
    body: "Bracket's up for the Weekend Cup — 27/32 checked in. Get in before slots close 🏆",
    likes: 41,
    comments: 12,
    action: "View bracket",
  },
  {
    id: 2,
    initials: "JB",
    name: "JideBaller",
    time: "3h ago",
    body: "Anyone free for CODM ranked tonight? Need one more for the squad.",
    likes: 9,
    comments: 4,
    action: "Challenge",
  },
];

export default function CommunityFeedScreen(): JSX.Element {
  const [joined, setJoined] = useState(true);
  const [liked, setLiked] = useState<number[]>([]);

  const toggleLike = (id: number) => {
    setLiked((current) =>
      current.includes(id)
        ? current.filter((postId) => postId !== id)
        : [...current, id]
    );
  };

  return (
    <main className="community-screen">
      <header className="topbar">
        <button className="icon-button" aria-label="Go back">
          ←
        </button>
        <button className="icon-button" aria-label="Community options">
          ⋯
        </button>
      </header>

      <section className="community-header">
        <div className="community-banner" />

        <div className="community-avatar">🏫</div>

        <div className="community-info">
          <h1>UNILAG Gamers</h1>
          <p>2,140 members · EA FC 26, CODM · School community</p>

          <div className="community-actions">
            <button
              className="secondary-button"
              onClick={() => setJoined((value) => !value)}
            >
              {joined ? "Joined ✓" : "Join"}
            </button>
            <button className="secondary-button">Invite</button>
          </div>
        </div>
      </section>

      <nav className="tabs" aria-label="Community sections">
        <button className="tab active">Feed</button>
        <button className="tab">Chat</button>
        <button className="tab">Events</button>
        <button className="tab">Leaderboard</button>
      </nav>

      <section className="feed">
        <article className="pinned">
          <span>📌</span>
          <p>
            <strong>Pinned:</strong> Weekend Cup check-in opens Friday 6pm.
            Bracket goes live Saturday 12pm sharp.
          </p>
        </article>

        {posts.map((post) => {
          const isLiked = liked.includes(post.id);

          return (
            <article className="post" key={post.id}>
              <div className="post-header">
                <div className="avatar">{post.initials}</div>

                <div className="post-author">
                  <div className="author-line">
                    <strong>{post.name}</strong>
                    {post.role && <span className="mod-badge">MOD</span>}
                  </div>
                  <span>{post.time}</span>
                </div>
              </div>

              <p className="post-body">{post.body}</p>

              <div className="post-actions">
                <button
                  className={isLiked ? "liked" : ""}
                  onClick={() => toggleLike(post.id)}
                >
                  ♥ {post.likes + (isLiked ? 1 : 0)}
                </button>
                <button>💬 {post.comments}</button>
                {post.action && <button>{post.action}</button>}
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}

/*
  CSS for this screen.
  Move this into your app stylesheet if your project uses external CSS.
*/

export const communityFeedStyles = `
.community-screen {
  min-height: 100dvh;
  background: #0B0D12;
  color: #EDEFF5;
  font-family: Inter, system-ui, sans-serif;
  overflow-y: auto;
}

.topbar {
  position: sticky;
  top: 0;
  z-index: 20;
  height: 58px;
  padding: 10px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(11, 13, 18, .94);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid #262B39;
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

.community-header {
  position: relative;
}

.community-banner {
  height: 145px;
  background: linear-gradient(135deg, #241f3d, #0e1119);
}

.community-avatar {
  position: absolute;
  left: 20px;
  top: 112px;
  width: 66px;
  height: 66px;
  border: 4px solid #0B0D12;
  border-radius: 18px;
  display: grid;
  place-items: center;
  background: #191D28;
  font-size: 25px;
}

.community-info {
  padding: 42px 20px 16px;
}

.community-info h1 {
  margin: 0;
  font-size: 20px;
  line-height: 1.2;
}

.community-info p {
  margin: 6px 0 14px;
  color: #8B92A7;
  font-size: 12px;
}

.community-actions {
  display: flex;
  gap: 9px;
}

.secondary-button {
  flex: 1;
  min-height: 38px;
  border: 1px solid #262B39;
  border-radius: 11px;
  background: #191D28;
  color: #EDEFF5;
  font-weight: 700;
  cursor: pointer;
}

.tabs {
  position: sticky;
  top: 58px;
  z-index: 15;
  display: flex;
  gap: 20px;
  padding: 0 20px;
  background: #0B0D12;
  border-bottom: 1px solid #262B39;
  overflow-x: auto;
}

.tab {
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

.tab.active {
  color: #EDEFF5;
  border-bottom-color: #6C5CE7;
}

.feed {
  padding: 14px 18px 28px;
}

.pinned {
  display: flex;
  gap: 10px;
  margin-bottom: 14px;
  padding: 13px;
  border: 1px solid #FFC53D44;
  border-radius: 14px;
  background: #FFC53D22;
}

.pinned p {
  margin: 0;
  color: #F0D48A;
  font-size: 12px;
  line-height: 1.5;
}

.pinned strong {
  color: #fff;
}

.post {
  margin-bottom: 14px;
  padding: 14px;
  border: 1px solid #262B39;
  border-radius: 16px;
  background: #12151D;
}

.post-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 11px;
}

.avatar {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #222736;
  color: #EDEFF5;
  font-size: 11px;
  font-weight: 800;
}

.post-author {
  min-width: 0;
}

.author-line {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
}

.post-author > span {
  display: block;
  margin-top: 2px;
  color: #8B92A7;
  font-size: 10.5px;
}

.mod-badge {
  padding: 3px 7px;
  border-radius: 999px;
  background: #6C5CE733;
  color: #6C5CE7;
  font-size: 9px;
  font-weight: 800;
}

.post-body {
  margin: 0 0 10px;
  color: #DCDFEA;
  font-size: 13px;
  line-height: 1.55;
}

.post-actions {
  display: flex;
  gap: 18px;
}

.post-actions button {
  padding: 0;
  border: 0;
  background: transparent;
  color: #8B92A7;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}

.post-actions button.liked {
  color: #6C5CE7;
}

@media (min-width: 700px) {
  .community-screen {
    max-width: 520px;
    margin: 0 auto;
    border-left: 1px solid #262B39;
    border-right: 1px solid #262B39;
  }
}
`;

