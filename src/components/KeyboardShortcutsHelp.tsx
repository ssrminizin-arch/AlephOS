import React from 'react';
import { Modal } from './Modal';

interface KeyboardShortcutsHelpProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Keyboard Shortcuts Help Modal
 * Shows all available keyboard shortcuts organized by category
 */
export const KeyboardShortcutsHelp: React.FC<KeyboardShortcutsHelpProps> = ({
  isOpen,
  onClose,
}) => {
  const shortcuts = [
    {
      category: 'Global',
      items: [
        { keys: ['Ctrl+K'], description: 'Open Synapse (command palette)' },
        { keys: ['F1'], description: 'Open help & support' },
        { keys: ['Ctrl+/'], description: "Abrir ajuda" },
        { keys: ['Ctrl+B'], description: "Mostrar ou ocultar barra lateral" },
        { keys: ['Ctrl+Shift+A'], description: "Mostrar ou ocultar terminal com IA" },
        { keys: ['Ctrl+Shift+P'], description: "Alternar contexto do projeto" },
        { keys: ['Esc'], description: 'Close modal / clear selection' },
      ],
    },
    {
      category: 'Navigation (Ctrl+Number)',
      items: [
        { keys: ['Ctrl+1'], description: "Painel" },
        { keys: ['Ctrl+2'], description: "Hoje" },
        { keys: ['Ctrl+3'], description: "Notas" },
        { keys: ['Ctrl+4'], description: "Tarefas" },
        { keys: ['Ctrl+5'], description: "Agenda" },
        { keys: ['Ctrl+6'], description: 'Create (Docs)' },
        { keys: ['Ctrl+7'], description: "Biblioteca de links" },
        { keys: ['Ctrl+8'], description: "Configurações" },
      ],
    },
    {
      category: 'Go To (G then key)',
      items: [
        { keys: ['G', 'D'], description: "Ir para o painel" },
        { keys: ['G', 'T'], description: "Ir para Tarefas" },
        { keys: ['G', 'N'], description: "Ir para Notas" },
        { keys: ['G', 'H'], description: "Ir para Hábitos" },
        { keys: ['G', 'C'], description: "Ir para o Calendário" },
        { keys: ['G', 'S'], description: "Ir para Configurações" },
        { keys: ['G', 'O'], description: "Ir para Hoje" },
        { keys: ['G', 'L'], description: "Ir para Links" },
        { keys: ['G', 'F'], description: "Ir para Foco" },
      ],
    },
    {
      category: 'Quick Create',
      items: [
        { keys: ['C'], description: "Adicionar tarefa rapidamente" },
        { keys: ['Ctrl+N'], description: "Nova nota" },
        { keys: ['Ctrl+T'], description: "Nova tarefa" },
        { keys: ['Ctrl+E'], description: 'New event (go to calendar)' },
        { keys: ['Ctrl+Shift+T'], description: "Modelos de fluxo de trabalho" },
      ],
    },
    {
      category: 'Kanban Board',
      items: [
        { keys: ['J'], description: 'Move down to next task' },
        { keys: ['K'], description: 'Move up to previous task' },
        { keys: ['H'], description: 'Move left to previous column' },
        { keys: ['L'], description: 'Move right to next column' },
        { keys: ['N'], description: 'Create new task in current column' },
        { keys: ['E'], description: 'Edit selected task' },
        { keys: ['D'], description: 'Delete selected task' },
      ],
    },
    {
      category: 'Notes Editor',
      items: [
        { keys: ['Ctrl+D'], description: 'Create daily note' },
        { keys: ['Ctrl+Shift+E'], description: "Exportar notas" },
        { keys: ['Ctrl+B'], description: "Texto em negrito" },
        { keys: ['Ctrl+I'], description: "Texto em itálico" },
        { keys: ['Ctrl+U'], description: "Sublinhar texto" },
        { keys: ['/'], description: 'Open slash commands' },
        { keys: ['[['], description: 'Insert wiki link' },
      ],
    },
    {
      category: 'Synapse (Command Palette)',
      items: [
        { keys: ['>'], description: 'Enter command mode' },
        { keys: ['?'], description: 'Enter help mode' },
        { keys: ['/'], description: 'Enter navigation mode' },
        { keys: ['tag:name'], description: 'Filter by tag' },
        { keys: ['date:today'], description: 'Filter by date' },
      ],
    },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Atalhos de teclado">
      <div className="space-y-5 max-h-[60vh] overflow-y-auto pr-1">
        {shortcuts.map((section) => (
          <div key={section.category}>
            <h4 className="text-sm font-semibold text-accent-blue mb-2 uppercase tracking-wide">
              {section.category}
            </h4>
            <div className="space-y-1">
              {section.items.map((shortcut, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-1.5 border-b border-border-light dark:border-border-dark last:border-0"
                >
                  <span className="text-sm text-text-light-primary dark:text-text-dark-primary">
                    {shortcut.description}
                  </span>
                  <div className="flex gap-1 flex-shrink-0">
                    {shortcut.keys.map((key, keyIndex) => (
                      <kbd
                        key={keyIndex}
                        className="px-2 py-1 text-xs font-mono font-semibold bg-surface-light-elevated dark:bg-surface-dark-elevated text-text-light-primary dark:text-text-dark-primary rounded-button border border-border-light dark:border-border-dark shadow-sm"
                      >
                        {key}
                      </kbd>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="pt-3 border-t border-border-light dark:border-border-dark">
          <p className="text-xs text-text-light-secondary dark:text-text-dark-secondary">
            Tip: Single-key shortcuts (C, G, J, K, H, L) only work when not typing in an input field. On Mac, use Cmd instead of Ctrl.
          </p>
        </div>
      </div>
    </Modal>
  );
};
