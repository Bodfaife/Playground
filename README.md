# Playground — Competitive Gaming Network

A mobile-first React app unifying player discovery, social features, challenges, and leaderboard rankings for competitive gamers.

## App Structure

### Navigation (Bottom Tab Bar)
The app uses a 5-tab bottom navigation based on the PRD Section 10:

- **🏠 Home** — Social feed, pending matches, looking-for-group posts
- **🔍 Discover** — Discover other players, communities, and tournaments
- **⚔️ Challenge** (center CTA) — Create and manage challenges between players
- **💬 Messages** — Direct messaging and group conversations
- **👤 Profile** — User profile, gaming stats, match history

### Screens Integrated

All 24+ screens from `src/screens/` are accessible via the app shell:

1. **HomeFeedScreen** — Main feed with posts, LFG cards, pending matches
2. **DiscoverScreen** — Player/community discovery
3. **ChallengeMatchFlowScreen** — Challenge creation and match management
4. **MessagesScreen** — Messaging hub
5. **ProfileScreen** — User profile and stats
6. **LeaderboardScreen** — Global and per-game leaderboards
7. **CommunitiesScreen** — Community discovery and management
8. **CommunitiesDepthScreen** — Community detail view
9. **TournamentsScreen** — Tournament discovery and participation
10. **MatchRoomScreen** — Match coordination space
11. **MessagingDepthScreen** — Deep messaging view
12. **LeaderboardProfileDepthScreen** — Detailed leaderboard profile
13. Plus all onboarding, profile setup, and system screens

### App Architecture

```
src/
├── App.tsx                 # Main app shell with tab navigation
├── App.css                 # Styling for app layout and nav bar
├── main.tsx                # React entry point
├── screens/                # 24+ screen components
│   ├── HomeFeedScreen.tsx
│   ├── DiscoverScreen.tsx
│   ├── ProfileScreen.tsx
│   └── ... (21 more screens)
├── react-shim.d.ts         # React type definitions
└── react-jsx-runtime.d.ts   # JSX runtime setup
```

### Build & Deployment

- **Local Dev:** `npm run dev` (Vite dev server, http://localhost:5174)
- **Build:** `npm run build` (Produces optimized `dist/` folder)
- **Hosting:** Configured for Vercel static deployment via `vercel.json`

## Technology Stack

- **Framework:** React 18.2.0 with TypeScript
- **Build Tool:** Vite 5.4.21 (fast, modern bundler)
- **Styling:** CSS custom properties (design tokens in `App.css`)
- **Deployment:** Vercel (static hosting)

## Features Per PRD

✅ **Core Loop:** Challenge → Verify → Rank → Compete  
✅ **Social:** Posts, reactions, comments, friend requests  
✅ **Competitive:** Leaderboards (global & per-game), rankings, tiers  
✅ **Communities:** Internal leaderboards, member chat, events  
✅ **Messaging:** 1:1 and group conversations  
✅ **Tournaments:** Bracket creation, fixture tracking, standings  

## Running Locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run build && npm run start
```

Open http://localhost:5174 in your browser.

## Color Scheme

Design tokens defined in `src/App.css`:

- **Primary Accent:** `#7c9cff` (blue)
- **Accent Green:** `#00d084` (emerald, used for CTAs)
- **Background:** `#0b1020` (dark navy)
- **Panel:** `#121a2c` (slightly lighter)
- **Text:** `#edf3ff` (off-white)
- **Muted:** `#a8b3d1` (secondary text)

## Next Steps

1. **Live URL:** Vercel deployment is live at your production domain
2. **Customization:** Modify `src/App.tsx` to adjust navigation order or add new screens
3. **Styling:** Update `src/App.css` for branding and theme adjustments
4. **Integration:** Connect backend APIs, authentication, and real-time features
5. **Testing:** Add unit/integration tests as needed

---

**Built with ❤️ for gamers. Made with Vite + React.**
