import React from 'react';
import LoginPage from './Login';
import WelcomeAnimation from './welcomeAnimation';
import Dashboard from './Dashboard';
import ToDoList from './ToDoList';
import Journal from './Journal';
import MoodTracker from './MoodTracker';
import useStoredState from './useStoredState';

export default function AppFlow() {
  const [currentScreen, setCurrentScreen] = useStoredState('motivationalApp.currentScreen', 'login');
  const [userName, setUserName] = useStoredState('motivationalApp.userName', 'Friend');

  const handleLoginSuccess = (name = 'Friend') => {
    setUserName(name);
    setCurrentScreen('welcome');
  };

  return (
    <div>
      {currentScreen === 'login' && (
        <LoginPage 
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {currentScreen === 'welcome' && (
        <WelcomeAnimation 
          onContinue={() => setCurrentScreen('dashboard')}
        />
      )}

      {currentScreen === 'dashboard' && (
        <Dashboard 
          onSelectTodo={() => setCurrentScreen('todolist')}
          onSelectJournal={() => setCurrentScreen('journal')}
          onSelectMood={() => setCurrentScreen('mood')}
        />
      )}

      {currentScreen === 'todolist' && (
        <ToDoList 
          onBack={() => setCurrentScreen('dashboard')}
        />
      )}

      {currentScreen === 'journal' && (
        <Journal 
          onBack={() => setCurrentScreen('dashboard')}
        />
      )}

      {currentScreen === 'mood' && (
        <MoodTracker 
          onBack={() => setCurrentScreen('dashboard')}
          userName={userName}
        />
      )}
    </div>
  );
}
