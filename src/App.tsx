import { useCallback, useEffect, useState } from 'react';
import { CircuitTraceBackground } from './components/CircuitTraceBackground';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { DeepDiveSection } from './components/DeepDiveSection';
import { DocsAndFooterSection } from './components/DocsAndFooterSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { NotesSection } from './components/NotesSection';
import { ShowcaseSection } from './components/ShowcaseSection';
import { VelaUmaFlagshipSection } from './components/VelaUmaFlagshipSection';
import type { DeepDiveTab } from './data/portfolioData';
import type { SearchItem } from './utils/portfolio';

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeDeepDiveTab, setActiveDeepDiveTab] =
    useState<DeepDiveTab['id']>('uma');
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);

  const scrollToElement = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleNavigateAction = useCallback(
    (action: SearchItem['action']) => {
      if (action.type === 'section') {
        scrollToElement(action.targetId);
      } else if (action.type === 'deepDive') {
        setActiveDeepDiveTab(action.tabId);
        scrollToElement('architecture');
      } else if (action.type === 'project') {
        scrollToElement(`project-${action.projectId}`);
      } else if (action.type === 'note') {
        setActiveNoteId(action.noteId);
        scrollToElement('research');
      }
    },
    [scrollToElement]
  );

  // Global "/" and "Ctrl+K" / "Cmd+K" command-palette shortcut
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInputFocused =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }

      if (e.key === '/' && !isInputFocused && !searchOpen && !activeNoteId) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [searchOpen, activeNoteId]);

  return (
    <div
      id="top"
      className="relative min-h-screen bg-[#0a0a0a] text-[#e6e6ea] overflow-x-clip"
    >
      <CircuitTraceBackground />

      <Navbar onOpenSearch={() => setSearchOpen(true)} />

      <main className="relative z-10">
        <HeroSection
          onExploreProjects={() => scrollToElement('projects')}
          onJumpToVelaUma={() => scrollToElement('velauma')}
        />

        <ShowcaseSection
          onJumpToVelaUma={() => scrollToElement('velauma')}
        />

        <VelaUmaFlagshipSection />

        <DeepDiveSection
          activeTabId={activeDeepDiveTab}
          onSelectTab={setActiveDeepDiveTab}
        />

        <NotesSection
          activeNoteId={activeNoteId}
          onOpenNote={setActiveNoteId}
          onCloseNote={() => setActiveNoteId(null)}
        />

        <DocsAndFooterSection
          onNavigateAction={handleNavigateAction}
          onOpenSearch={() => setSearchOpen(true)}
        />
      </main>

      <CommandPaletteModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectAction={handleNavigateAction}
      />
    </div>
  );
}
