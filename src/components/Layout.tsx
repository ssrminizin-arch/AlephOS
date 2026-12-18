import React, { Suspense, lazy, useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { PageHeader } from './PageHeader';
import { Footer as SaveStatusFooter } from './Footer';
import { ErrorToastContainer } from './ErrorToast';
import { PWAPrompts } from './PWAPrompts';
import { OfflineIndicator } from './OfflineIndicator';
import { NaturalLanguageBar } from './NaturalLanguageBar';
import { useSidebarStore } from '../stores/useSidebarStore';
import { useTerminalStore } from '../stores/useTerminalStore';
import { useProjectContextStore } from '../stores/useProjectContextStore';
import { useNotesStore } from '../stores/useNotesStore';
import { useGlobalShortcuts } from '../hooks/useGlobalShortcuts';
import { useShortcut } from '../hooks/useShortcut';
import { useSwipeNavigation } from '../hooks/useSwipeNavigation';
import { useCustomCSS } from '../hooks/useCustomCSS';
import { BottomNav } from './BottomNav';
import { isInputElement } from '../services/shortcuts';

// Lazy load heavy components to reduce initial bundle size
// AITerminal: 900KB+ of AI provider SDKs
const AITerminal = lazy(() => import('./AITerminal').then(m => ({ default: m.AITerminal })));
// CommandPalette: imports all stores for global search
const CommandPalette = lazy(() => import('./CommandPalette').then(m => ({ default: m.CommandPalette })));
// Modals: only needed when opened
const SupportModal = lazy(() => import('./SupportModal').then(m => ({ default: m.SupportModal })));
const AboutModal = lazy(() => import('./AboutModal').then(m => ({ default: m.AboutModal })));
const PrivacyModal = lazy(() => import('./PrivacyModal').then(m => ({ default: m.PrivacyModal })));
const OnboardingModal = lazy(() => import('./OnboardingModal').then(m => ({ default: m.OnboardingModal })));
const QuickAddModal = lazy(() => import('../widgets/Kanban/QuickAddModal').then(m => ({ default: m.QuickAddModal })));
const SmartTemplatePicker = lazy(() => import('./SmartTemplatePicker').then(m => ({ default: m.SmartTemplatePicker })));
const SmartTemplateBuilder = lazy(() => import('./SmartTemplateBuilder').then(m => ({ default: m.SmartTemplateBuilder })));

/**
 * Layout Component with Sidebar Navigation
 */
interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const { isCollapsed, toggleMobileMenu } = useSidebarStore();
  const { isOpen: isTerminalOpen, toggleTerminal, hasOpenedTerminal } = useTerminalStore();
  const toggleProjectDropdown = useProjectContextStore((s) => s.toggleDropdown);
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [supportModalTab, setSupportModalTab] = useState<'report' | 'help' | 'docs'>('report');
  const [showCommandPalette, setShowCommandPalette] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showOnboardingModal, setShowOnboardingModal] = useState(false);
  const [showQuickAddTask, setShowQuickAddTask] = useState(false);
  const [showSmartTemplatePicker, setShowSmartTemplatePicker] = useState(false);
  const [showSmartTemplateBuilder, setShowSmartTemplateBuilder] = useState(false);
  const [showNaturalLanguageBar, setShowNaturalLanguageBar] = useState(false);

  // Handler for opening support modal from command palette
  const handleOpenSupportModal = (tab: 'report' | 'help' | 'docs') => {
    setSupportModalTab(tab);
    setShowSupportModal(true);
    setShowCommandPalette(false);
  };

  // Handler for opening various modals from command palette
  const handleOpenModal = useCallback((modalId: string) => {
    setShowCommandPalette(false);
    switch (modalId) {
      case 'about':
        setShowAboutModal(true);
        break;
      case 'privacy':
        setShowPrivacyModal(true);
        break;
      case 'onboarding':
        setShowOnboardingModal(true);
        break;
      case 'support':
        setShowSupportModal(true);
        break;
      case 'quick-add':
        setShowQuickAddTask(true);
        break;
      default:
        break;
    }
  }, []);

  // Inject user custom CSS when enabled
  useCustomCSS();

  // Enable swipe-from-left-edge gesture to open sidebar on mobile
  useSwipeNavigation();

  // Initialize global keyboard shortcut listener
  // This single listener dispatches to all registered shortcuts
  useGlobalShortcuts();

  // Register global shortcuts using the new system
  useShortcut({
    id: 'open-command-palette',
    keys: ['mod', 'k'],
    label: 'Abrir menu de comandos',
    description: 'Busque notas e tarefas ou execute ações',
    handler: useCallback(() => setShowCommandPalette(true), []),
    priority: 100,
  });

  useShortcut({
    id: 'open-help-f1',
    keys: ['f1'],
    label: "Abrir ajuda",
    description: "Mostrar atalhos e documentação",
    handler: useCallback(() => setShowSupportModal(true), []),
    priority: 50,
  });

  useShortcut({
    id: 'open-help-slash',
    keys: ['mod', '/'],
    label: "Abrir ajuda",
    description: "Mostrar atalhos e documentação",
    handler: useCallback(() => setShowSupportModal(true), []),
    priority: 50,
  });

  useShortcut({
    id: 'toggle-project-context',
    keys: ['mod', 'shift', 'p'],
    label: "Alternar contexto do projeto",
    description: 'Abrir menu de contexto do projeto',
    handler: toggleProjectDropdown,
    priority: 50,
  });

  useShortcut({
    id: 'quick-add-task',
    keys: ['c'],
    label: "Adicionar tarefa rapidamente",
    description: 'Criar uma tarefa de qualquer página',
    handler: useCallback(() => setShowQuickAddTask(true), []),
    priority: 40,
  });

  // Navigation shortcuts: Ctrl+1-9 for pages
  useShortcut({
    id: 'nav-dashboard',
    keys: ['mod', '1'],
    label: "Ir para o painel",
    description: 'Ir para o painel',
    handler: useCallback(() => navigate('/'), [navigate]),
    priority: 30,
  });

  useShortcut({
    id: 'nav-today',
    keys: ['mod', '2'],
    label: "Ir para Hoje",
    description: 'Ir para Hoje',
    handler: useCallback(() => navigate('/today'), [navigate]),
    priority: 30,
  });

  useShortcut({
    id: 'nav-notes',
    keys: ['mod', '3'],
    label: "Ir para Notas",
    description: 'Ir para Notas',
    handler: useCallback(() => navigate('/notes'), [navigate]),
    priority: 30,
  });

  useShortcut({
    id: 'nav-tasks',
    keys: ['mod', '4'],
    label: "Ir para Tarefas",
    description: 'Ir para Tarefas',
    handler: useCallback(() => navigate('/tasks'), [navigate]),
    priority: 30,
  });

  useShortcut({
    id: 'nav-schedule',
    keys: ['mod', '5'],
    label: "Ir para Agenda",
    description: 'Ir para Agenda',
    handler: useCallback(() => navigate('/schedule'), [navigate]),
    priority: 30,
  });

  useShortcut({
    id: 'nav-create',
    keys: ['mod', '6'],
    label: "Ir para Criar",
    description: 'Ir para Criar',
    handler: useCallback(() => navigate('/create'), [navigate]),
    priority: 30,
  });

  useShortcut({
    id: 'nav-links',
    keys: ['mod', '7'],
    label: "Ir para Links",
    description: 'Ir para Biblioteca de links',
    handler: useCallback(() => navigate('/links'), [navigate]),
    priority: 30,
  });

  useShortcut({
    id: 'nav-settings',
    keys: ['mod', '8'],
    label: "Ir para Configurações",
    description: 'Ir para Configurações',
    handler: useCallback(() => navigate('/settings'), [navigate]),
    priority: 30,
  });

  // Quick create actions
  useShortcut({
    id: 'create-new-note',
    keys: ['mod', 'n'],
    label: "Nova nota",
    description: "Criar uma nota",
    handler: useCallback(() => {
      const { createNote, setActiveNote } = useNotesStore.getState();
      const note = createNote({ title: '', content: '', contentText: '', tags: [] });
      setActiveNote(note.id);
      navigate('/notes');
    }, [navigate]),
    priority: 45,
  });

  useShortcut({
    id: 'create-new-task',
    keys: ['mod', 't'],
    label: "Nova tarefa",
    description: 'Adicionar tarefa rapidamente',
    handler: useCallback(() => setShowQuickAddTask(true), []),
    priority: 45,
    allowInInput: false,
  });

  useShortcut({
    id: 'create-new-event',
    keys: ['mod', 'e'],
    label: 'Novo evento',
    description: 'Abrir calendário para criar evento',
    handler: useCallback(() => navigate('/schedule'), [navigate]),
    priority: 45,
  });

  useShortcut({
    id: 'toggle-ai-terminal',
    keys: ['mod', 'shift', 'a'],
    label: "Mostrar ou ocultar terminal com IA",
    description: 'Abrir ou fechar terminal com IA',
    handler: toggleTerminal,
    priority: 60,
  });

  useShortcut({
    id: 'open-smart-templates',
    keys: ['mod', 'shift', 't'],
    label: "Modelos de fluxo de trabalho",
    description: 'Abrir seleção de modelos',
    handler: useCallback(() => setShowSmartTemplatePicker(true), []),
    priority: 55,
  });

  useShortcut({
    id: 'toggle-sidebar',
    keys: ['mod', 'b'],
    label: "Mostrar ou ocultar barra lateral",
    description: "Mostrar ou ocultar a barra lateral",
    handler: useCallback(() => useSidebarStore.getState().toggleCollapse(), []),
    priority: 40,
  });

  useShortcut({
    id: 'open-natural-language-bar',
    keys: ['mod', 'shift', 'n'],
    label: 'Entrada em linguagem natural',
    description: 'Crie tarefas, eventos ou notas com linguagem natural',
    handler: useCallback(() => setShowNaturalLanguageBar(true), []),
    priority: 55,
  });

  // G-then-key sequence shortcuts (Linear-style navigation)
  const gKeyPendingRef = useRef(false);
  const gKeyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleGSequence = (e: KeyboardEvent) => {
      // Don't trigger in inputs
      if (isInputElement(e.target)) return;
      // Don't trigger with modifiers
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;

      const key = e.key.toLowerCase();

      if (gKeyPendingRef.current) {
        // Second key of G sequence
        gKeyPendingRef.current = false;
        if (gKeyTimeoutRef.current) {
          clearTimeout(gKeyTimeoutRef.current);
          gKeyTimeoutRef.current = null;
        }

        const routes: Record<string, string> = {
          d: '/',           // Dashboard
          t: '/tasks',      // Tasks
          n: '/notes',      // Notes
          h: '/tasks?tab=habits', // Habits
          c: '/schedule',   // Calendar/Schedule
          s: '/settings',   // Settings
          o: '/today',      // Today/Overview
          l: '/links',      // Links
          f: '/focus',      // Focus
        };

        if (routes[key]) {
          e.preventDefault();
          e.stopPropagation();
          navigate(routes[key]);
        }
        return;
      }

      if (key === 'g') {
        gKeyPendingRef.current = true;
        // Reset after timeout
        gKeyTimeoutRef.current = setTimeout(() => {
          gKeyPendingRef.current = false;
        }, 800);
      }
    };

    window.addEventListener('keydown', handleGSequence);
    return () => {
      window.removeEventListener('keydown', handleGSequence);
      if (gKeyTimeoutRef.current) clearTimeout(gKeyTimeoutRef.current);
    };
  }, [navigate]);

  return (
    <div className="app h-screen bg-surface-light dark:bg-surface-dark flex overflow-hidden">
      {/* Skip to main content link - visible on focus for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-1/2 focus:-translate-x-1/2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-accent-blue focus:text-white focus:rounded-button focus:shadow-lg"
      >
        Pular para o conteúdo principal
      </a>

      {/* Mobile hamburger button - hidden on small screens (BottomNav handles it) and on desktop (sidebar always visible) */}
      <button
        onClick={toggleMobileMenu}
        className="hidden md:block lg:hidden fixed top-4 left-4 z-50 p-2 min-w-[44px] min-h-[44px] rounded-button bg-surface-light dark:bg-surface-dark-elevated border border-border-light dark:border-border-dark shadow-lg transition-all duration-standard ease-smooth"
        aria-label="Mostrar ou ocultar menu"
      >
        <span className="text-xl" aria-hidden="true">{'\u2630'}</span>
      </button>

      <Sidebar />

      {/* Main content area with margin for sidebar */}
      <div
        className={`
          flex-1 flex flex-col transition-all duration-200 overflow-x-hidden overflow-y-hidden
          ${/* Mobile: no margin (sidebars are overlays) */ ''}
          ml-0 mr-0
          ${/* Desktop (md+): left margin for navigation sidebar */ ''}
          ${isCollapsed ? 'md:ml-[60px]' : 'md:ml-[210px]'}
          ${/* Desktop (lg+): right margin for AI terminal */ ''}
          ${isTerminalOpen ? 'lg:mr-[375px]' : 'lg:mr-0'}
        `}
      >
        {/* Sticky PageHeader - persists across page navigation */}
        <header className="sticky top-0 z-30 bg-surface-light dark:bg-surface-dark px-6 pt-6 pb-2">
          <PageHeader />
        </header>

        <main
          id="main-content"
          role="main"
          tabIndex={-1}
          className="flex-1 flex flex-col min-h-0 overflow-hidden focus:outline-none"
        >
          <div className="w-full h-full flex-1 flex flex-col min-h-0 px-4 md:px-6 pb-20 md:pb-4">
            {children}
          </div>
        </main>
      </div>

      {/* Bottom navigation bar for mobile (below md breakpoint) */}
      <BottomNav />

      {/* Save Status Footer (floating pill at bottom-center) */}
      <SaveStatusFooter />

      {/* AI Terminal Toggle Button (floating action button - right edge, below header) */}
      {!isTerminalOpen && (
        <button
          onClick={toggleTerminal}
          className="fixed top-24 right-4 w-10 h-10 rounded-full bg-gradient-to-r from-accent-blue to-accent-primary text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all z-40 flex items-center justify-center"
          title="Terminal com IA (Ctrl+Shift+A)"
          aria-label="Mostrar ou ocultar terminal com IA"
        >
          🤖
        </button>
      )}

      {/* AI Terminal Component (lazy loaded, deferred until first open) */}
      {/* hasOpenedTerminal tracks if terminal was ever opened - prevents ~100KB+ load until needed */}
      {(isTerminalOpen || hasOpenedTerminal) && (
        <Suspense fallback={null}>
          <AITerminal />
        </Suspense>
      )}

      {/* Error Toast Notifications */}
      <ErrorToastContainer />

      {/* Lazy-loaded modals - wrapped in Suspense for code splitting */}
      <Suspense fallback={null}>
        {/* Global Support Modal (F1 or Cmd+Ctrl+/) */}
        {showSupportModal && (
          <SupportModal
            isOpen={showSupportModal}
            onClose={() => setShowSupportModal(false)}
            initialTab={supportModalTab}
          />
        )}

        {/* About Modal */}
        {showAboutModal && (
          <AboutModal onClose={() => setShowAboutModal(false)} />
        )}

        {/* Privacy Modal */}
        {showPrivacyModal && (
          <PrivacyModal onClose={() => setShowPrivacyModal(false)} />
        )}

        {/* Onboarding Modal */}
        {showOnboardingModal && (
          <OnboardingModal
            isOpen={showOnboardingModal}
            onClose={() => setShowOnboardingModal(false)}
          />
        )}

        {/* Synapse - Neural Search (Cmd+K / Ctrl+K) */}
        {showCommandPalette && (
          <CommandPalette
            isOpen={showCommandPalette}
            onClose={() => setShowCommandPalette(false)}
            onOpenSupportModal={handleOpenSupportModal}
            onOpenModal={handleOpenModal}
          />
        )}

        {/* Quick Add Task Modal (C key shortcut) */}
        {showQuickAddTask && (
          <QuickAddModal
            isOpen={showQuickAddTask}
            onClose={() => setShowQuickAddTask(false)}
          />
        )}

        {/* Smart Template Picker (Ctrl+Shift+T) */}
        {showSmartTemplatePicker && (
          <SmartTemplatePicker
            isOpen={showSmartTemplatePicker}
            onClose={() => setShowSmartTemplatePicker(false)}
            onOpenBuilder={() => {
              setShowSmartTemplatePicker(false);
              setShowSmartTemplateBuilder(true);
            }}
          />
        )}

        {/* Smart Template Builder */}
        {showSmartTemplateBuilder && (
          <SmartTemplateBuilder
            isOpen={showSmartTemplateBuilder}
            onClose={() => setShowSmartTemplateBuilder(false)}
          />
        )}
      </Suspense>

      {/* Natural Language Bar (Ctrl+Shift+N) */}
      <NaturalLanguageBar
        isOpen={showNaturalLanguageBar}
        onClose={() => setShowNaturalLanguageBar(false)}
      />

      {/* PWA Install and Update Prompts */}
      <PWAPrompts />

      {/* Offline Indicator (shows when network is unavailable) */}
      <OfflineIndicator />
    </div>
  );
};
