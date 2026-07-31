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
  darkMode = false,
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
        className={`md:hidden fixed bottom-0 left-0 w-full z-50 px-4 pb-4 pt-2 flex justify-around items-center transition-colors duration-300 border-t ${
          darkMode
            ? 'bg-primary border-primary-fixed-dim/10 shadow-[0_-4px_20px_rgba(7,2,53,0.5)]'
            : 'bg-surface border-surface-variant/40 shadow-[0_-1px_3px_rgba(0,0,0,0.05)]'
        }`}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`nav-tab-mobile-${tab.id}`}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center px-4 py-1.5 transition-all rounded-full ${
                isActive
                  ? darkMode
                    ? 'bg-primary-container text-primary-fixed scale-95 shadow-md'
                    : 'bg-primary-container text-on-primary-container scale-95 shadow-sm'
                  : darkMode
                  ? 'text-primary-fixed-dim/60 hover:text-primary-fixed'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {tab.icon}
              <span className={`text-[12px] font-medium mt-0.5 ${isActive ? 'font-bold' : ''}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Desktop Top Header Navigation Bar */}
      <div
        id="desktop-top-nav"
        className="hidden md:flex fixed top-0 left-1/2 -translate-x-1/2 z-50 h-[72px] items-center gap-8"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`nav-tab-desktop-${tab.id}`}
              onClick={() => onTabChange(tab.id)}
              className={`text-base font-medium transition-colors py-1 flex items-center gap-2 border-b-2 ${
                isActive
                  ? darkMode
                    ? 'text-primary-fixed border-primary-fixed font-bold'
                    : 'text-primary border-primary font-bold'
                  : darkMode
                  ? 'text-primary-fixed-dim/60 border-transparent hover:text-primary-fixed'
                  : 'text-on-surface-variant border-transparent hover:text-primary'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
};
