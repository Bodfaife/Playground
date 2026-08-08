type ScreenKey =
  | 'welcome'
  | 'signup'
  | 'setupGames'
  | 'setupProfile'
  | 'setupAccounts'
  | 'setupComplete'
  | 'home'
  | 'discover'
  | 'messages'
  | 'profile'
  | 'community'
  | 'events'
  | 'tournament'
  | 'createTournament'
  | 'createCommunity'
  | 'challenge'
  | 'result'
  | 'settings'
  | 'editProfile'
  | 'rankUp'
  | 'achievements'
  | 'notifications'
  | 'matchRoom'
  | 'groupChat'
  | 'leaderboard';

interface ScreenConfig {
  key: ScreenKey;
  title: string;
  subtitle?: string;
  render: () => string;
  showInNav?: boolean;
  backTarget?: ScreenKey;
}

const screens: Record<ScreenKey, ScreenConfig> = {
  welcome: {
    key: 'welcome',
    title: 'Play•ground',
    subtitle: 'Social gaming for players and communities',
    render: () => `
      <div class="welcome-card">
        <div class="welcome-badge">🎮</div>
        <h2>Find opponents, build reputation, and run tournaments in one place.</h2>
        <p>Playground brings communities, challenges, leaderboard rank, and verified match flow into a single mobile experience.</p>
        <div class="stack">
          <button class="btn primary" data-action="open" data-target="signup">Create account</button>
          <button class="btn secondary" data-action="open" data-target="home">Skip to demo</button>
        </div>
      </div>
    `
  },
  signup: {
    key: 'signup',
    title: 'Create account',
    subtitle: 'Start your profile',
    backTarget: 'welcome',
    render: () => `
      <div class="card">
        <div class="field-label">PHONE OR EMAIL</div>
        <div class="input-row">✉ you@example.com</div>
        <div class="field-label">PASSWORD</div>
        <div class="input-row">🔒 Minimum 8 characters</div>
        <div class="divider"></div>
        <button class="btn primary" data-action="open" data-target="setupGames">Continue</button>
      </div>
    `
  },
  setupGames: {
    key: 'setupGames',
    title: 'Setup step 1',
    subtitle: 'Pick your games',
    backTarget: 'signup',
    render: () => `
      <div class="card">
        <div class="step-title">What do you play?</div>
        <div class="game-grid">
          <div class="game-tile active">⚽ EA FC 26</div>
          <div class="game-tile">🎯 CODM</div>
          <div class="game-tile active">👑 Clash Royale</div>
          <div class="game-tile">🥅 eFootball</div>
        </div>
        <button class="btn primary" data-action="open" data-target="setupProfile" style="margin-top: 12px;">Continue</button>
      </div>
    `
  },
  setupProfile: {
    key: 'setupProfile',
    title: 'Setup step 2',
    subtitle: 'Build your profile',
    backTarget: 'setupGames',
    render: () => `
      <div class="card">
        <div class="avatar-picker">📷</div>
        <div class="field-label">DISPLAY NAME</div>
        <div class="input-row">You_Underscore</div>
        <div class="field-label">BIO</div>
        <div class="input-row">Right-back irl, striker in FC 26.</div>
        <button class="btn primary" data-action="open" data-target="setupAccounts">Continue</button>
      </div>
    `
  },
  setupAccounts: {
    key: 'setupAccounts',
    title: 'Setup step 3',
    subtitle: 'Connect your accounts',
    backTarget: 'setupProfile',
    render: () => `
      <div class="card">
        <div class="item">Clash Royale · Link account</div>
        <div class="item">CODM · Add ID manually</div>
        <div class="item">EA FC 26 · Add ID manually</div>
        <button class="btn primary" data-action="open" data-target="setupComplete">Finish setup</button>
      </div>
    `
  },
  setupComplete: {
    key: 'setupComplete',
    title: 'You’re all set',
    subtitle: 'Suggested opponents',
    backTarget: 'setupAccounts',
    render: () => `
      <div class="card">
        <div class="welcome-badge">🎉</div>
        <div class="step-title">You’re ready to play</div>
        <div class="item">Tunde_K · Gold · EA FC 26</div>
        <div class="item">JideBaller · Silver · CODM</div>
        <button class="btn primary" data-action="open" data-target="home">Go to home</button>
      </div>
    `
  },
  home: {
    key: 'home',
    title: 'Play•ground',
    subtitle: 'Your feed',
    showInNav: true,
    render: () => `
      <div class="hero-card">
        <div>
          <div class="eyebrow">Good evening</div>
          <h2>Ready for your next challenge?</h2>
          <p>Jump into ranked matches, communities, tournaments, and live chats.</p>
        </div>
        <button class="btn primary" data-action="open" data-target="challenge">⚔ Challenge</button>
      </div>
      <div class="stats-row">
        <div class="stat-card"><div class="value">7</div><div class="label">Win streak</div></div>
        <div class="stat-card"><div class="value">#842</div><div class="label">FC 26 rank</div></div>
        <div class="stat-card"><div class="value">3</div><div class="label">Pending</div></div>
      </div>
      <div class="section-title">Looking for a match</div>
      <div class="card">
        <div class="item row-between">
          <div><strong>Tunde_K</strong><div class="meta">Gold · EA FC 26 · 2h ago</div></div>
          <button class="btn secondary small" data-action="open" data-target="challenge">Challenge</button>
        </div>
        <div class="item row-between">
          <div><strong>Amaka_R</strong><div class="meta">Platinum · Clash Royale · 5h ago</div></div>
          <button class="btn secondary small" data-action="open" data-target="community">Join</button>
        </div>
      </div>
      <div class="section-title">Quick actions</div>
      <div class="card row-wrap">
        <button class="btn secondary small" data-action="open" data-target="events">Events</button>
        <button class="btn secondary small" data-action="open" data-target="tournament">Tournaments</button>
        <button class="btn secondary small" data-action="open" data-target="notifications">Alerts</button>
      </div>
    `
  },
  discover: {
    key: 'discover',
    title: 'Discover',
    subtitle: 'Find players and communities',
    showInNav: true,
    render: () => `
      <div class="section-title">Suggested for you</div>
      <div class="card">
        <div class="item row-between">
          <div><strong>JideBaller</strong><div class="meta">Silver · CODM · Lagos</div></div>
          <button class="btn secondary small" data-action="open" data-target="challenge">Add</button>
        </div>
        <div class="item row-between">
          <div><strong>Naija_King</strong><div class="meta">Diamond · EA FC 26 · Abuja</div></div>
          <button class="btn secondary small" data-action="open" data-target="challenge">Add</button>
        </div>
      </div>
      <div class="section-title">Communities</div>
      <div class="card">
        <div class="item row-between">
          <div><strong>UNILAG Gamers</strong><div class="meta">2,140 members · EA FC 26, CODM</div></div>
          <button class="btn primary small" data-action="open" data-target="community">Join</button>
        </div>
        <div class="item row-between">
          <div><strong>Clash Royale Nigeria</strong><div class="meta">18,204 members · Clash Royale</div></div>
          <button class="btn secondary small" data-action="open" data-target="community">Open</button>
        </div>
      </div>
      <div class="section-title">Tournaments</div>
      <div class="card">
        <div class="item row-between">
          <div><strong>Weekend Cup</strong><div class="meta">EA FC 26 · Single Elim</div></div>
          <button class="btn primary small" data-action="open" data-target="tournament">Join</button>
        </div>
      </div>
    `
  },
  messages: {
    key: 'messages',
    title: 'Messages',
    subtitle: 'Conversations',
    showInNav: true,
    render: () => `
      <div class="section-title">Recent chats</div>
      <div class="card">
        <div class="item row-between" data-action="open" data-target="groupChat">
          <div><strong>Weekend Grind Squad</strong><div class="meta">Fola_Speed: Who’s on tonight?</div></div>
          <span class="pill">3h</span>
        </div>
        <div class="item row-between" data-action="open" data-target="matchRoom">
          <div><strong>Tunde_K</strong><div class="meta">Lobby code sent · 7X29-QL</div></div>
          <span class="pill">2m</span>
        </div>
      </div>
    `
  },
  profile: {
    key: 'profile',
    title: 'Profile',
    subtitle: 'Your gaming identity',
    showInNav: true,
    render: () => `
      <div class="hero-card profile-hero">
        <div class="avatar large">YU</div>
        <div>
          <h2>You_Underscore</h2>
          <p>@you_ug · Diamond · Port Harcourt</p>
        </div>
      </div>
      <div class="row-wrap" style="margin-bottom: 10px;">
        <button class="btn primary small" data-action="open" data-target="editProfile">Edit profile</button>
        <button class="btn secondary small" data-action="open" data-target="achievements">Achievements</button>
        <button class="btn secondary small" data-action="open" data-target="leaderboard">Leaderboard</button>
      </div>
      <div class="stats-row">
        <div class="stat-card"><div class="value">312</div><div class="label">Matches</div></div>
        <div class="stat-card"><div class="value">68%</div><div class="label">Win rate</div></div>
        <div class="stat-card"><div class="value">91</div><div class="label">Trust</div></div>
      </div>
      <div class="section-title">Recent matches</div>
      <div class="card">
        <div class="item row-between"><div><strong>vs Tunde_K</strong><div class="meta">EA FC 26 · High confidence</div></div><span class="pill positive">Won 3–1</span></div>
        <div class="item row-between"><div><strong>vs Amaka_R</strong><div class="meta">Clash Royale · Medium confidence</div></div><span class="pill danger">Lost 1–2</span></div>
      </div>
    `
  },
  community: {
    key: 'community',
    title: 'Community',
    subtitle: 'UNILAG Gamers',
    backTarget: 'home',
    render: () => `
      <div class="hero-card">
        <div>
          <div class="eyebrow">School community</div>
          <h2>UNILAG Gamers</h2>
          <p>Check the feed, jump into chat, and see event updates.</p>
        </div>
        <button class="btn primary small" data-action="open" data-target="events">Events</button>
      </div>
      <div class="card">
        <div class="section-title">Community feed</div>
        <div class="item"><strong>Amaka_R</strong><div class="meta">1h ago · Moderator</div><div class="body">Bracket is live for the weekend cup — get in before slots close.</div></div>
        <div class="item"><strong>JideBaller</strong><div class="meta">3h ago</div><div class="body">Anyone free for CODM ranked tonight? Need one more for the squad.</div></div>
      </div>
      <div class="row-wrap">
        <button class="btn primary small" data-action="open" data-target="createCommunity">Create post</button>
        <button class="btn secondary small" data-action="open" data-target="events">View events</button>
      </div>
    `
  },
  events: {
    key: 'events',
    title: 'Events',
    subtitle: 'Upcoming and past',
    backTarget: 'home',
    render: () => `
      <div class="card">
        <div class="section-title">Upcoming</div>
        <div class="item row-between"><div><strong>UNILAG Weekend Cup</strong><div class="meta">EA FC 26 · 6:00 PM · 27 going</div></div><span class="pill positive">Aug 15</span></div>
        <div class="item row-between"><div><strong>CODM Squad Night</strong><div class="meta">Call of Duty Mobile · 8:00 PM</div></div><span class="pill">Aug 20</span></div>
      </div>
      <div class="card">
        <div class="section-title">Past</div>
        <div class="item row-between"><div><strong>Midweek Clash Cup</strong><div class="meta">Clash Royale · July 28</div></div><span class="pill">Ended</span></div>
      </div>
      <div class="row-wrap">
        <button class="btn primary small" data-action="open" data-target="createTournament">Create event</button>
        <button class="btn secondary small" data-action="open" data-target="tournament">Open tournament</button>
      </div>
    `
  },
  tournament: {
    key: 'tournament',
    title: 'Tournament',
    subtitle: 'UNILAG Weekend Cup',
    backTarget: 'home',
    render: () => `
      <div class="hero-card">
        <div>
          <div class="eyebrow">Check-in open</div>
          <h2>UNILAG Weekend Cup</h2>
          <p>Single elimination · 27/32 checked in · Random seeding</p>
        </div>
        <button class="btn primary small" data-action="open" data-target="matchRoom">Check in</button>
      </div>
      <div class="card">
        <div class="section-title">Overview</div>
        <div class="item">32-player bracket. Results verified through Playground’s proof flow.</div>
        <div class="item">Organizer can override a disputed result during the event.</div>
      </div>
      <div class="row-wrap">
        <button class="btn primary small" data-action="open" data-target="createTournament">Create another</button>
        <button class="btn secondary small" data-action="open" data-target="result">View result</button>
      </div>
    `
  },
  createTournament: {
    key: 'createTournament',
    title: 'Create tournament',
    subtitle: 'New bracket',
    backTarget: 'tournament',
    render: () => `
      <div class="card">
        <div class="field-label">TOURNAMENT NAME</div>
        <div class="input-row">Weekend Cup</div>
        <div class="field-label">GAME</div>
        <div class="input-row">EA Sports FC 26</div>
        <div class="field-label">FORMAT</div>
        <div class="input-row">Single elimination</div>
        <button class="btn primary" data-action="open" data-target="tournament">Create tournament</button>
      </div>
    `
  },
  createCommunity: {
    key: 'createCommunity',
    title: 'Create community',
    subtitle: 'New club',
    backTarget: 'community',
    render: () => `
      <div class="card">
        <div class="field-label">COMMUNITY NAME</div>
        <div class="input-row">Port Harcourt Grinders</div>
        <div class="field-label">DESCRIPTION</div>
        <div class="input-row">A place for local rivals and weekend grinders.</div>
        <button class="btn primary" data-action="open" data-target="community">Create community</button>
      </div>
    `
  },
  challenge: {
    key: 'challenge',
    title: 'Challenge',
    subtitle: 'Send a request',
    backTarget: 'home',
    render: () => `
      <div class="card">
        <div class="section-title">Challenge Tunde_K</div>
        <div class="item"><strong>EA Sports FC 26</strong><div class="meta">Ranked 1v1 · Winner submits result</div></div>
        <div class="item"><strong>Stake</strong><div class="meta">Rank points and bragging rights</div></div>
        <div class="row-wrap" style="margin-top: 10px;">
          <button class="btn primary small" data-action="open" data-target="matchRoom">Send challenge</button>
          <button class="btn secondary small" data-action="back">Cancel</button>
        </div>
      </div>
    `
  },
  result: {
    key: 'result',
    title: 'Result',
    subtitle: 'Match receipt',
    backTarget: 'tournament',
    render: () => `
      <div class="card">
        <div class="section-title">3 – 1 win</div>
        <div class="item">You beat Tunde_K in a ranked FC 26 match.</div>
        <div class="item">Points earned: +22 · Rank change: #864 → #842</div>
        <div class="row-wrap" style="margin-top: 10px;">
          <button class="btn primary small" data-action="open" data-target="matchRoom">Rematch</button>
          <button class="btn secondary small" data-action="back">Back</button>
        </div>
      </div>
    `
  },
  settings: {
    key: 'settings',
    title: 'Settings',
    subtitle: 'Preferences',
    backTarget: 'profile',
    render: () => `
      <div class="card">
        <div class="section-title">Account</div>
        <div class="item">Edit profile</div>
        <div class="item">Connected accounts</div>
        <div class="item">Trust & safety</div>
      </div>
      <div class="card">
        <div class="section-title">Preferences</div>
        <div class="item">Notifications</div>
        <div class="item">Appearance</div>
        <div class="item">Language</div>
      </div>
    `
  },
  editProfile: {
    key: 'editProfile',
    title: 'Edit profile',
    subtitle: 'Personalize',
    backTarget: 'profile',
    render: () => `
      <div class="card">
        <div class="field-label">DISPLAY NAME</div>
        <div class="input-row">You_Underscore</div>
        <div class="field-label">BIO</div>
        <div class="input-row">Right-back irl, striker in FC 26.</div>
        <button class="btn primary" data-action="open" data-target="profile">Save profile</button>
      </div>
    `
  },
  rankUp: {
    key: 'rankUp',
    title: 'Rank up',
    subtitle: 'Diamond unlocked',
    backTarget: 'profile',
    render: () => `
      <div class="hero-card">
        <div>
          <div class="eyebrow">Achievement unlocked</div>
          <h2>Platinum → Diamond</h2>
          <p>Your 7-match streak pushed you into the top 3% of FC 26 players.</p>
        </div>
        <button class="btn primary small" data-action="open" data-target="home">Share</button>
      </div>
      <div class="card">
        <div class="item">New rank: #842</div>
        <div class="item">Season points: +164</div>
        <div class="item">Win streak: 7</div>
      </div>
    `
  },
  achievements: {
    key: 'achievements',
    title: 'Achievements',
    subtitle: 'Badges and milestones',
    backTarget: 'profile',
    render: () => `
      <div class="card">
        <div class="section-title">Unlocked</div>
        <div class="row-wrap">
          <span class="pill">🔥 7-win streak</span>
          <span class="pill">💎 Diamond tier</span>
          <span class="pill">⚔ 100 challenges</span>
        </div>
      </div>
      <div class="card">
        <div class="section-title">In progress</div>
        <div class="item">Multi-game master · 3 / 4 games</div>
      </div>
    `
  },
  notifications: {
    key: 'notifications',
    title: 'Notifications',
    subtitle: 'Alerts',
    backTarget: 'home',
    render: () => `
      <div class="card">
        <div class="item"><strong>Tunde_K</strong><div class="meta">Challenged you to EA FC 26 · 4 min ago</div></div>
        <div class="item"><strong>Rank up</strong><div class="meta">Platinum → Diamond in EA FC 26 · 1 hr ago</div></div>
        <div class="item"><strong>UNILAG Gamers</strong><div class="meta">Weekend Cup bracket is live</div></div>
      </div>
    `
  },
  matchRoom: {
    key: 'matchRoom',
    title: 'Match room',
    subtitle: 'Lobby ready',
    backTarget: 'home',
    render: () => `
      <div class="card">
        <div class="section-title">Lobby code</div>
        <div class="item code">7X29-QL</div>
        <div class="item">Capture a screenshot before you leave the match.</div>
        <div class="row-wrap" style="margin-top: 10px;">
          <button class="btn primary small" data-action="open" data-target="result">Submit result</button>
          <button class="btn secondary small" data-action="back">Back</button>
        </div>
      </div>
    `
  },
  groupChat: {
    key: 'groupChat',
    title: 'Group chat',
    subtitle: 'Weekend Grind Squad',
    backTarget: 'messages',
    render: () => `
      <div class="card">
        <div class="item">You created “Weekend Grind Squad”.</div>
        <div class="item">Fola_Speed: Who’s grinding this weekend?</div>
        <div class="item">JideBaller: Saturday afternoon works.</div>
        <div class="row-wrap" style="margin-top: 10px;">
          <button class="btn primary small" data-action="open" data-target="challenge">Send challenge</button>
          <button class="btn secondary small" data-action="back">Back</button>
        </div>
      </div>
    `
  },
  leaderboard: {
    key: 'leaderboard',
    title: 'Leaderboard',
    subtitle: 'EA Sports FC 26 · Nigeria',
    backTarget: 'profile',
    render: () => `
      <div class="card">
        <div class="item row-between"><div><strong>Naija_King</strong><div class="meta">Legend · Abuja</div></div><span class="pill positive">2,940</span></div>
        <div class="item row-between"><div><strong>Zaki_Plays</strong><div class="meta">Diamond · Kano</div></div><span class="pill">2,811</span></div>
        <div class="item row-between highlight"><div><strong>You_Underscore</strong><div class="meta">Diamond · Port Harcourt</div></div><span class="pill positive">1,204</span></div>
      </div>
    `
  }
};

const bottomNavOrder: ScreenKey[] = ['home', 'discover', 'messages', 'profile'];
const navLabels: Record<ScreenKey, { icon: string; label: string }> = {
  welcome: { icon: '🎮', label: 'Welcome' },
  signup: { icon: '✉', label: 'Signup' },
  setupGames: { icon: '🎮', label: 'Setup' },
  setupProfile: { icon: '👤', label: 'Profile' },
  setupAccounts: { icon: '🔗', label: 'Accounts' },
  setupComplete: { icon: '✅', label: 'Done' },
  home: { icon: '🏠', label: 'Home' },
  discover: { icon: '🧭', label: 'Discover' },
  messages: { icon: '💬', label: 'Messages' },
  profile: { icon: '👤', label: 'Profile' },
  community: { icon: '🏫', label: 'Community' },
  events: { icon: '📅', label: 'Events' },
  tournament: { icon: '🏆', label: 'Tournament' },
  createTournament: { icon: '➕', label: 'Create' },
  createCommunity: { icon: '➕', label: 'Create' },
  challenge: { icon: '⚔', label: 'Challenge' },
  result: { icon: '✅', label: 'Result' },
  settings: { icon: '⚙', label: 'Settings' },
  editProfile: { icon: '✎', label: 'Edit' },
  rankUp: { icon: '⬆️', label: 'Rank' },
  achievements: { icon: '🏅', label: 'Badges' },
  notifications: { icon: '🔔', label: 'Alerts' },
  matchRoom: { icon: '🎮', label: 'Match' },
  groupChat: { icon: '👥', label: 'Chat' },
  leaderboard: { icon: '📈', label: 'Leader' }
};

let currentScreen: ScreenKey = 'welcome';
const navigationHistory: ScreenKey[] = [];

function render() {
  const root = document.getElementById('app') as HTMLElement;
  const screen = screens[currentScreen];
  const backButton = screen.backTarget ? `<button class="btn secondary small back-btn" data-action="back">← Back</button>` : '';

  root.innerHTML = `
    <div class="app-shell">
      <div class="statusbar">
        <span>9:41</span>
        <span>●●●●  📶  🔋</span>
      </div>
      <div class="header">
        <div>
          <div class="title">${screen.title}</div>
          ${screen.subtitle ? `<div class="subtitle">${screen.subtitle}</div>` : ''}
        </div>
        <div class="header-actions">
          ${backButton}
          <button class="icon-btn" data-action="open" data-target="settings">⚙</button>
        </div>
      </div>
      <div class="content">
        ${screen.render()}
      </div>
      ${bottomNavOrder.includes(currentScreen) ? `
        <div class="navbar">
          ${bottomNavOrder.map((key) => {
            const item = navLabels[key];
            const activeClass = key === currentScreen ? 'active' : '';
            return `<button class="nav-item ${activeClass}" data-action="nav" data-target="${key}">
              <span class="icon">${item.icon}</span>
              <span>${item.label}</span>
            </button>`;
          }).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

function navigate(target: ScreenKey, push = true) {
  if (target === currentScreen) return;
  if (push) navigationHistory.push(currentScreen);
  currentScreen = target;
  render();
}

function goBack() {
  const previous = navigationHistory.pop();
  if (previous) {
    currentScreen = previous;
    render();
    return;
  }
  const screen = screens[currentScreen];
  if (screen.backTarget) {
    currentScreen = screen.backTarget;
    render();
  }
}

document.addEventListener('click', (event) => {
  const target = event.target as HTMLElement;
  const actionEl = target.closest('[data-action]') as HTMLElement | null;
  if (!actionEl) return;

  const action = actionEl.getAttribute('data-action');
  const screenTarget = actionEl.getAttribute('data-target') as ScreenKey | null;

  if (action === 'nav' && screenTarget) {
    navigate(screenTarget, true);
    return;
  }

  if (action === 'open' && screenTarget) {
    navigate(screenTarget, true);
    return;
  }

  if (action === 'back') {
    goBack();
  }
});

render();
