import React, { useState } from 'react';
import { Modal } from './Modal';
import { useThemeStore } from '../stores/useThemeStore';

interface PrivacyModalProps {
  onClose: () => void;
}

const PLATFORM_NAME = 'AlephOS';
const PLATFORM_URL = 'https://github.com/ssrminizin-arch/AlephOS';

const LINK_CLASS = 'text-accent-blue hover:text-accent-blue-hover hover:underline transition-all duration-standard ease-smooth';

/**
 * Renders content with platform name as a clickable link
 */
function renderContentWithLinks(text: string): React.ReactNode {
  const regex = new RegExp(`(${PLATFORM_NAME.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'g');
  const parts = text.split(regex);

  return parts.map((part, index) => {
    if (part === PLATFORM_NAME) {
      return (
        <a
          key={index}
          href={PLATFORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={LINK_CLASS}
        >
          {PLATFORM_NAME}
        </a>
      );
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

/**
 * Privacy & Terms Modal
 * Displays Privacy Policy and Terms & Conditions in a modal format.
 * Matches the layout and styling of the About modal for consistency.
 */
export const PrivacyModal: React.FC<PrivacyModalProps> = ({ onClose }) => {
  const [selectedTab, setSelectedTab] = useState<'privacy' | 'terms'>('privacy');
  const mode = useThemeStore((s) => s.mode);
  const logoSrc = mode === 'dark' ? '/images/logos/logo_white.png' : '/images/logos/logo_black.png';

  return (
    <Modal
      isOpen={true}
      title="Privacidade e termos"
      onClose={onClose}
      maxWidth="2xl"
    >
      <div className="space-y-4">
        {/* Logo Header */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-3/5 overflow-hidden">
            <img
              src={logoSrc}
              alt="Logotipo do AlephOS"
              className="w-full h-auto object-contain"
            />
          </div>
          <a
            href={PLATFORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${LINK_CLASS} text-sm font-medium`}
          >
            {PLATFORM_NAME}
          </a>
        </div>

        {/* Tab Selector */}
        <div className="flex gap-2 justify-center">
          <button
            onClick={() => setSelectedTab('privacy')}
            className={`px-2 sm:px-3 py-1.5 rounded-button text-xs sm:text-sm font-medium transition-all duration-standard ease-smooth ${
              selectedTab === 'privacy'
                ? 'bg-accent-blue text-white'
                : 'bg-surface-light dark:bg-surface-dark text-text-light-primary dark:text-text-dark-primary hover:bg-surface-light-elevated dark:hover:bg-surface-dark-elevated'
            }`}
          >
            <span className="hidden sm:inline">Política de privacidade</span>
            <span className="sm:hidden">Privacidade</span>
          </button>
          <button
            onClick={() => setSelectedTab('terms')}
            className={`px-2 sm:px-3 py-1.5 rounded-button text-xs sm:text-sm font-medium transition-all duration-standard ease-smooth ${
              selectedTab === 'terms'
                ? 'bg-accent-primary text-white'
                : 'bg-surface-light dark:bg-surface-dark text-text-light-primary dark:text-text-dark-primary hover:bg-surface-light-elevated dark:hover:bg-surface-dark-elevated'
            }`}
          >
            <span className="hidden sm:inline">Termos e condições</span>
            <span className="sm:hidden">Termos</span>
          </button>
        </div>

        {/* Content Title */}
        <div className="text-center">
          <h3 className="text-base sm:text-lg font-semibold text-text-light-primary dark:text-text-dark-primary">
            {selectedTab === 'privacy' ? 'Política de privacidade' : 'Termos e condições'}
          </h3>
          <p className="text-xs text-text-light-secondary dark:text-text-dark-secondary mt-0.5">
            {selectedTab === 'privacy' ? 'Last updated: November 16, 2025' : 'Coming Soon'}
          </p>
        </div>

        {/* Content Area */}
        <div className="prose prose-sm max-w-none dark:prose-invert max-h-[35vh] sm:max-h-[45vh] overflow-y-auto pr-2">
          {selectedTab === 'privacy' ? (
            <PrivacyContent />
          ) : (
            <TermsContent />
          )}
        </div>

        {/* Footer Links */}
        <div className="border-t border-border-light dark:border-border-dark pt-3 mt-4">
          <div className="flex flex-wrap gap-3 justify-center text-xs">
            <a
              href={PLATFORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={LINK_CLASS}
            >
              Site oficial
            </a>
            <a
              href="mailto:os@neuman.dev"
              className={LINK_CLASS}
            >
              Contato
            </a>
          </div>
        </div>
      </div>
    </Modal>
  );
};

/**
 * Privacy Policy Content Component
 */
const PrivacyContent: React.FC = () => (
  <div className="space-y-4 text-text-light-primary dark:text-text-dark-primary text-xs sm:text-sm">
    {/* TL;DR Section */}
    <section>
      <h4 className="text-sm font-semibold mb-1">Resumo</h4>
      <div className="bg-accent-blue/10 border-l-4 border-accent-blue rounded-r p-2">
        <p className="text-xs">
          <strong>Seus dados são privados.</strong> O site original usa Cloudflare Web Analytics para medir o acesso ao site, sem cookies de rastreamento. Seus dados pessoais ficam no dispositivo.
        </p>
      </div>
    </section>

    {/* Local-First Philosophy */}
    <section>
      <h4 className="text-sm font-semibold mb-1">Armazenamento local</h4>
      <p className="mb-1 text-xs">
        <strong>Seus dados pertencem a você.</strong> Tudo o que você cria no {renderContentWithLinks('AlephOS')} fica no seu dispositivo:
      </p>
      <ul className="list-disc ml-4 space-y-0.5 text-text-light-secondary dark:text-text-dark-secondary text-[10px]">
        <li>Notas, tarefas, eventos e quadros Kanban ficam no IndexedDB.</li>
        <li>Sem banco de dados remoto para conteúdo pessoal.</li>
        <li>Backups salvos no seu computador, com opção de salvamento automático na pasta escolhida.</li>
        <li>Exporte seus dados a qualquer momento em um arquivo .brain.</li>
      </ul>
    </section>

    {/* Analytics Section */}
    <section>
      <h4 className="text-sm font-semibold mb-1">Estatísticas (Cloudflare Web Analytics)</h4>
      <p className="mb-2 text-xs">
        Usamos <strong>Cloudflare Web Analytics</strong> para acompanhar o uso do site e melhorar a experiência.
      </p>

      <div className="space-y-2">
        <div className="bg-accent-green/10 border border-accent-green/30 rounded-lg p-2">
          <h5 className="font-semibold text-accent-green mb-1 text-xs">
            O que é coletado (dados agregados):
          </h5>
          <ul className="list-disc ml-4 space-y-0.5 text-text-light-secondary dark:text-text-dark-secondary text-[10px]">
            <li>Visualizações de páginas e duração das sessões</li>
            <li>Origem do acesso</li>
            <li>Tipo de navegador e categoria do dispositivo</li>
            <li>País de origem, sem cidade ou IP individual</li>
            <li>Tempo de carregamento das páginas</li>
          </ul>
        </div>

        <div className="bg-accent-red/10 border border-accent-red/30 rounded-lg p-2">
          <h5 className="font-semibold text-accent-red mb-1 text-xs">
            O que não é coletado:
          </h5>
          <ul className="list-disc ml-4 space-y-0.5 text-text-light-secondary dark:text-text-dark-secondary text-[10px]">
            <li>Cookies ou identificadores de rastreamento</li>
            <li>Informações pessoais, como e-mail e nome</li>
            <li>Rastreamento entre sites</li>
            <li>Rastreamento individual ou impressão digital do navegador</li>
            <li>Endereços IP (anonimizados pelo Cloudflare)</li>
          </ul>
        </div>

        <div className="bg-accent-blue/10 border border-accent-blue/30 rounded-lg p-2">
          <h5 className="font-semibold text-accent-blue mb-1 text-xs">
            Por que usar Cloudflare Analytics?
          </h5>
          <ul className="list-disc ml-4 space-y-0.5 text-text-light-secondary dark:text-text-dark-secondary text-[10px]">
            <li>Sem cookies nem impressão digital do navegador</li>
            <li>Em conformidade com GDPR e CCPA</li>
            <li>Coleta apenas de métricas agregadas</li>
            <li>Ajuda a entender quais páginas são úteis</li>
          </ul>
        </div>
      </div>
    </section>

    {/* Data Processing */}
    <section>
      <h4 className="text-sm font-semibold mb-1">Como os dados são processados</h4>
      <p className="mb-1 text-xs">Os dados de estatísticas são:</p>
      <ul className="list-disc ml-4 space-y-0.5 text-text-light-secondary dark:text-text-dark-secondary text-[10px]">
        <li><strong>Anonimizados</strong> na coleta (endereços IP não são armazenados)</li>
        <li><strong>Agregados</strong> (sem perfis individuais)</li>
        <li><strong>Usados para melhorar este site</strong></li>
        <li><strong>Nunca vendidos nem compartilhados</strong> com terceiros</li>
        <li>
          <strong>Processados pelo Cloudflare</strong> (
          <a
            href="https://www.cloudflare.com/privacypolicy/"
            target="_blank"
            rel="noopener noreferrer"
            className={LINK_CLASS}
          >
            política de privacidade
          </a>
          )
        </li>
      </ul>
    </section>

    {/* Your Rights */}
    <section>
      <h4 className="text-sm font-semibold mb-1">Seus direitos de privacidade</h4>
      <p className="mb-1 text-xs">Você tem controle sobre os dados:</p>
      <ul className="list-disc ml-4 space-y-0.5 text-text-light-secondary dark:text-text-dark-secondary text-[10px]">
        <li><strong>Bloquear estatísticas:</strong> Use extensões como uBlock Origin ou Privacy Badger.</li>
        <li><strong>Proteção aprimorada contra rastreamento:</strong> O Firefox bloqueia Cloudflare Analytics por padrão com ETP.</li>
        <li><strong>Cookies:</strong> Sem cookies de rastreamento, não há aviso de consentimento para eles.</li>
        <li><strong>Exportar seus dados:</strong> Baixe seus dados em Configurações → Exportar backup.</li>
        <li><strong>Excluir seus dados:</strong> Limpe o armazenamento do navegador em Configurações → Apagar todos os dados.</li>
      </ul>
    </section>

    {/* No Third Parties */}
    <section>
      <h4 className="text-sm font-semibold mb-1">Sem rastreadores de terceiros</h4>
      <p className="mb-1 text-xs">Não <strong>usamos</strong> os seguintes serviços:</p>
      <ul className="list-disc ml-4 space-y-0.5 text-text-light-secondary dark:text-text-dark-secondary text-[10px]">
        <li>Google Analytics</li>
        <li>Pixel do Facebook</li>
        <li>Redes de anúncios</li>
        <li>Ferramentas de gravação de sessões</li>
        <li>Automação de marketing</li>
      </ul>
      <p className="mt-1 text-text-light-secondary dark:text-text-dark-secondary text-[10px]">
        O site usa Cloudflare Web Analytics para estatísticas agregadas de uso.
      </p>
    </section>

    {/* Changes to Policy */}
    <section>
      <h4 className="text-sm font-semibold mb-1">Alterações nesta política</h4>
      <p className="text-text-light-secondary dark:text-text-dark-secondary text-[10px]">
        Se houver mudanças nesta política, a data da última atualização será alterada. Mudanças relevantes serão comunicadas no site.
      </p>
    </section>

    {/* Contact */}
    <section>
      <h4 className="text-sm font-semibold mb-1">Dúvidas?</h4>
      <p className="text-text-light-secondary dark:text-text-dark-secondary text-[10px]">
        Tem dúvidas sobre privacidade? Escreva para{' '}
        <a href="mailto:os@neuman.dev" className={LINK_CLASS}>
          os@neuman.dev
        </a>{' '}
        ou consulte as opções de exportação e backup nas Configurações.
      </p>
    </section>

    {/* Philosophy Footer */}
    <section className="border-t border-border-light dark:border-border-dark pt-3 mt-3">
      <div className="bg-gradient-to-r from-accent-primary/10 to-accent-secondary/10 rounded-lg p-3">
        <h5 className="font-semibold mb-1 text-xs">Princípios de privacidade</h5>
        <p className="italic text-text-light-secondary dark:text-text-dark-secondary text-[10px]">
          "Your data is yours. We build tools that respect that. If we ever compromise on privacy,
          we've lost our way."
        </p>
        <p className="mt-1 text-[10px] text-text-light-secondary dark:text-text-dark-secondary">
          Projeto NeumanOS (origem)
        </p>
      </div>
    </section>
  </div>
);

/**
 * Terms & Conditions Content Component (Placeholder)
 */
const TermsContent: React.FC = () => (
  <div className="space-y-4 text-text-light-primary dark:text-text-dark-primary text-xs sm:text-sm">
    {/* Coming Soon Notice */}
    <section>
      <div className="bg-accent-primary/10 border-l-4 border-accent-primary rounded-r p-3">
        <h4 className="text-sm font-semibold mb-1">Termos e condições</h4>
        <p className="text-text-light-secondary dark:text-text-dark-secondary text-xs">
          Os termos de uso completos ainda estão sendo preparados. Esta seção receberá informações sobre:
        </p>
      </div>
    </section>

    {/* Upcoming Content */}
    <section>
      <h4 className="text-sm font-semibold mb-2">Conteúdo previsto</h4>
      <ul className="list-disc ml-4 space-y-1 text-text-light-secondary dark:text-text-dark-secondary text-[10px]">
        <li><strong>Termos de serviço:</strong> Orientações de uso do {renderContentWithLinks('AlephOS')}</li>
        <li><strong>Licença:</strong> Termos da licença e créditos do código aberto</li>
        <li><strong>Responsabilidades do usuário:</strong> Seus direitos e responsabilidades</li>
        <li><strong>Isenção de responsabilidade:</strong> Informações sobre garantias e responsabilidade</li>
        <li><strong>Propriedade dos dados:</strong> Confirmação de que seus dados pertencem a você</li>
      </ul>
    </section>

    {/* Core Principles Preview */}
    <section>
      <h4 className="text-sm font-semibold mb-2">Princípios</h4>
      <p className="mb-2 text-text-light-secondary dark:text-text-dark-secondary text-xs">
        Os termos serão baseados nos princípios abaixo.
      </p>
      <div className="space-y-2">
        <div className="bg-surface-light dark:bg-surface-dark rounded-lg p-2 border border-border-light dark:border-border-dark">
          <p className="text-xs font-medium">Controle dos dados</p>
          <p className="text-[10px] text-text-light-secondary dark:text-text-dark-secondary mt-0.5">
            Os dados ficam no dispositivo. O projeto não tem acesso direto às suas informações pessoais.
          </p>
        </div>
        <div className="bg-surface-light dark:bg-surface-dark rounded-lg p-2 border border-border-light dark:border-border-dark">
          <p className="text-xs font-medium">Portabilidade</p>
          <p className="text-[10px] text-text-light-secondary dark:text-text-dark-secondary mt-0.5">
            Exporte seus dados quando quiser, em formatos compatíveis.
          </p>
        </div>
        <div className="bg-surface-light dark:bg-surface-dark rounded-lg p-2 border border-border-light dark:border-border-dark">
          <p className="text-xs font-medium">Sem anúncios</p>
          <p className="text-[10px] text-text-light-secondary dark:text-text-dark-secondary mt-0.5">
            O aplicativo não tem anúncios.
          </p>
        </div>
      </div>
    </section>

    {/* Contact for Questions */}
    <section>
      <h4 className="text-sm font-semibold mb-1">Dúvidas?</h4>
      <p className="text-text-light-secondary dark:text-text-dark-secondary text-[10px]">
        Dúvidas sobre os termos ou a licença? Escreva para{' '}
        <a href="mailto:os@neuman.dev" className={LINK_CLASS}>
          os@neuman.dev
        </a>
      </p>
    </section>
  </div>
);
