import React from 'react';
import { TabType } from '../types';
import { Home, Edit3, Sparkles, History, Activity, Moon } from 'lucide-react';

interface BottomNavProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  darkMode?: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onTabChange,
}) => {
  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: '홈', icon: <Home className="w-5 h-5" /> },
    { id: 'studio', label: '스튜디오', icon: <Sparkles className="w-5 h-5" /> },
    { id: 'notes', label: '리프레이밍', icon: <Edit3 className="w-5 h-5" /> },
    { id: 'timeline', label: '타임라인', icon: <History className="w-5 h-5" /> },
    { id: 'tracker', label: '트래커', icon: <Activity className="w-5 h-5" /> },
    { id: 'meditation', label: '명상', icon: <Moon className="w-5 h-5" /> },
  ];

  return (
    <>
      {/* Mobile Bottom Navigation Bar */}
      <nav
        id="mobile-bottom-nav"
        className="lg:hidden fixed bottom-0 left-0 w-full z-50 bg-paper border-t border-outline"
        style={{
          padding: '10px 16px 16px',
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
        }}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`nav-tab-mobile-${tab.id}`}
              onClick={() => onTabChange(tab.id)}
              className="flex flex-col items-center justify-center px-3 py-1.5 rounded-2xl transition-all duration-300"
              style={isActive ? {
                background: 'var(--color-ink)',
                color: 'var(--color-paper)',
                border: '1px solid var(--color-ink)',
              } : {
                background: 'transparent',
                border: '1px solid transparent',
                color: 'var(--color-ink-soft)',
              }}
            >
              {tab.icon}
              <span className={`text-[10px] mt-0.5 ${isActive ? 'font-bold' : 'font-medium'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
