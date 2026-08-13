import React from 'react';
import { HomeFeedScreen } from './HomeFeedScreen';
import { DiscoverScreen } from './DiscoverScreen';
import { ProfileScreen } from './ProfileScreen';
import { MatchRoomScreen } from './MatchRoomScreen';
import { LeaderboardScreen } from './LeaderboardScreen';
import { MessagesScreen } from './MessagesScreen';
import { CommunitiesScreen } from './CommunitiesScreen';

export function PlaygroundAppScreens(): JSX.Element {
  return (
    <div className="playground-prototype-shell">
      <div className="rig">
        <HomeFeedScreen />
        <DiscoverScreen />
        <ProfileScreen />
        <MatchRoomScreen />
        <LeaderboardScreen />
        <MessagesScreen />
        <CommunitiesScreen />
      </div>
    </div>
  );
}

export default PlaygroundAppScreens;
