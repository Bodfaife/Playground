# Playground — Product Requirements Document
### The Competitive Gaming Network
**Version 1.0 | Draft for Design, Engineering, and Investor Review**

---

## 1. Executive Summary

Playground is a mobile-first social network purpose-built for gamers, unifying identity, social discovery, messaging, community-building, and — at its core — **structured 1v1 and tournament competition** into a single application.

Today, a competitive mobile gamer stitches together Instagram (identity), WhatsApp/Discord (chat), Reddit (community), and a patchwork of tournament sites (competition). No product owns the *competitive graph* — who beat whom, at what, and how reputable that result is. Playground's wedge is not "another social app for gamers" — it is **the system of record for competitive results between real people**, with social and community features built around that core loop.

This PRD reframes several elements of the original concept: point systems, tier structures, dispute resolution, and trust mechanics are underspecified in ways that would break at scale (e.g., a 6–tier ladder with only 30 total ranked slots, and a dispute system with no real anti-collusion protection). Section-by-section, we keep the vision intact while hardening the mechanics that determine whether Playground is trustworthy enough to be worth competing on.

**MVP thesis:** Win the *Challenge → Verified Result → Leaderboard* loop for six specific mobile titles in 1–2 launch markets before expanding games or geographies.

---

## 2. Vision

To become the default identity and competitive record for every gamer, the way LinkedIn is the default professional record and Strava is the default athletic record.

## 3. Mission

Give every gamer — casual or competitive — a fair, fast, and fun way to prove skill, find worthy opponents, and build a reputation that follows them across games and communities.

---

## 4. Product Goals

| Goal | Description |
|---|---|
| Own the competitive loop | Be the fastest, most trusted way for two gamers to settle a match and have it count |
| Build durable identity | A Playground profile should be a portable, credible gaming résumé |
| Drive daily competitive habit | Challenges and leaderboards should create a reason to open the app every day |
| Bootstrap community network effects | Communities should make Playground sticky even between matches |
| Preserve trust at scale | Anti-cheat and dispute systems must survive 10,000+ daily matches without moderator bottleneck |

## 5. Non-Goals (MVP)

Being explicit here prevents scope creep — a real risk given how broad the original brief is.

- **Not** a general-purpose chat replacement for Discord (no voice channels, no bots/integrations at MVP).
- **Not** a livestreaming platform (no native broadcast; clip upload only).
- **Not** a betting/wagering platform — leaderboard points only, no real-money stakes at MVP (regulatory exposure is too high pre-PMF).
- **Not** attempting all 6 games with equal depth at launch — see Section 30.
- **Not** building a native anti-cheat engine for third-party games we don't control (impossible without publisher access — see Section 16).

---

## 6. User Personas

| Persona | Profile | Core Need |
|---|---|---|
| **The Grinder (Competitive)** | 16–24, plays CODM or EA FC 26 daily, cares about rank | Fast matchmaking against real opponents, credible leaderboard |
| **The Squad Captain** | Runs a WhatsApp group of 15–40 friends who game together | A home base to organize, chat, and track bragging rights |
| **The Casual Social Gamer** | Plays Clash Royale or DLS a few times a week | Low-stakes fun challenges, not intimidated by hardcore ladder culture |
| **The Organizer** | Runs school/community tournaments manually via spreadsheets | Tools to run brackets without building infrastructure |
| **The Discoverer** | New to competitive scene, wants to find people to play with | Discovery by game, skill level, and location |

---

## 7. User Stories (Representative Sample)

- As a **Grinder**, I want to challenge a specific friend to a ranked EA FC 26 match so our result affects both our leaderboard standings.
- As a **Squad Captain**, I want a community space where my group can chat, post clips, and see an internal leaderboard.
- As a **Casual gamer**, I want to post "DLS anyone?" and get matched with someone online now, without needing to already know them.
- As an **Organizer**, I want to create an 8–64 player single-elimination bracket, auto-advance winners, and have results verified the same way normal matches are.
- As any user, I want to dispute a false result without it becoming a shouting match in DMs.

## 8. User Journeys

**Journey: First Challenge (Day 1)**
Sign up → Select favorite games → Build profile → Discover 3 suggested opponents (same game, similar skill) → Send first Challenge → Match happens outside app → Winner uploads score/screenshot → Loser confirms in-app → Points awarded → Push notification: "You climbed to #842 in EA FC 26 — Lagos."

**Journey: Community Formation**
User creates a community for their school → Invites classmates via shareable link → Community gets a chat, a feed, and an internal leaderboard → Organizer runs a mini-tournament inside the community.

**Journey: Dispute**
Loser refuses to confirm → App prompts loser to upload counter-evidence within 24h → If no response, match auto-resolves in winner's favor at a reduced confidence score (see Section 17) → If counter-evidence submitted, case queues for moderation.

---

## 9. Information Architecture

```
Playground
├── Home (Feed)
├── Discover (Players / Communities / Tournaments)
├── Challenges (Active / History / Pending)
├── Messages (DMs / Group Chats / Community Chats)
├── Leaderboards (Global / Per-Game / Friends / Country)
├── Communities (My Communities / Explore)
├── Tournaments (My Tournaments / Browse / Create)
├── Profile (Me / Achievements / Match History / Connected Accounts)
└── Notifications
```

## 10. Navigation

Bottom tab bar (5 slots — mobile real estate is scarce, so Communities and Tournaments nest under Discover rather than getting dedicated tabs at MVP):

`Home | Discover | Challenge (center CTA) | Messages | Profile`

The center tab is a **persistent floating action button**, not a passive tab — reinforcing that challenging someone is the primary verb in the app, the way "Tweet" or "Post" is elsewhere.

---

## 11–12. Feature Breakdown & Functional Requirements

### 11.1 Accounts & Profiles

| Field | Notes |
|---|---|
| Username, display name, avatar, bio, country | Standard |
| Favorite games (multi-select from supported list) | Drives discovery and feed ranking |
| Connected gaming accounts | See 11.2 |
| Stats block | Auto-computed: win rate, current streak, total matches, rank per game |
| Achievements | Badge system — see Section 26 (Nice-to-Haves) for expansion |

**Recommendation — reputation score as a first-class profile field.** The original brief treats leaderboard points as the only trust signal. We recommend surfacing a separate **Trust Score** (0–100) distinct from skill rank, covering dispute history, confirmation speed, and no-show rate. Skill and trustworthiness are different axes; conflating them (e.g., docking *leaderboard* points for a dispute) punishes a player's competitive rank for a social/behavioral issue. Section 17 details this.

### 11.2 Connected Gaming Accounts

**Reality check on the original brief:** most of the six MVP titles do not expose public stat APIs to third parties.

| Game | Official API available? | Recommended approach |
|---|---|---|
| Call of Duty Mobile | No public API | Manual profile ID entry + optional screenshot-based stat verification |
| Clash Royale | **Yes** — Supercell official API | Full auto-sync of trophies, level, clan |
| EA Sports FC 26 (Mobile) | No public API | Manual entry only; do not claim "verified" without a screenshot |
| eFootball | No public API | Manual entry only |
| Dream League Soccer | No public API | Manual entry only |
| Mortal Kombat | No public API | Manual entry only |

**Recommendation:** Only Clash Royale should show a "Verified via API" badge at launch. Everything else should be clearly labeled "Self-reported" until Playground's own match-verification history (Section 12) accumulates enough data to earn a "Playground Verified" badge instead — which is actually a more valuable trust signal than a linked third-party account, since it reflects *actual outcomes against other Playground users*, not just a rank number that can't be cross-checked.

### 11.3 Social Feed

Post types: text, image, video/clip (≤60s, compressed client-side), tournament announcement, "looking for match" prompt (structured, not free text — see below).

**Recommendation — structure the "who wants to play?" post type.** Free-text posts like "DLS anyone?" are unsearchable and unmatchable. We recommend a **structured LFG (Looking For Group) post**: game (required), platform, time window, region, skill band. This becomes filterable in Discover and can auto-suggest the poster to relevant users — turning a passive feed post into an active discovery surface, which is a meaningfully stronger version of the same underlying idea.

### 11.4 Friends, Messaging, Communities

Standard friend request/accept/reject/block flows. Messaging: 1:1 and group, media, voice notes, GIFs/stickers, typing indicators, read receipts — all standard Tier-1 chat infra (see Section 14 for build-vs-buy).

Communities support posts, chat, events, moderation roles (Owner/Admin/Moderator), and pinned announcements, keyed to game, country, school, city, club, or interest — as specified. We add one structural recommendation: every community should get an **auto-generated internal leaderboard** scoped to its members, since this is nearly free once the global leaderboard infrastructure exists and it's the single strongest retention lever for small groups (a school community competing internally is far stickier than a global ladder a casual user has no realistic chance of climbing).

### 11.5 Challenge System (Flagship Loop)

Flow as specified is sound: profile → Challenge → shared-game picker with head-to-head history → send → pre-match reminder to screenshot.

**Gap in the original brief:** no handling of *what happens after* the challenge is sent but before it's accepted, and no timeout logic. We add:

1. Challenge expires after 48 hours if not accepted.
2. Once accepted, both users get a shared "Match Room" (lightweight chat thread) to coordinate lobby/room codes — this is the actual point of friction in mobile gaming (finding each other in-game) and the original brief skips it entirely.
3. Either party can cancel with a reason (no-show, disconnected) before results are submitted, with no penalty for the first cancellation in a rolling 7-day window, and a minor Trust Score deduction (not leaderboard points) for repeat cancellers.

### 11.6 Match Results & Disputes

See Section 17 (Trust & Reputation System) for the full redesign — the original point-penalty rules are addressed there in detail, because they're really a trust-system problem, not a leaderboard problem.

### 11.7 Leaderboards

See Section 17 for the reworked tier and scoring model — the original 4-tier/30-slot structure doesn't scale past a few dozen users per game and is replaced below.

### 11.8 Match History

Fields as specified (opponent, game, date, result, screenshot, verification status) are correct and sufficient for MVP; we add a `confidence_score` field (see 17.3) so the UI can visually distinguish a mutually-confirmed result from an auto-resolved one.

### 11.9 Tournaments

See Section 18.

### 11.10 Notifications

As specified, with priority tiering: Challenges and Match confirmations are push-always; Leaderboard movement and Mentions are batched/digest to avoid notification fatigue (a top-10 grinder moving rank 40x/day would otherwise get 40 pushes).

---

## 13. Non-Functional Requirements

| Category | Requirement |
|---|---|
| Performance | Feed and leaderboard screens load in <1.5s on mid-tier Android (this is the actual device class for the target market) |
| Availability | 99.5% uptime MVP, 99.9% post-Series A |
| Scalability | Architecture must support 100K MAU without redesign; sharding plan required before 1M MAU |
| Offline tolerance | Match Room chat should queue messages if connectivity drops (common in mobile esports contexts) |
| Localization | English + at minimum one additional launch-market language from day one |
| Data residency | Store data in-region where required by local law |

## 14. Technical Recommendations

- **Client:** React Native (or Flutter) for cross-platform velocity — a two-native-app strategy is not justified pre-PMF.
- **Backend:** Service-oriented from the start (Identity, Social Graph, Challenge/Match, Leaderboard, Chat, Tournament, Notification) but deployed as a modular monolith initially — full microservices pre-scale is a common early-stage trap that slows iteration without buying real benefit yet.
- **Chat:** Build vs. buy — **recommend buying** (e.g., Stream, Sendbird, or PubNub) for MVP messaging infra rather than building read receipts/typing indicators/media pipelines in-house. This is a 3–6 month build vs. a 2-week integration; the differentiation is in the competitive loop, not chat plumbing.
- **Database:** PostgreSQL for relational data (users, matches, leaderboards); Redis for leaderboard caching/rank queries (sorted sets are a natural fit); object storage (S3-compatible) for screenshots/clips.
- **Media:** Client-side compression before upload; CDN for delivery.

## 15. Security

- OAuth-based auth (avoid storing raw passwords); optional 2FA.
- Screenshot uploads scanned for basic tamper indicators (EXIF/metadata check) as a first line of defense — not foolproof, but cheap.
- Rate limiting on Challenge sends and friend requests to curb harassment/spam vectors.
- Standard: encrypted at rest and in transit, PII minimization, GDPR/NDPR (Nigeria Data Protection Act, relevant given target market) compliance.

## 16. Anti-Cheat System

**Important scoping note:** Playground cannot build in-game anti-cheat for titles it doesn't develop (CODM, Clash Royale, etc. have their own publisher-side anti-cheat). What Playground *can* and must build is **result-integrity anti-cheat** — preventing users from lying about outcomes, not preventing in-game exploits. This reframing matters because the original brief's "anti-cheat" language implies a scope Playground can't deliver on, which would be a false promise to users.

Result-integrity mechanisms:
- Mandatory screenshot evidence for ranked results.
- Mutual confirmation required (Section 17).
- Pattern detection: flag accounts with abnormal win rates against never-repeated opponents, rapid-fire match submission, or screenshot reuse (perceptual hashing to catch duplicate/recycled images).
- Community reporting with moderator queue.
- Escalating penalties (Trust Score, not leaderboard rank — see below) for confirmed false submissions, up to suspension of ranked play.

## 17. Trust & Reputation System (Redesign)

This is the section with the most substantive change from the original brief, so we explain the reasoning in full.

**Problem with the original rules:** Docking leaderboard *points* or *positions* for a dispute conflates two different things — skill and trustworthiness — and creates a perverse incentive: a losing player can grief a winner by simply refusing to confirm, costing the winner nothing but costing the *refuser* only 5 points, while a legitimately-cheated winner gets no leaderboard credit at all. It also has no defense against **collusion** (two friends fake match results to inflate both their ranks) or **habitual disputing**.

**Recommendation — separate two scores:**

| Score | What it measures | Affected by |
|---|---|---|
| **Skill Rank** | Competitive standing per game | Confirmed match wins/losses only |
| **Trust Score (0–100, starts at 75)** | Reliability as an opponent | Confirmation speed, dispute outcomes, no-shows, reported behavior |

**Dispute flow:**
1. Winner submits score + screenshot.
2. Loser has 24h to confirm or contest.
3. **No response in 24h** → auto-confirms at full confidence, Skill Rank updates normally, but the *non-responder's* Trust Score takes a small hit (not the winner's rank).
4. **Contested** → both submit evidence → if evidence is one-sided and clear, an automated review resolves it (image metadata + pattern history); if genuinely ambiguous, it queues for human moderation.
5. **Confirmed false submission** → Skill Rank gain from that match is reversed (not a fixed −5 penalty regardless of match stakes) and Trust Score takes a significant hit. Repeated offenses reduce visibility in matchmaking/discovery and eventually suspend ranked play — a *deterrent proportional to the actual harm*, rather than a flat number that's trivial to a high-ranked player and crushing to a new one.
6. **Suspected collusion** (repeated wins against the same low-activity account) is flagged for review separately from standard disputes.

This is a stronger system than the original because it makes cheating costly for the cheater specifically, rather than costly for the ecosystem generically (flat point penalties) — and it gives casual players a legible way to protect their reputation without it colliding with their competitive rank.

### 17.1 Leaderboard Scoring (Redesign)

**Problem with the original model:** Win = +3 / Loss = 0 has no way to prevent a high-ranked player from farming points against much weaker opponents, and points never decay, so the leaderboard only ever inflates.

**Recommendation:** Lightweight Elo-style adjustment instead of flat points:
- Points gained/lost scale with opponent's relative rank (beating a stronger opponent = more points; beating a much weaker one = marginal points).
- Losses cost a small number of points (not zero) — a zero-cost loss means there's no reason *not* to spam challenges against weak players, which degrades match quality across the ladder.
- Seasonal soft-reset (compress ranks toward center by ~30% each season) to keep leaderboards live and prevent early-adopter lock-in from calcifying the top of the ladder permanently.

### 17.2 Rank Tiers (Redesign)

**Problem with the original model:** 4 tiers covering only ranks 1–30 means tier 31+ doesn't exist, and "Diamond" being ranks 1–3 makes the top tier nearly unreachable while "Bronze" (11–20) sits *below* Silver (21–30) — the naming order is inverted from standard competitive gaming convention (Bronze is normally the *lowest* tier, not mid-pack), which will confuse anyone coming from another competitive game.

**Recommendation** — percentile-based tiers, standard low-to-high convention, unlimited population per game:

| Tier | Population Percentile |
|---|---|
| Bronze | Bottom 40% |
| Silver | Next 30% |
| Gold | Next 20% |
| Platinum | Next 7% |
| Diamond | Top 3% |
| Legend | Top 100 globally per game |

Minimum 10 ranked matches (not a flat 50 points) before appearing on public leaderboards — points-based thresholds punish a strong player who just hasn't played many matches yet; a match-count threshold is a truer signal of "enough data to rank fairly."

### 17.3 Confidence Score

Every match result carries a `confidence_score`: **High** (mutual confirmation, both screenshots match), **Medium** (auto-confirmed after timeout), **Low** (resolved via moderation/dispute). Displayed subtly on match history so the leaderboard remains legible about *how* verified each result is, without cluttering the primary UI.

---

## 18. Tournament Architecture

**Recommendation:** Single-elimination and round-robin at MVP (double-elimination and Swiss deferred — they add real bracket-engine complexity for a use case, casual/community organizers, that mostly wants "simple and fast").

- Organizer creates tournament: game, format, max participants (8/16/32/64), check-in window, seeding method (random or rank-based).
- Auto-generated bracket; results feed through the same Challenge/Match verification pipeline as regular matches (reuse, don't rebuild).
- Bye handling for non-power-of-2 participant counts.
- Organizer can override a disputed result manually — tournament organizers need faster authority than the standard 24h dispute cycle allows, since a live bracket can't wait.
- Tournament results **do not** affect global leaderboard rank by default (prevents a small unbalanced bracket from distorting the main ladder) but do earn tournament-specific badges/achievements.

## 19. Database Design (High Level)

Core entities: `User`, `GameProfile` (per-game stats/rank per user), `ConnectedAccount`, `Friendship`, `Challenge`, `Match`, `MatchEvidence`, `Dispute`, `TrustEvent`, `Community`, `CommunityMembership`, `Post`, `Message`, `Conversation`, `Tournament`, `TournamentParticipant`, `TournamentMatch`, `Notification`.

Key relationships: `Match` belongs to a `Challenge` (nullable — tournament matches don't originate from a Challenge) and a `Game`; `TrustEvent` is an append-only log (never mutate historical trust events — always insert a new event, so Trust Score is always reconstructable and auditable).

## 20. API Design (High Level)

REST for CRUD-heavy resources (profiles, communities, tournaments); WebSocket for real-time (chat, live challenge status, live bracket updates). Key endpoint groups: `/auth`, `/profiles`, `/games/{game}/leaderboard`, `/challenges`, `/matches/{id}/evidence`, `/disputes`, `/communities`, `/tournaments`, `/notifications`. Versioned from day one (`/v1/...`) — cheap now, expensive to retrofit later.

## 21. Moderation

Tiered: automated pattern flags → community/self-moderation (community mods handle in-community disputes and posts) → platform moderation team for cross-community disputes, harassment reports, and appeals. Moderator tooling needs, at minimum, an evidence-comparison view and full match/dispute history per user — building this well is what keeps Section 17 from collapsing into unmanageable ticket volume as the user base grows.

## 22. Notifications

Covered functionally in 11.10; technically, push (FCM/APNs) + in-app inbox, with user-configurable granularity per category (many users will want Challenge/Message alerts on but Leaderboard/Mention alerts off).

## 23. Analytics

Core events to instrument from day one: `challenge_sent`, `challenge_accepted`, `match_submitted`, `match_confirmed`, `dispute_opened`, `dispute_resolved`, `community_created`, `community_joined`, `tournament_created`. North-star candidate: **weekly confirmed matches per active user** — this is the single number that most directly reflects whether the core competitive loop is working, more than raw DAU/MAU would.

## 24. Monetization

| Stream | Description | Timing |
|---|---|---|
| Premium subscription | Advanced stats, profile customization, priority matchmaking, ad-free | Post-MVP |
| Sponsored tournaments | Brands/publishers sponsor prize pools | Post-PMF |
| Cosmetics | Profile frames, badges, emotes — no pay-to-win mechanics, since that would directly undermine the trust system | Post-MVP |
| Partnerships | Publisher/device-maker co-marketing | Opportunistic |

**Recommendation:** Do not monetize before MVP retention metrics (Section 25) validate the core loop — premature monetization on an unproven competitive loop risks optimizing the wrong thing too early.

## 25. KPI Metrics

- **Activation:** % of new users who send a Challenge within 7 days.
- **Core loop health:** Weekly confirmed matches per active user; % of matches that resolve without dispute.
- **Retention:** D1/D7/D30; specifically D7 retention *conditioned on having played ≥1 confirmed match*, since that isolates whether the competitive loop itself is retentive.
- **Trust health:** Dispute rate; % of disputes resolved without human moderation.
- **Community:** % of users in ≥1 community; average community size.

## 26. Accessibility

- Minimum WCAG AA color contrast, even within a dark-mode-primary design system.
- Scalable text, screen-reader labels on all interactive elements.
- Colorblind-safe leaderboard/tier iconography (don't rely on color alone to distinguish tiers — pair with icon/shape).

## 27. Future Roadmap (Post-MVP Themes)

Additional games, Elo-based skill-based matchmaking for discovery (not just challenges), livestream integration, native clip editor, real-time spectating for tournaments, wagering (only after legal review), seasonal ranked resets with rewards, cross-game "Playground Rank" composite score.

## 28. Risks

| Risk | Mitigation |
|---|---|
| Cold-start (no opponents to challenge) | Launch geo/community-concentrated (e.g., one city or school network first) rather than globally diffuse |
| Trust system gamed faster than it can adapt | Ship Trust Score v1 deliberately conservative; iterate fast on moderation tooling |
| No official APIs for 5/6 launch games | Set expectations clearly in UI (self-reported vs. verified); invest in Playground-native verification instead of depending on publishers |
| Chat feature parity trap (competing with Discord on chat) | Explicitly scope chat as "good enough," differentiate on competition, not messaging depth |
| Regulatory exposure if wagering added later | Legal review gating any real-money feature |

## 29. Open Questions

- Which single city/school network is the right MVP launch cohort?
- Do we need publisher partnerships (even informal) before claiming any "verified" stats?
- What's the minimum viable moderator team size to keep dispute SLA under 24h at expected MVP volume?
- Should Trust Score be publicly visible to other users, or only used internally for ranking/matchmaking decisions? (Public visibility increases transparency but could also stigmatize new users with no history yet.)

## 30. MVP Scope

- **Games:** Launch with 2–3 titles, not all 6 — recommend **EA Sports FC 26, Call of Duty Mobile, and Clash Royale** (broad appeal, one API-verified title, one large existing competitive community). Expand to the remaining three post-launch once the core loop is validated.
- **Features:** Profiles, Connected Accounts (Clash Royale API + manual for others), Challenge system, Match verification, Trust Score, Leaderboards (per-game + global), basic Communities, DM + group chat, structured LFG posts, basic Notifications.
- **Deferred to post-MVP:** Tournaments, seasonal resets, monetization, voice notes, GIFs/stickers (nice-to-have polish, not core-loop-critical).

## 31. Post-MVP Roadmap

Phase 2: Tournaments, remaining 3 games, community internal leaderboards, seasonal ranked resets.
Phase 3: Premium subscription, sponsored tournaments, cross-game composite rank, advanced discovery/matchmaking.

## 32. Nice-to-Have Features

Achievement badge system with rarity tiers, profile customization/cosmetics, clip highlight reels, voice notes/stickers in chat, spectator mode for live tournament matches, friend "rivalry" stat pages (head-to-head history as a shareable card).

---

## Summary of Major Recommended Changes vs. Original Brief

1. **Split Skill Rank from Trust Score** — prevents disputes from unfairly damaging competitive standing and closes the collusion/griefing loophole in the original flat-penalty system.
2. **Elo-style scoring with seasonal decay** replacing flat +3/0 — prevents point farming and ladder stagnation.
3. **Percentile-based, low-to-high tier naming** (Bronze→Legend) replacing the inverted, population-capped 4-tier system.
4. **Match-count threshold** (10 matches) replacing a raw point threshold (50 points) for leaderboard eligibility.
5. **Buy, don't build, chat infrastructure** for MVP — redirect engineering effort to the differentiated competitive loop.
6. **Launch with 2–3 games, not 6** — concentrate liquidity rather than spreading it thin across six separate matchmaking pools.
7. **"Result-integrity anti-cheat" framing**, not general anti-cheat — avoids overpromising on something outside Playground's technical control.
