'use client';

import { useState } from 'react';
import { TabType, ChoiceEntry, ReframingNote, UserStats, UserIdentity, WhatIHaveVsAmItem, AffirmationStory, ValueConflict, SomaticActionRoutine, ABCDEJournalNote } from './types';
import { INITIAL_CHOICES, INITIAL_REFRAMINGS, INITIAL_USER_STATS, INITIAL_USER_IDENTITY, INITIAL_WHAT_I_HAVE_VS_AM, INITIAL_AFFIRMATION_STORIES, INITIAL_SOMATIC_ROUTINES, INITIAL_ABCDE_NOTES } from './data/mockData';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HomeView } from './components/HomeView';
import { TrackerView } from './components/TrackerView';
import { ReframingView } from './components/ReframingView';
import { MeditationView } from './components/MeditationView';
import { MorningChoiceOverlay } from './components/MorningChoiceOverlay';
import { AddChoiceModal } from './components/AddChoiceModal';
import { InsightsModal } from './components/InsightsModal';
import { IdentitySetupModal } from './components/IdentitySetupModal';
import { SelfWorthNoteModal } from './components/SelfWorthNoteModal';
import { AffirmationStudioView } from './components/AffirmationStudioView';
import { GrowthTimelineView } from './components/GrowthTimelineView';
import { ValueConflictClinicModal } from './components/ValueConflictClinicModal';
import { SomaticActionModal } from './components/SomaticActionModal';
import { ABCDEStoryJournalModal } from './components/ABCDEStoryJournalModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [showMorningOverlay, setShowMorningOverlay] = useState<boolean>(false);
  const [showInsightsModal, setShowInsightsModal] = useState<boolean>(false);
  const [showAddChoiceModal, setShowAddChoiceModal] = useState<boolean>(false);
  const [showIdentitySetupModal, setShowIdentitySetupModal] = useState<boolean>(false);
  const [showSelfWorthNoteModal, setShowSelfWorthNoteModal] = useState<boolean>(false);
  const [showValueConflictModal, setShowValueConflictModal] = useState<boolean>(false);
  const [showSomaticModal, setShowSomaticModal] = useState<boolean>(false);
  const [showABCDEModal, setShowABCDEModal] = useState<boolean>(false);

  const [userIdentity, setUserIdentity] = useState<UserIdentity>(INITIAL_USER_IDENTITY);
  const [whatIHaveVsAmItems, setWhatIHaveVsAmItems] = useState<WhatIHaveVsAmItem[]>(INITIAL_WHAT_I_HAVE_VS_AM);
  const [affirmationStories, setAffirmationStories] = useState<AffirmationStory[]>(INITIAL_AFFIRMATION_STORIES);
  const [somaticRoutines, setSomaticRoutines] = useState<SomaticActionRoutine[]>(INITIAL_SOMATIC_ROUTINES);
  const [abcdeNotes, setAbcdeNotes] = useState<ABCDEJournalNote[]>(INITIAL_ABCDE_NOTES);
  const [choices, setChoices] = useState<ChoiceEntry[]>(INITIAL_CHOICES);
  const [reframings, setReframings] = useState<ReframingNote[]>(INITIAL_REFRAMINGS);
  const [stats, setStats] = useState<UserStats>(INITIAL_USER_STATS);
  const [isLoadingInsight, setIsLoadingInsight] = useState<boolean>(false);

  const handleAddChoice = (newEntry: ChoiceEntry) => {
    setChoices([newEntry, ...choices]);
    setStats((prev) => ({
      ...prev,
      choicesCount: prev.choicesCount + 1,
      autonomyIndex: Math.min(100, prev.autonomyIndex + 2),
    }));
  };

  const handleSaveReframing = (newNote: ReframingNote) => {
    setReframings([newNote, ...reframings]);
    setStats((prev) => ({
      ...prev,
      reframingCount: prev.reframingCount + 1,
      autonomyIndex: Math.min(100, prev.autonomyIndex + 3),
    }));
  };

  const handleSaveAffirmationStory = (newStory: AffirmationStory) => {
    setAffirmationStories([newStory, ...affirmationStories]);
    setStats((prev) => ({
      ...prev,
      autonomyIndex: Math.min(100, prev.autonomyIndex + 4),
    }));
  };

  const handleAddSelfWorthItem = (newItem: WhatIHaveVsAmItem) => {
    setWhatIHaveVsAmItems([newItem, ...whatIHaveVsAmItems]);
    setStats((prev) => ({
      ...prev,
      autonomyIndex: Math.min(100, prev.autonomyIndex + 2),
    }));
  };

  const handleAddSomaticRoutine = (newRoutine: SomaticActionRoutine) => {
    setSomaticRoutines([newRoutine, ...somaticRoutines]);
    setStats((prev) => ({
      ...prev,
      autonomyIndex: Math.min(100, prev.autonomyIndex + 3),
    }));
  };

  const handleAddABCDEJournalNote = (newNote: ABCDEJournalNote) => {
    setAbcdeNotes([newNote, ...abcdeNotes]);
    setStats((prev) => ({
      ...prev,
      autonomyIndex: Math.min(100, prev.autonomyIndex + 4),
    }));
  };

  const handleFetchNewInsight = async () => {
    setIsLoadingInsight(true);
    try {
      const res = await fetch('/api/insight', { method: 'POST' });
      if (res.ok) {
        // AI insight triggered
      }
    } finally {
      setIsLoadingInsight(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background text-on-background pt-[72px] pb-[88px] md:pb-0 relative">
      {/* Top Header */}
      <Header
        userIdentity={userIdentity}
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
        darkMode={false}
        onOpenInsights={() => setShowInsightsModal(true)}
        onOpenMorningChoice={() => setShowMorningOverlay(true)}
        onOpenIdentitySetup={() => setShowIdentitySetupModal(false)}
        onOpenSelfWorthNote={() => setShowSelfWorthNoteModal(true)}
        onOpenSomaticModal={() => setShowSomaticModal(true)}
        onOpenABCDEModal={() => setShowABCDEModal(true)}
      />

      {/* Main View Navigation Content */}
      <main className="flex-grow flex flex-col w-full">
        {activeTab === 'home' && (
          <HomeView
            stats={stats}
            userIdentity={userIdentity}
            onStartEmergencyReframing={() => setActiveTab('notes')}
            onOpenIdentitySetup={() => setShowIdentitySetupModal(true)}
            onOpenSelfWorthNote={() => setShowSelfWorthNoteModal(true)}
            onOpenABCDEModal={() => setShowABCDEModal(true)}
            onFetchNewInsight={handleFetchNewInsight}
            isLoadingInsight={isLoadingInsight}
          />
        )}
        {activeTab === 'studio' && (
          <AffirmationStudioView
            onSaveStory={handleSaveAffirmationStory}
            onOpenClinic={() => setShowValueConflictModal(true)}
          />
        )}
        {activeTab === 'notes' && (
          <ReframingView
            savedReframings={reframings}
            onSaveReframing={handleSaveReframing}
            onOpenABCDEModal={() => setShowABCDEModal(true)}
          />
        )}
        {activeTab === 'timeline' && (
          <GrowthTimelineView stories={affirmationStories} />
        )}
        {activeTab === 'tracker' && (
          <TrackerView
            choices={choices}
            onOpenAddModal={() => setShowAddChoiceModal(true)}
          />
        )}
        {activeTab === 'meditation' && <MeditationView />}
      </main>

      {/* Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
        darkMode={false}
      />

      {/* Identity Setup Modal */}
      {showIdentitySetupModal && (
        <IdentitySetupModal
          currentIdentity={userIdentity}
          onSave={(updated) => setUserIdentity(updated)}
          onClose={() => setShowIdentitySetupModal(false)}
        />
      )}

      {/* Value Conflict Clinic Modal */}
      {showValueConflictModal && (
        <ValueConflictClinicModal
          onSaveConflict={() => {}}
          onClose={() => setShowValueConflictModal(false)}
        />
      )}

      {/* What I Have vs What I Am Self-Worth Note Modal */}
      {showSelfWorthNoteModal && (
        <SelfWorthNoteModal
          items={whatIHaveVsAmItems}
          onAddItem={handleAddSelfWorthItem}
          onClose={() => setShowSelfWorthNoteModal(false)}
        />
      )}

      {/* Somatic Action Routine Builder Modal */}
      <SomaticActionModal
        isOpen={showSomaticModal}
        onClose={() => setShowSomaticModal(false)}
        routines={somaticRoutines}
        onAddRoutine={handleAddSomaticRoutine}
      />

      {/* ABCDE Story Journal Modal */}
      <ABCDEStoryJournalModal
        isOpen={showABCDEModal}
        onClose={() => setShowABCDEModal(false)}
        notes={abcdeNotes}
        onAddNote={handleAddABCDEJournalNote}
      />

      {/* Morning Choice Affirmation Overlay */}
      {showMorningOverlay && (
        <MorningChoiceOverlay onClose={() => setShowMorningOverlay(false)} />
      )}

      {/* Add Choice Modal */}
      {showAddChoiceModal && (
        <AddChoiceModal
          onClose={() => setShowAddChoiceModal(false)}
          onAdd={handleAddChoice}
        />
      )}

      {/* Insights Statistics Modal */}
      {showInsightsModal && (
        <InsightsModal
          stats={stats}
          onClose={() => setShowInsightsModal(false)}
        />
      )}
    </div>
  );
}
