/**
 * BackupOnboardingModal Component
 *
 * First-time onboarding modal for backup setup
 * - Step 1: Why Backup?
 * - Step 2: Choose Cloud Provider
 * - Step 3: Platform-Specific Instructions
 * - Step 4: Folder Picker (FSA API)
 * - Step 5: Reminder Preferences
 */

import { useState } from 'react';
import { Modal } from './Modal';
import { useThemeStore } from '../stores/useThemeStore';
import { autoSaveManager } from '../services/autoSave';
import { requestAutoSaveDirectory } from '../services/brainBackup';

interface BackupOnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type CloudProvider = 'icloud' | 'google-drive' | 'onedrive' | 'proton-drive' | 'dropbox' | 'none';
type Platform = 'windows' | 'macos';
type ReminderPreference = 'every-session' | 'in-7-days' | 'monthly' | 'never';

export function BackupOnboardingModal({ isOpen, onClose }: BackupOnboardingModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedProvider, setSelectedProvider] = useState<CloudProvider | null>(null);
  const [platform, setPlatform] = useState<Platform>(() => {
    // Detect platform
    const userAgent = navigator.userAgent.toLowerCase();
    return userAgent.includes('mac') ? 'macos' : 'windows';
  });
  const [reminderPreference, setReminderPreference] = useState<ReminderPreference>('every-session');
  const [isSelecting, setIsSelecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateBackupPreferences = useThemeStore((state) => state.updateBackupPreferences);

  const totalSteps = 5;

  /**
   * Handle folder selection (Step 4)
   */
  const handleSelectFolder = async () => {
    setIsSelecting(true);
    setError(null);

    try {
      const dirHandle = await requestAutoSaveDirectory();

      // Update preferences
      updateBackupPreferences({
        hasBackupFolder: true,
        backupFolderPath: dirHandle.name,
        autoSaveEnabled: true,
      });

      // Enable auto-save
      await autoSaveManager.enableLocal(dirHandle);

      // Move to next step
      setCurrentStep(5);
    } catch (err) {
      if ((err as Error).name === 'AbortError') {
        setError('Folder selection cancelled. Please select a folder to continue.');
      } else {
        setError(`Error: ${(err as Error).message}`);
      }
    } finally {
      setIsSelecting(false);
    }
  };

  /**
   * Handle reminder preference save (Step 5)
   */
  const handleSaveReminder = () => {
    let nextReminderDate: string | null = null;

    if (reminderPreference === 'in-7-days') {
      nextReminderDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
    } else if (reminderPreference === 'monthly') {
      // 1st of next month
      const now = new Date();
      nextReminderDate = new Date(now.getFullYear(), now.getMonth() + 1, 1).toISOString();
    }

    updateBackupPreferences({
      reminderPreference,
      nextReminderDate,
    });

    onClose();
  };

  /**
   * Cloud provider instructions
   */
  const getInstructions = (provider: CloudProvider, platform: Platform) => {
    const instructions: Record<CloudProvider, Record<Platform, { title: string; steps: string[] }>> = {
      icloud: {
        windows: {
          title: 'iCloud Drive (Windows)',
          steps: [
            'Install iCloud for Windows from the Microsoft Store',
            'Sign in with your Apple ID',
            'Enable "iCloud Drive" in iCloud settings',
            'Open File Explorer and navigate to iCloud Drive',
            'Create a folder named "AlephOS Backups" (or any name you prefer)',
            'In the next step, select this folder when prompted',
          ],
        },
        macos: {
          title: 'iCloud Drive (macOS)',
          steps: [
            'Open System Settings → Apple ID → iCloud',
            'Enable "iCloud Drive"',
            'Open Finder and navigate to iCloud Drive (in sidebar)',
            'Create a folder named "AlephOS Backups" (or any name you prefer)',
            'In the next step, select this folder when prompted',
          ],
        },
      },
      'google-drive': {
        windows: {
          title: 'Google Drive (Windows)',
          steps: [
            'Install Google Drive for Desktop from google.com/drive/download',
            'Sign in with your Google account',
            'Open File Explorer and navigate to Google Drive (G: drive)',
            'Create a folder named "AlephOS Backups" (or any name you prefer)',
            'In the next step, select this folder when prompted',
          ],
        },
        macos: {
          title: 'Google Drive (macOS)',
          steps: [
            'Install Google Drive for Desktop from google.com/drive/download',
            'Sign in with your Google account',
            'Open Finder and navigate to Google Drive',
            'Create a folder named "AlephOS Backups" (or any name you prefer)',
            'In the next step, select this folder when prompted',
          ],
        },
      },
      onedrive: {
        windows: {
          title: 'OneDrive (Windows)',
          steps: [
            'OneDrive is pre-installed on Windows 10/11',
            'Sign in with your Microsoft account (if not already signed in)',
            'Open File Explorer and navigate to OneDrive',
            'Create a folder named "AlephOS Backups" (or any name you prefer)',
            'In the next step, select this folder when prompted',
          ],
        },
        macos: {
          title: 'OneDrive (macOS)',
          steps: [
            'Install OneDrive from the Mac App Store',
            'Sign in with your Microsoft account',
            'Open Finder and navigate to OneDrive',
            'Create a folder named "AlephOS Backups" (or any name you prefer)',
            'In the next step, select this folder when prompted',
          ],
        },
      },
      'proton-drive': {
        windows: {
          title: 'Proton Drive (Windows)',
          steps: [
            'Install Proton Drive desktop app from proton.me/drive',
            'Sign in with your Proton account',
            'Open File Explorer and navigate to Proton Drive folder',
            'Create a folder named "AlephOS Backups" (or any name you prefer)',
            'In the next step, select this folder when prompted',
          ],
        },
        macos: {
          title: 'Proton Drive (macOS)',
          steps: [
            'Install Proton Drive desktop app from proton.me/drive',
            'Sign in with your Proton account',
            'Open Finder and navigate to Proton Drive folder',
            'Create a folder named "AlephOS Backups" (or any name you prefer)',
            'In the next step, select this folder when prompted',
          ],
        },
      },
      dropbox: {
        windows: {
          title: 'Dropbox (Windows)',
          steps: [
            'Install Dropbox desktop app from dropbox.com/install',
            'Sign in with your Dropbox account',
            'Open File Explorer and navigate to Dropbox folder',
            'Create a folder named "AlephOS Backups" (or any name you prefer)',
            'In the next step, select this folder when prompted',
          ],
        },
        macos: {
          title: 'Dropbox (macOS)',
          steps: [
            'Install Dropbox desktop app from dropbox.com/install',
            'Sign in with your Dropbox account',
            'Open Finder and navigate to Dropbox folder',
            'Create a folder named "AlephOS Backups" (or any name you prefer)',
            'In the next step, select this folder when prompted',
          ],
        },
      },
      none: {
        windows: { title: '', steps: [] },
        macos: { title: '', steps: [] },
      },
    };

    return instructions[provider][platform];
  };

  /**
   * Render current step
   */
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-3">
            <div className="text-center mb-4">
              <span className="text-5xl">💾</span>
            </div>

            <h2 className="text-lg font-semibold text-text-light-primary dark:text-text-dark-primary text-center">
              Por que fazer backup?
            </h2>

            <div className="space-y-2 text-xs text-text-light-secondary dark:text-text-dark-secondary">
              <p>
                <strong className="text-text-light-primary dark:text-text-dark-primary">
                  Seus dados ficam salvos no navegador.
                </strong>{' '}
                Seus dados podem ser perdidos se:
              </p>

              <ul className="list-disc list-inside space-y-1 ml-3">
                <li>os dados do navegador forem apagados;</li>
                <li>o computador falhar, for perdido ou roubado;</li>
                <li>você mudar de navegador ou dispositivo;</li>
                <li>o armazenamento do navegador for corrompido.</li>
              </ul>

              <p className="pt-2">
                <strong className="text-text-light-primary dark:text-text-dark-primary">
                  O backup em uma pasta sincronizada ajuda a proteger seus arquivos.
                </strong>
              </p>

              <div className="bg-status-success/10 border border-status-success rounded-button p-3 mt-3">
                <p className="text-xs text-status-success font-medium">
                  Backups automáticos a cada 30 segundos
                  <br />
                  Sincronização entre dispositivos
                  <br />
                  Pasta de backup escolhida por você
                  <br />
                  Opção de restaurar os dados
                </p>
              </div>
            </div>

            <div className="flex gap-2 pt-3">
              <button
                onClick={onClose}
                className="flex-1 px-3 py-2 bg-surface-light-elevated dark:bg-surface-dark-elevated hover:bg-border-light dark:hover:bg-border-dark text-text-light-primary dark:text-text-dark-primary rounded-button text-sm font-medium transition-all duration-standard ease-smooth border border-border-light dark:border-border-dark"
              >
                Pular por enquanto
              </button>
              <button
                onClick={() => setCurrentStep(2)}
                className="flex-1 px-3 py-2 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-button text-sm font-medium transition-all duration-standard ease-smooth"
              >
                Continuar
              </button>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-text-light-primary dark:text-text-dark-primary">
              Escolha o serviço de armazenamento
            </h2>

            <p className="text-xs text-text-light-secondary dark:text-text-dark-secondary">
              Selecione o serviço de armazenamento em nuvem que usa ou deseja usar:
            </p>

            <div className="grid grid-cols-1 gap-2">
              {[
                { id: 'icloud', name: 'iCloud Drive', icon: '☁️', description: 'Apple (5 GB grátis)' },
                { id: 'google-drive', name: 'Google Drive', icon: '📁', description: 'Google (15 GB grátis)' },
                { id: 'onedrive', name: 'OneDrive', icon: '☁️', description: 'Microsoft (5 GB grátis)' },
                { id: 'proton-drive', name: 'Proton Drive', icon: '🔒', description: 'Proton (1 GB grátis, criptografado)' },
                { id: 'dropbox', name: 'Dropbox', icon: '📦', description: 'Dropbox (2 GB grátis)' },
              ].map((provider) => (
                <button
                  key={provider.id}
                  onClick={() => setSelectedProvider(provider.id as CloudProvider)}
                  className={`p-3 rounded-button border-2 transition-all text-left ${
                    selectedProvider === provider.id
                      ? 'border-accent-blue bg-accent-blue/10'
                      : 'border-border-light dark:border-border-dark hover:border-accent-blue/50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{provider.icon}</span>
                    <div>
                      <div className="text-sm font-medium text-text-light-primary dark:text-text-dark-primary">
                        {provider.name}
                      </div>
                      <div className="text-[10px] text-text-light-secondary dark:text-text-dark-secondary">
                        {provider.description}
                      </div>
                    </div>
                  </div>
                </button>
              ))}

              <button
                onClick={() => setSelectedProvider('none')}
                className={`p-3 rounded-button border-2 transition-all text-left ${
                  selectedProvider === 'none'
                    ? 'border-accent-blue bg-accent-blue/10'
                    : 'border-border-light dark:border-border-dark hover:border-accent-blue/50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">❓</span>
                  <div>
                    <div className="text-sm font-medium text-text-light-primary dark:text-text-dark-primary">
                      Não tenho conta
                    </div>
                    <div className="text-[10px] text-text-light-secondary dark:text-text-dark-secondary">
                      Ver opções gratuitas
                    </div>
                  </div>
                </div>
              </button>
            </div>

            <div className="flex gap-2 pt-3">
              <button
                onClick={() => setCurrentStep(1)}
                className="flex-1 px-3 py-2 bg-surface-light-elevated dark:bg-surface-dark-elevated hover:bg-border-light dark:hover:bg-border-dark text-text-light-primary dark:text-text-dark-primary rounded-button text-sm font-medium transition-all duration-standard ease-smooth border border-border-light dark:border-border-dark"
              >
                Voltar
              </button>
              <button
                onClick={() => setCurrentStep(selectedProvider === 'none' ? 2.5 : 3)}
                disabled={!selectedProvider}
                className="flex-1 px-3 py-2 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-button text-sm font-medium transition-all duration-standard ease-smooth disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continuar
              </button>
            </div>
          </div>
        );

      case 2.5: {
        // Free provider recommendations
        return (
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-text-light-primary dark:text-text-dark-primary">
              Opções gratuitas de armazenamento em nuvem
            </h2>

            <p className="text-xs text-text-light-secondary dark:text-text-dark-secondary">
              Você pode usar um dos serviços abaixo:
            </p>

            <div className="space-y-2">
              {[
                {
                  name: 'Google Drive',
                  storage: '15GB free',
                  url: 'https://drive.google.com',
                  pros: 'Most storage, works everywhere, easy setup',
                },
                {
                  name: 'OneDrive',
                  storage: '5GB free',
                  url: 'https://onedrive.com',
                  pros: 'Built into Windows, Microsoft integration',
                },
                {
                  name: 'iCloud Drive',
                  storage: '5GB free',
                  url: 'https://icloud.com',
                  pros: 'Best for Apple users, seamless across devices',
                },
                {
                  name: 'Proton Drive',
                  storage: '1GB free (encrypted)',
                  url: 'https://proton.me/drive',
                  pros: 'End-to-end encrypted, privacy-focused',
                },
                {
                  name: 'Dropbox',
                  storage: '2GB free',
                  url: 'https://dropbox.com',
                  pros: 'Reliable, widely supported',
                },
              ].map((provider) => (
                <div
                  key={provider.name}
                  className="p-3 bg-surface-light-elevated dark:bg-surface-dark-elevated rounded-button border border-border-light dark:border-border-dark"
                >
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <div className="text-sm font-semibold text-text-light-primary dark:text-text-dark-primary">
                        {provider.name}
                      </div>
                      <div className="text-xs text-accent-blue">{provider.storage}</div>
                    </div>
                    <a
                      href={provider.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2 py-1 bg-accent-blue hover:bg-accent-blue-hover text-white text-xs rounded-button transition-all duration-standard ease-smooth"
                    >
                      Criar conta →
                    </a>
                  </div>
                  <p className="text-[10px] text-text-light-secondary dark:text-text-dark-secondary">
                    {provider.pros}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-status-info/10 border border-status-info rounded-button p-3">
              <p className="text-xs text-text-light-primary dark:text-text-dark-primary">
                <strong>Dica:</strong> Depois de criar a conta, instale o aplicativo de sincronização no computador. Volte aqui e escolha o serviço na etapa 2.
              </p>
            </div>

            <div className="flex gap-2 pt-3">
              <button
                onClick={() => {
                  setSelectedProvider(null);
                  setCurrentStep(2);
                }}
                className="flex-1 px-3 py-2 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-button text-sm font-medium transition-all duration-standard ease-smooth"
              >
                ← Voltar aos serviços
              </button>
            </div>
          </div>
        );
      }

      case 3: {
        // Platform-specific instructions
        if (!selectedProvider || selectedProvider === 'none') {
          setCurrentStep(2);
          return null;
        }

        const instructions = getInstructions(selectedProvider, platform);

        return (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-text-light-primary dark:text-text-dark-primary">
                Instruções de configuração
              </h2>
              <div className="flex gap-1">
                <button
                  onClick={() => setPlatform('windows')}
                  className={`px-2 py-1 text-xs rounded-button transition-all duration-standard ease-smooth ${
                    platform === 'windows'
                      ? 'bg-accent-blue text-white'
                      : 'bg-surface-light-elevated dark:bg-surface-dark-elevated text-text-light-secondary dark:text-text-dark-secondary hover:text-text-light-primary dark:hover:text-text-dark-primary'
                  }`}
                >
                  Windows
                </button>
                <button
                  onClick={() => setPlatform('macos')}
                  className={`px-2 py-1 text-xs rounded-button transition-all duration-standard ease-smooth ${
                    platform === 'macos'
                      ? 'bg-accent-blue text-white'
                      : 'bg-surface-light-elevated dark:bg-surface-dark-elevated text-text-light-secondary dark:text-text-dark-secondary hover:text-text-light-primary dark:hover:text-text-dark-primary'
                  }`}
                >
                  macOS
                </button>
              </div>
            </div>

            <div className="bg-surface-light-elevated dark:bg-surface-dark-elevated rounded-button p-3">
              <h3 className="text-sm font-semibold text-text-light-primary dark:text-text-dark-primary mb-2">
                {instructions.title}
              </h3>
              <ol className="space-y-1 text-xs text-text-light-secondary dark:text-text-dark-secondary">
                {instructions.steps.map((step, index) => (
                  <li key={index} className="flex gap-2">
                    <span className="flex-shrink-0 font-semibold text-accent-blue">{index + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-status-warning/10 border border-status-warning rounded-button p-3">
              <p className="text-xs text-text-light-primary dark:text-text-dark-primary">
                <strong>Importante:</strong> Antes de continuar, confirme que o aplicativo de sincronização está instalado e funcionando. Escolha uma pasta dentro do espaço sincronizado.
              </p>
            </div>

            <div className="flex gap-2 pt-3">
              <button
                onClick={() => setCurrentStep(2)}
                className="flex-1 px-3 py-2 bg-surface-light-elevated dark:bg-surface-dark-elevated hover:bg-border-light dark:hover:bg-border-dark text-text-light-primary dark:text-text-dark-primary rounded-button text-sm font-medium transition-all duration-standard ease-smooth border border-border-light dark:border-border-dark"
              >
                Voltar
              </button>
              <button
                onClick={() => setCurrentStep(4)}
                className="flex-1 px-3 py-2 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-button text-sm font-medium transition-all duration-standard ease-smooth"
              >
                Estou pronto
              </button>
            </div>
          </div>
        );
      }

      case 4: {
        // Folder picker
        return (
          <div className="space-y-3">
            <div className="text-center mb-4">
              <span className="text-5xl">📁</span>
            </div>

            <h2 className="text-lg font-semibold text-text-light-primary dark:text-text-dark-primary text-center">
              Selecione a pasta de backup
            </h2>

            <p className="text-xs text-text-light-secondary dark:text-text-dark-secondary text-center">
              Clique abaixo para escolher onde salvar os backups.
            </p>

            <div className="bg-status-info/10 border border-status-info rounded-button p-3">
              <p className="text-xs text-text-light-primary dark:text-text-dark-primary">
                <strong>Dica:</strong> Abra sua pasta sincronizada (iCloud Drive, Google Drive etc.) e selecione a pasta AlephOS Backups que você criou.
              </p>
            </div>

            {error && (
              <div className="bg-status-error/10 border border-status-error rounded-button p-3">
                <p className="text-xs text-status-error">{error}</p>
              </div>
            )}

            <button
              onClick={handleSelectFolder}
              disabled={isSelecting}
              className="w-full px-4 py-3 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-button font-semibold text-base transition-all duration-standard ease-smooth disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSelecting ? 'Abrindo seletor de pastas...' : 'Escolher pasta de backup'}
            </button>

            <div className="flex gap-2 pt-3">
              <button
                onClick={() => setCurrentStep(3)}
                className="flex-1 px-3 py-2 bg-surface-light-elevated dark:bg-surface-dark-elevated hover:bg-border-light dark:hover:bg-border-dark text-text-light-primary dark:text-text-dark-primary rounded-button text-sm font-medium transition-all duration-standard ease-smooth border border-border-light dark:border-border-dark"
              >
                Voltar
              </button>
            </div>
          </div>
        );
      }

      case 5: {
        // Reminder preferences
        return (
          <div className="space-y-3">
            <div className="text-center mb-4">
              <span className="text-5xl">✅</span>
            </div>

            <h2 className="text-lg font-semibold text-text-light-primary dark:text-text-dark-primary text-center">
              Salvamento automático ativado!
            </h2>

            <div className="bg-status-success/10 border border-status-success rounded-button p-3">
              <p className="text-xs text-status-success text-center">
                <strong>Seus dados terão backup automático a cada 30 segundos.</strong>
                <br />
                Os backups serão salvos na pasta sincronizada e ficarão disponíveis nos seus dispositivos.
              </p>
            </div>

            <div className="pt-3 space-y-2">
              <h3 className="text-sm font-semibold text-text-light-primary dark:text-text-dark-primary">
                Preferência de lembrete
              </h3>
              <p className="text-xs text-text-light-secondary dark:text-text-dark-secondary">
                Quando deseja receber lembretes para conferir seus backups?
              </p>

              <div className="space-y-1">
                {[
                  { id: 'every-session', label: 'A cada sessão', description: 'Lembre-me sempre que eu abrir o aplicativo' },
                  { id: 'in-7-days', label: "Em 7 dias", description: 'Lembre-me em uma semana' },
                  { id: 'monthly', label: "Mensal", description: 'Lembre-me no dia 1 de cada mês' },
                  { id: 'never', label: "Nunca", description: "Não lembrar novamente" },
                ].map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setReminderPreference(option.id as ReminderPreference)}
                    className={`w-full p-3 rounded-button border-2 transition-all text-left ${
                      reminderPreference === option.id
                        ? 'border-accent-blue bg-accent-blue/10'
                        : 'border-border-light dark:border-border-dark hover:border-accent-blue/50'
                    }`}
                  >
                    <div className="text-sm font-medium text-text-light-primary dark:text-text-dark-primary">
                      {option.label}
                    </div>
                    <div className="text-[10px] text-text-light-secondary dark:text-text-dark-secondary">
                      {option.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleSaveReminder}
              className="w-full px-4 py-3 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-button font-semibold text-base transition-all duration-standard ease-smooth"
            >
              Concluir configuração
            </button>

            <p className="text-[10px] text-text-light-secondary dark:text-text-dark-secondary text-center">
              Você pode mudar essas preferências em Configurações → Backup e sincronização.
            </p>
          </div>
        );
      }

      default:
        return null;
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Configurar backup automático" maxWidth="2xl">
      {/* Progress Indicator */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-medium text-text-light-primary dark:text-text-dark-primary">
            Etapa {currentStep > 2.5 ? Math.floor(currentStep) : currentStep} de {totalSteps}
          </span>
          <span className="text-xs text-text-light-secondary dark:text-text-dark-secondary">
            {Math.round(((currentStep > 2.5 ? Math.floor(currentStep) : currentStep) / totalSteps) * 100)}% concluído
          </span>
        </div>
        <div className="w-full bg-border-light dark:bg-border-dark rounded-full h-1.5">
          <div
            className="bg-accent-blue h-1.5 rounded-full transition-all duration-standard ease-smooth"
            style={{
              width: `${((currentStep > 2.5 ? Math.floor(currentStep) : currentStep) / totalSteps) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Step Content */}
      {renderStep()}
    </Modal>
  );
}
