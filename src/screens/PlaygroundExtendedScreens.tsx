import React, { useState } from 'react';
import { HomeFeedScreen } from './HomeFeedScreen';
import { DiscoverScreen } from './DiscoverScreen';
import { ProfileScreen } from './ProfileScreen';
import { MessagesScreen } from './MessagesScreen';
import { SystemScreensScreen } from './SystemScreensScreen';
import { TournamentsScreen } from './TournamentsScreen';
import { ChallengeMatchFlowScreen } from './ChallengeMatchFlowScreen';
import { CommunitiesDepthScreen } from './CommunitiesDepthScreen';
import { LeaderboardProfileDepthScreen } from './LeaderboardProfileDepthScreen';
import { MessagingDepthScreen } from './MessagingDepthScreen';

type MainTab = 'home' | 'discover' | 'messages' | 'profile';
type SecondaryView = 'challengeFlow' | 'communitiesDepth' | 'leaderboardProfileDepth' | 'messagingDepth' | 'systemScreens' | 'tournaments';
type ViewKey = MainTab | SecondaryView;

const mainTabs: MainTab[] = ['home', 'discover', 'messages', 'profile'];

export default function PlaygroundExtendedScreens(): JSX.Element {
  const [activeView, setActiveView] = useState<ViewKey>('home');
  const [lastMainTab, setLastMainTab] = useState<MainTab>('home');

  const navigateTo = (view: ViewKey): void => {
    if (mainTabs.includes(view as MainTab)) {
      setActiveView(view);
      setLastMainTab(view as MainTab);
    } else {
      setActiveView(view);
    }
  };

  const goBack = (): void => {
    setActiveView(lastMainTab);
  };

  const renderSecondary = (screen: JSX.Element) => (
    <div style={{ position: 'relative' }}>
      <button
        type="button"
        onClick={goBack}
        style={{
          position: 'absolute',
          top: '18px',
          left: '18px',
          zIndex: 1000,
          border: 'none',
          background: 'rgba(17, 17, 17, 0.9)',
          color: '#fff',
          borderRadius: '14px',
          padding: '10px 14px',
          cursor: 'pointer',
          fontSize: '12px',
          fontWeight: 700,
        }}
      >
        ← Back
      </button>
      {screen}
    </div>
  );

  const renderCurrentScreen = (): JSX.Element => {
    switch (activeView) {
      case 'home':
        return (
          <HomeFeedScreen
            onNavigate={navigateTo}
            onCentralAction={() => navigateTo('challengeFlow')}
          />
        );
      case 'discover':
        return <DiscoverScreen onNavigate={navigateTo} />;
      case 'messages':
        return <MessagesScreen onNavigate={navigateTo} />;
      case 'profile':
        return <ProfileScreen onNavigate={navigateTo} />;
      case 'challengeFlow':
        return renderSecondary(<ChallengeMatchFlowScreen />);
      case 'communitiesDepth':
        return renderSecondary(<CommunitiesDepthScreen />);
      case 'leaderboardProfileDepth':
        return renderSecondary(<LeaderboardProfileDepthScreen />);
      case 'messagingDepth':
        return renderSecondary(<MessagingDepthScreen />);
      case 'systemScreens':
        return renderSecondary(<SystemScreensScreen />);
      case 'tournaments':
        return renderSecondary(<TournamentsScreen />);
      default:
        return <HomeFeedScreen onNavigate={navigateTo} onCentralAction={() => navigateTo('challengeFlow')} />;
    }
  };

  return <>{renderCurrentScreen()}</>;
}
