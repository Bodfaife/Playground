import React, { useMemo, useState } from 'react';
import './PlaygroundOnboardingSetup.css';
import { WelcomeScreen } from './WelcomeScreen';
import { SignUpScreen } from './SignUpScreen';
import { FavoriteGamesScreen, GameOption } from './FavoriteGamesScreen';
import { ProfileSetupScreen } from './ProfileSetupScreen';
import { ConnectedAccountsScreen } from './ConnectedAccountsScreen';
import { SetupCompleteScreen, Opponent } from './SetupCompleteScreen';

const games: GameOption[] = [
  { name: 'EA Sports FC 26', icon: '⚽' },
  { name: 'eFootball', icon: '🥅' },
  { name: 'Call of Duty Mobile', icon: '🎯' },
  { name: 'Dream League Soccer', icon: '⚽' },
  { name: 'Clash Royale', icon: '👑' },
  { name: 'Mortal Kombat', icon: '🥋' },
];

const opponents: Opponent[] = [
  { initials: 'TK', name: 'Tunde_K', meta: 'Gold · EA FC 26 · 2km away' },
  { initials: 'JB', name: 'JideBaller', meta: 'Silver · CODM · Same city' },
  { initials: 'FS', name: 'Fola_Speed', meta: 'Bronze · Clash Royale · Same city' },
];

export default function PlaygroundOnboardingFlow(): JSX.Element {
  const [screen, setScreen] = useState(1);
  const [selectedGames, setSelectedGames] = useState<string[]>([
    'EA Sports FC 26',
    'Call of Duty Mobile',
    'Clash Royale',
  ]);
  const [addedOpponents, setAddedOpponents] = useState<string[]>([]);
  const [linkedAccounts, setLinkedAccounts] = useState<string[]>([]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('you_underscore');
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('Right-back irl, striker in FC 26...');

  const toggleGame = (name: string) => {
    setSelectedGames((current) =>
      current.includes(name) ? current.filter((game) => game !== name) : [...current, name],
    );
  };

  const toggleOpponent = (name: string) => {
    setAddedOpponents((current) =>
      current.includes(name) ? current.filter((entry) => entry !== name) : [...current, name],
    );
  };

  const toggleAccount = (name: string) => {
    setLinkedAccounts((current) =>
      current.includes(name) ? current.filter((entry) => entry !== name) : [...current, name],
    );
  };

  const currentScreen = useMemo(() => {
    switch (screen) {
      case 1:
        return (
          <WelcomeScreen
            onCreateAccount={() => setScreen(2)}
            onLogIn={() => setScreen(2)}
          />
        );
      case 2:
        return (
          <SignUpScreen
            email={email}
            password={password}
            onEmailChange={setEmail}
            onPasswordChange={setPassword}
            onContinue={() => setScreen(3)}
            onSocialContinue={() => setScreen(3)}
            onBackToWelcome={() => setScreen(1)}
          />
        );
      case 3:
        return (
          <FavoriteGamesScreen
            games={games}
            selectedGames={selectedGames}
            onToggleGame={toggleGame}
            onContinue={() => setScreen(4)}
          />
        );
      case 4:
        return (
          <ProfileSetupScreen
            username={username}
            displayName={displayName}
            bio={bio}
            onUsernameChange={setUsername}
            onDisplayNameChange={setDisplayName}
            onBioChange={setBio}
            onContinue={() => setScreen(5)}
          />
        );
      case 5:
        return (
          <ConnectedAccountsScreen
            linkedAccounts={linkedAccounts}
            onToggleAccount={toggleAccount}
            onFinish={() => setScreen(6)}
            onSkip={() => setScreen(6)}
          />
        );
      default:
        return (
          <SetupCompleteScreen
            username={username}
            opponents={opponents}
            addedOpponents={addedOpponents}
            onToggleOpponent={toggleOpponent}
            onGoHome={() => setScreen(1)}
          />
        );
    }
  }, [bio, displayName, email, linkedAccounts, password, screen, selectedGames, addedOpponents, username]);

  return <div className="rig">{currentScreen}</div>;
}
