import React, { useState } from 'react'
import { HomeFeedScreen } from './screens/HomeFeedScreen'
import { DiscoverScreen } from './screens/DiscoverScreen'
import { ChallengeMatchFlowScreen } from './screens/ChallengeMatchFlowScreen'
import { MessagesScreen } from './screens/MessagesScreen'
import { ProfileScreen } from './screens/ProfileScreen'
import { LeaderboardScreen } from './screens/LeaderboardScreen'
import { CommunitiesScreen } from './screens/CommunitiesScreen'
import { TournamentsScreen } from './screens/TournamentsScreen'
import { MatchRoomScreen } from './screens/MatchRoomScreen'
import './App.css'

type TabKey = 'home' | 'discover' | 'challenge' | 'messages' | 'profile'

interface TabState {
  active: TabKey
  stack: TabKey[]
}

export function App(): JSX.Element {
  const [tabState, setTabState] = useState<TabState>({
    active: 'home',
    stack: ['home']
  })

  const handleTabChange = (tab: TabKey) => {
    setTabState(prev => ({
      active: tab,
      stack: prev.stack.includes(tab) 
        ? prev.stack 
        : [...prev.stack, tab]
    }))
  }

  const renderScreen = () => {
    switch (tabState.active) {
      case 'home':
        return <HomeFeedScreen />
      case 'discover':
        return <DiscoverScreen />
      case 'challenge':
        return <ChallengeMatchFlowScreen />
      case 'messages':
        return <MessagesScreen />
      case 'profile':
        return <ProfileScreen />
      default:
        return <HomeFeedScreen />
    }
  }

  return (
    <div className="app-container">
      <div className="app-screen">
        {renderScreen()}
      </div>

      <nav className="app-nav-bar">
        <button 
          className={`nav-item ${tabState.active === 'home' ? 'active' : ''}`}
          onClick={() => handleTabChange('home')}
        >
          <span className="nav-icon">🏠</span>
          <span className="nav-label">Home</span>
        </button>

        <button 
          className={`nav-item ${tabState.active === 'discover' ? 'active' : ''}`}
          onClick={() => handleTabChange('discover')}
        >
          <span className="nav-icon">🔍</span>
          <span className="nav-label">Discover</span>
        </button>

        <button 
          className="nav-item nav-center-cta"
          onClick={() => handleTabChange('challenge')}
        >
          <span className="nav-icon nav-cta-icon">⚔️</span>
          <span className="nav-label">Challenge</span>
        </button>

        <button 
          className={`nav-item ${tabState.active === 'messages' ? 'active' : ''}`}
          onClick={() => handleTabChange('messages')}
        >
          <span className="nav-icon">💬</span>
          <span className="nav-label">Messages</span>
        </button>

        <button 
          className={`nav-item ${tabState.active === 'profile' ? 'active' : ''}`}
          onClick={() => handleTabChange('profile')}
        >
          <span className="nav-icon">👤</span>
          <span className="nav-label">Profile</span>
        </button>
      </nav>
    </div>
  )
}

export default App
