import React from 'react';
import { HOTLINK_IMAGES } from '../data/mockData';
import { Sun, ShieldCheck, Home, Edit3, Sparkles, History, Activity, Moon, MessageSquareQuote } from 'lucide-react';
import { UserIdentity, TabType } from '../types';

interface HeaderProps {
  userIdentity?: UserIdentity;
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  onOpenInsights: () => void;
  onOpenMorningChoice: () => void;
  onOpenIdentitySetup: () => void;
  onOpenSelfWorthNote: () => void;
  onOpenSomaticModal?: () => void;
  onOpenABCDEModal?: () => void;
  darkMode?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  userIdentity,
  activeTab,
  onTabChange,
  onOpenInsights,
  onOpenMorningChoice,
  onOpenIdentitySetup,
  onOpenSelfWorthNote,
  onOpenSomaticModal,
  onOpenABCDEModal,
}) => {
  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: '홈', icon: <Home className="w-4 h-4" /> },
    { id: 'studio', label: '스튜디오', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'notes', label: '리프레이밍', icon: <Edit3 className="w-4 h-4" /> },
    { id: 'timeline', label: '타임라인', icon: <History className="w-4 h-4" /> },
    { id: 'tracker', label: '트래커', icon: <Activity className="w-4 h-4" /> },
    { id: 'meditation', label: '명상', icon: <Moon className="w-4 h-4" /> },
  ];

  return (
    <header
      id="header-topbar"
      className="fixed top-0 w-full z-40 bg-paper border-b border-outline"
    >
      <div className="flex justify-between items-center w-full px-4 md:px-8 max-w-7xl mx-auto py-2 h-[72px] gap-4">

        {/* Left: Logo */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            id="profile-avatar-button"
            onClick={onOpenMorningChoice}
            title="오늘의 확언 (Morning Choice) 보기"
            className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0 cursor-pointer relative group transition-all duration-300 border border-outline"
          >
            <img
              src={HOTLINK_IMAGES.avatar1}
              alt="User Profile"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-ink-container opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Sun className="w-4 h-4 text-status-on" />
            </div>
          </button>

          <div>
            <h1
              id="app-title"
              className="font-bold tracking-tight text-base md:text-lg leading-tight text-ink font-serif"
            >
              My Choice
            </h1>
            {userIdentity?.coreValues && userIdentity.coreValues.length > 0 && (
              <button
                onClick={onOpenIdentitySetup}
                className="text-[10px] font-medium hover:opacity-100 flex items-center gap-1 opacity-70 transition-opacity text-ink-soft"
              >
                <ShieldCheck className="w-3 h-3 text-status-on shrink-0" />
                <span className="hidden sm:inline truncate max-w-[120px]">{userIdentity.coreValues.join(' · ')}</span>
              </button>
            )}
          </div>
        </div>

        {/* Center: Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-paper-container border border-outline-variant">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className="text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-all duration-300 cursor-pointer"
                style={isActive ? {
                  background: 'var(--color-ink)',
                  color: 'var(--color-paper)',
                  border: '1px solid var(--color-ink)',
                } : {
                  color: 'var(--color-ink-soft)',
                  border: '1px solid transparent',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-ink)';
                    (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-paper-deep)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-ink-soft)';
                    (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                  }
                }}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}

          {onOpenABCDEModal && (
            <button
              onClick={onOpenABCDEModal}
              title="ABCDE 부정적 스토리 해체 & AI 반박 일기"
              className="text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-all duration-300 cursor-pointer"
              style={{
                color: 'var(--color-ink-soft)',
                border: '1px solid transparent',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-ink)';
                (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-paper-deep)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-ink-soft)';
                (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
              }}
            >
              <MessageSquareQuote className="w-4 h-4" />
              <span>AI 반박</span>
            </button>
          )}
        </nav>

        {/* Right Area (Clean) */}
        <div className="hidden lg:block w-9 shrink-0" aria-hidden="true" />
      </div>
    </header>
  );
};
