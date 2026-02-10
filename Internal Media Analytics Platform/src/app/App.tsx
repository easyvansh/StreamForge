import React, { useState, useEffect } from 'react';
import '../styles/fonts.css';
import '../styles/themes.css';
import { Shell } from './components/layout/Shell';
import { Dashboard } from './components/screens/Dashboard';
import { RecDebugger } from './components/screens/RecDebugger';
import { ContentExplorer } from './components/screens/ContentExplorer';
import { ContentDetail } from './components/screens/ContentDetail';
import { Theme } from './components/layout/ThemeSwitcher';

function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'debugger' | 'explorer' | 'content-detail'>('dashboard');
  const [theme, setTheme] = useState<Theme>('stripe');

  // Effect to handle body background color to match theme (for overscroll areas)
  useEffect(() => {
    // We can't easily change body bg from here without direct DOM manipulation or helper
    // But our top level div will cover the screen.
    // However, for best effect, we might want to sync body bg.
    const colors: Record<Theme, string> = {
      stripe: '#f7f9fc',
      obsidian: '#0f1115',
      datadog: '#f5f5f5',
      linear: '#080808'
    };
    document.body.style.backgroundColor = colors[theme];
  }, [theme]);

  return (
    <div className="min-h-screen w-full" data-theme={theme}>
      <Shell 
        currentView={currentView} 
        setView={setCurrentView}
        currentTheme={theme}
        setTheme={setTheme}
      >
        {currentView === 'dashboard' && <Dashboard theme={theme} />}
        {currentView === 'debugger' && <RecDebugger theme={theme} />}
        {currentView === 'explorer' && <ContentExplorer theme={theme} />}
        {currentView === 'content-detail' && <ContentDetail theme={theme} />}
      </Shell>
    </div>
  );
}

export default App;
