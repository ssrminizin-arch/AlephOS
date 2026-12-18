/**
 * Dashboard Widget Registry
 *
 * Central registry of all available widgets with metadata, API configuration,
 * and lazy-loaded component references.
 *
 * Adding a new widget:
 * 1. Create the widget component in src/widgets/Dashboard/
 * 2. Add an entry to WIDGET_REGISTRY below
 * 3. That's it! The widget will be available in the Widget Manager
 */

import { lazy, type LazyExoticComponent, type FC } from 'react';
import type { CustomWidgetConfig } from '../../stores/useWidgetStore';

export type WidgetCategory = 'core' | 'productivity' | 'news' | 'fun' | 'finance' | 'visual' | 'dev' | 'utility' | 'custom';

// Props interface for widget components
export interface WidgetComponentProps {
  widgetId?: string;
}

export interface WidgetDefinition {
  id: string;
  name: string;
  description: string;
  icon: string; // Emoji icon
  category: WidgetCategory;
  apiUrl?: string;
  apiKey?: string; // 'DEMO_KEY' for APIs that need keys but offer demo access
  requiresAuth?: boolean; // If user needs to provide API key/username
  defaultEnabled: boolean;
  // Lazy-loaded component (automatically generated from id)
  component?: LazyExoticComponent<FC<WidgetComponentProps>>;
}

/**
 * Maps widget ID to its file name in the Dashboard folder
 * Uses convention: widget ID -> PascalCase + "Widget"
 * e.g., "hackernews" -> "HackerNewsWidget"
 */
const WIDGET_FILE_NAMES: Record<string, string> = {
  myday: 'MyDayWidget',
  taskssummary: 'TasksSummaryWidget',
  tasksquickadd: 'TasksQuickAddWidget',
  upcomingevents: 'UpcomingEventsWidget',
  recentnotes: 'RecentNotesWidget',
  quote: 'QuoteWidget',
  crypto: 'CryptoWidget',
  hackernews: 'HackerNewsWidget',
  facts: 'FactsWidget',
  github: 'GitHubWidget',
  joke: 'JokeWidget',
  unsplash: 'UnsplashWidget',
  pomodoro: 'PomodoroWidget',
  reddit: 'RedditWidget',
  devto: 'DevToWidget',
  wordofday: 'WordOfDayWidget',
  currency: 'CurrencyWidget',
  worldclock: 'WorldClockWidget',
  ipinfo: 'IPInfoWidget',
  qrcode: 'QRCodeWidget',
  colorpalette: 'ColorPaletteWidget',
  weathermap: 'WeatherMapWidget',
  calculator: 'CalculatorWidget',
  unitconverter: 'UnitConverterWidget',
  countdown: 'CountdownWidget',
  shortcuts: 'ShortcutsWidget',
  stockmarket: 'StockMarketWidget',
  wikipedia: 'WikipediaWidget',
  bored: 'BoredWidget',
  dictionary: 'DictionaryWidget',
  ainews: 'AINewsWidget',
  airquality: 'AirQualityWidget',
  packagestats: 'PackageStatsWidget',
  pixelart: 'PixelArtWidget',
  typingtest: 'TypingTestWidget',
  memorygame: 'MemoryGameWidget',
  motivational: 'MotivationalWidget',
  githubtrending: 'GitHubTrendingWidget',
  awesomelists: 'AwesomeListsWidget',
  repostats: 'RepoStatsWidget',
  sports: 'SportsWidget',
  twitch: 'TwitchWidget',
  youtube: 'YouTubeWidget',
  analytics: 'AnalyticsWidget',
  clipboard: 'ClipboardWidget',
  tabmanager: 'TabManagerWidget',
  uptime: 'UptimeWidget',
  forms: 'FormWidget',
  habitsummary: 'HabitSummaryWidget',
  bookmarks: 'BookmarksWidget',
  activityfeed: 'ActivityFeedWidget',
  aibriefing: 'AIBriefingWidget',
  flashcard: 'FlashcardWidget',
  dailyquests: 'DailyQuestsWidget',
  energytracker: 'EnergyTrackerWidget',
  portfolio: 'PortfolioWidget',
  weeklyinsights: 'WeeklyInsightsWidget',
  weatherforecast: 'WeatherForecastWidget',
  quickadd: 'QuickAddWidget',
  productivitykarma: 'ProductivityKarmaWidget',
};

/**
 * Creates a lazy-loaded component for a widget
 * Uses Vite's glob import for reliable dynamic loading in production
 *
 * Note: We use import.meta.glob to pre-discover all widget modules at build time.
 * This avoids the "variable imports cannot import their own directory" warning
 * and ensures proper chunk generation in production.
 */

// Pre-discover all widget modules using Vite's glob import
// This creates a map of module path -> lazy import function
const widgetModules = import.meta.glob<{ [key: string]: FC<WidgetComponentProps> }>(
  './*Widget.tsx'
);

function createLazyWidget(widgetId: string): LazyExoticComponent<FC<WidgetComponentProps>> | undefined {
  const fileName = WIDGET_FILE_NAMES[widgetId];
  if (!fileName) return undefined;

  const modulePath = `./${fileName}.tsx`;
  const moduleLoader = widgetModules[modulePath];

  if (!moduleLoader) {
    return undefined;
  }

  // Dynamic import with named export
  return lazy(() =>
    moduleLoader().then((m) => ({
      default: m[fileName] as FC<WidgetComponentProps>,
    }))
  );
}

export const WIDGET_REGISTRY: Record<string, WidgetDefinition> = {
  // Core App Widgets (always useful, enabled by default)
  myday: {
    id: 'myday',
    name: 'Meu dia',
    description: 'Tarefas e eventos de hoje',
    icon: '☀️',
    category: 'core',
    defaultEnabled: true,
  },

  taskssummary: {
    id: 'taskssummary',
    name: 'Resumo de tarefas',
    description: 'Resumo e quantidade de tarefas',
    icon: '📊',
    category: 'core',
    defaultEnabled: true,
  },

  tasksquickadd: {
    id: 'tasksquickadd',
    name: 'Adicionar tarefa rapidamente',
    description: 'Adicione tarefas rapidamente ao Kanban',
    icon: '➕',
    category: 'core',
    defaultEnabled: true,
  },

  upcomingevents: {
    id: 'upcomingevents',
    name: 'Próximos eventos',
    description: 'Seus próximos eventos da agenda',
    icon: '📅',
    category: 'core',
    defaultEnabled: true,
  },

  recentnotes: {
    id: 'recentnotes',
    name: 'Notas recentes',
    description: 'Notas atualizadas recentemente',
    icon: '📝',
    category: 'core',
    defaultEnabled: true,
  },

  habitsummary: {
    id: 'habitsummary',
    name: 'Registro de hábitos',
    description: 'Acompanhe hábitos e dias consecutivos',
    icon: '🎯',
    category: 'core',
    defaultEnabled: true,
  },

  quote: {
    id: 'quote',
    name: 'Frase do dia',
    description: 'Frases para começar o dia',
    icon: '💭',
    category: 'productivity',
    apiUrl: 'https://api.quotable.io/random',
    defaultEnabled: true,
  },


  crypto: {
    id: 'crypto',
    name: 'Criptomoedas',
    description: 'Cotações de BTC, ETH e SOL com variação em 24 horas',
    icon: '₿',
    category: 'finance',
    apiUrl: 'https://api.coingecko.com/api/v3/simple/price',
    defaultEnabled: true,
  },

  hackernews: {
    id: 'hackernews',
    name: 'Hacker News',
    description: 'Notícias de tecnologia do Hacker News',
    icon: '📰',
    category: 'news',
    apiUrl: 'https://hacker-news.firebaseio.com/v0',
    defaultEnabled: true,
  },

  facts: {
    id: 'facts',
    name: 'Curiosidades',
    description: 'Fatos e curiosidades',
    icon: '🧠',
    category: 'fun',
    apiUrl: 'https://uselessfacts.jsph.pl/random.json',
    defaultEnabled: false,
  },

  github: {
    id: 'github',
    name: 'Atividade no GitHub',
    description: 'Suas contribuições e repositórios em alta',
    icon: '🐙',
    category: 'dev',
    apiUrl: 'https://api.github.com',
    requiresAuth: true, // Needs username in settings
    defaultEnabled: false,
  },

  joke: {
    id: 'joke',
    name: 'Piadas de programação',
    description: 'Piadas sobre programação',
    icon: '😄',
    category: 'fun',
    apiUrl: 'https://v2.jokeapi.dev/joke/Programming',
    defaultEnabled: false,
  },

  unsplash: {
    id: 'unsplash',
    name: 'Foto do dia',
    description: 'Fotografias do Unsplash',
    icon: '📸',
    category: 'visual',
    apiUrl: 'https://source.unsplash.com/random',
    defaultEnabled: false,
  },

  pomodoro: {
    id: 'pomodoro',
    name: 'Cronômetro Pomodoro',
    description: 'Cronômetro para sessões de foco',
    icon: '⏱️',
    category: 'productivity',
    defaultEnabled: false,
  },

  // News & Info Widgets
  reddit: {
    id: 'reddit',
    name: 'Publicações do Reddit',
    description: 'Publicações em alta sobre programação no Reddit',
    icon: '📰',
    category: 'news',
    apiUrl: 'https://www.reddit.com/r/programming/hot.json',
    defaultEnabled: false,
  },

  devto: {
    id: 'devto',
    name: 'Artigos do Dev.to',
    description: 'Artigos recentes de desenvolvimento',
    icon: '📝',
    category: 'news',
    apiUrl: 'https://dev.to/api/articles',
    defaultEnabled: false,
  },

  // Productivity Widgets
  wordofday: {
    id: 'wordofday',
    name: 'Palavra do dia',
    description: 'Aprenda palavras novas',
    icon: '📖',
    category: 'productivity',
    apiUrl: 'https://api.dictionaryapi.dev/api/v2/entries/en',
    defaultEnabled: false,
  },

  currency: {
    id: 'currency',
    name: 'Câmbio',
    description: 'Taxas de câmbio em tempo real',
    icon: '💱',
    category: 'productivity',
    apiUrl: 'https://api.exchangerate-api.com/v4/latest/USD',
    defaultEnabled: false,
  },

  worldclock: {
    id: 'worldclock',
    name: 'Relógio mundial',
    description: 'Horário em vários fusos',
    icon: '🌍',
    category: 'productivity',
    defaultEnabled: false,
  },

  // Utility Widgets
  ipinfo: {
    id: 'ipinfo',
    name: 'Informações de IP',
    description: 'Seu endereço IP e localização',
    icon: '🌐',
    category: 'utility',
    apiUrl: 'https://ipapi.co/json/',
    defaultEnabled: false,
  },

  qrcode: {
    id: 'qrcode',
    name: 'Gerador de QR Code',
    description: 'Gere códigos QR',
    icon: '📱',
    category: 'utility',
    defaultEnabled: false,
  },

  colorpalette: {
    id: 'colorpalette',
    name: 'Paleta de cores',
    description: 'Combinações aleatórias de cores',
    icon: '🎨',
    category: 'utility',
    defaultEnabled: false,
  },

  // Visual Widgets
  weathermap: {
    id: 'weathermap',
    name: 'Clima e mapa',
    description: 'Mapa interativo com clima atual e previsão de cinco dias',
    icon: '🗺️',
    category: 'visual',
    apiUrl: 'https://api.open-meteo.com/v1/forecast',
    defaultEnabled: true,
  },

  // Utility Widgets (New)
  calculator: {
    id: 'calculator',
    name: 'Calculadora',
    description: 'Calculadora básica com memória',
    icon: '🔢',
    category: 'utility',
    defaultEnabled: false,
  },

  unitconverter: {
    id: 'unitconverter',
    name: 'Conversor de unidades',
    description: 'Converta unidades de temperatura, comprimento e peso',
    icon: '📏',
    category: 'utility',
    defaultEnabled: false,
  },

  countdown: {
    id: 'countdown',
    name: 'Contagem regressiva',
    description: 'Acompanhe o tempo até seus eventos',
    icon: '⏳',
    category: 'productivity',
    defaultEnabled: false,
  },

  shortcuts: {
    id: 'shortcuts',
    name: 'Atalhos de teclado',
    description: 'Consulta rápida aos atalhos do aplicativo',
    icon: '⌨️',
    category: 'utility',
    defaultEnabled: false,
  },

  stockmarket: {
    id: 'stockmarket',
    name: 'Bolsa de valores',
    description: 'Cotações de ações em tempo real (AAPL, GOOGL, TSLA)',
    icon: '📈',
    category: 'finance',
    apiUrl: 'https://finnhub.io/api/v1/quote',
    defaultEnabled: false,
  },

  wikipedia: {
    id: 'wikipedia',
    name: 'Wikipedia',
    description: 'Artigos aleatórios da Wikipédia',
    icon: '📚',
    category: 'news',
    apiUrl: 'https://en.wikipedia.org/api/rest_v1/page/random/summary',
    defaultEnabled: false,
  },

  // Phase 2: Simple API Widgets
  bored: {
    id: 'bored',
    name: 'No tédio?',
    description: 'Sugestões aleatórias de atividades',
    icon: '🎲',
    category: 'fun',
    apiUrl: 'https://www.boredapi.com/api/activity',
    defaultEnabled: false,
  },

  dictionary: {
    id: 'dictionary',
    name: 'Dicionário',
    description: 'Consulte definições e sinônimos',
    icon: '📖',
    category: 'utility',
    apiUrl: 'https://api.dictionaryapi.dev/api/v2/entries/en',
    defaultEnabled: false,
  },

  // REMOVED: Product Hunt (CORS issues with RSS feed, GraphQL API requires authentication)
  // Alternative: dev.to and Hacker News widgets provide similar tech/product content

  ainews: {
    id: 'ainews',
    name: 'Pesquisas de IA',
    description: 'Artigos recentes sobre IA do arXiv',
    icon: '🤖',
    category: 'news',
    apiUrl: 'https://export.arxiv.org/api/query',
    defaultEnabled: false,
  },

  airquality: {
    id: 'airquality',
    name: 'Qualidade do ar',
    description: 'Índice de qualidade do ar na sua região',
    icon: '🌫️',
    category: 'productivity',
    apiUrl: 'https://api.waqi.info',
    defaultEnabled: false,
  },

  packagestats: {
    id: 'packagestats',
    name: 'Estatísticas do NPM',
    description: 'Estatísticas de downloads de pacotes NPM',
    icon: '📦',
    category: 'dev',
    apiUrl: 'https://api.npmjs.org/downloads',
    defaultEnabled: false,
  },

  // Phase 3: Creative & Utility Widgets
  pixelart: {
    id: 'pixelart',
    name: 'Pixel Art',
    description: 'Ferramenta de desenho em pixel art',
    icon: '🎨',
    category: 'fun',
    defaultEnabled: false,
  },

  typingtest: {
    id: 'typingtest',
    name: 'Teste de digitação',
    description: 'Teste sua velocidade de digitação (palavras por minuto)',
    icon: '⌨️',
    category: 'fun',
    defaultEnabled: false,
  },

  memorygame: {
    id: 'memorygame',
    name: 'Jogo da memória',
    description: 'Encontre pares de cartas',
    icon: '🧠',
    category: 'fun',
    defaultEnabled: false,
  },

  motivational: {
    id: 'motivational',
    name: 'Motivação diária',
    description: 'Frases com imagens',
    icon: '✨',
    category: 'productivity',
    defaultEnabled: false,
  },

  // Phase 3: Complex API Widgets
  githubtrending: {
    id: 'githubtrending',
    name: 'GitHub Trending',
    description: 'Repositórios em alta no GitHub',
    icon: '🔥',
    category: 'dev',
    apiUrl: 'https://api.github.com/search/repositories',
    defaultEnabled: false,
  },

  awesomelists: {
    id: 'awesomelists',
    name: 'Awesome Lists',
    description: 'Listas de recursos com mais estrelas',
    icon: '📋',
    category: 'dev',
    apiUrl: 'https://api.github.com/search/repositories',
    defaultEnabled: false,
  },

  repostats: {
    id: 'repostats',
    name: 'Estatísticas do repositório',
    description: 'Estatísticas de repositórios do GitHub',
    icon: '📊',
    category: 'dev',
    apiUrl: 'https://api.github.com/repos',
    requiresAuth: true,
    defaultEnabled: false,
  },

  sports: {
    id: 'sports',
    name: 'Placares da NBA',
    description: 'Placares e situação dos jogos da NBA',
    icon: '🏀',
    category: 'news',
    apiUrl: 'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard',
    defaultEnabled: false,
  },


  twitch: {
    id: 'twitch',
    name: 'Twitch',
    description: 'Acompanhe seus streamers favoritos na Twitch',
    icon: '🎮',
    category: 'fun',
    requiresAuth: true,
    defaultEnabled: false,
  },

  youtube: {
    id: 'youtube',
    name: 'YouTube',
    description: 'Acompanhe canais do YouTube',
    icon: '📺',
    category: 'fun',
    requiresAuth: true,
    defaultEnabled: false,
  },

  analytics: {
    id: 'analytics',
    name: 'Estatísticas',
    description: 'Acompanhamento de estatísticas de sites',
    icon: '📈',
    category: 'utility',
    requiresAuth: true,
    defaultEnabled: false,
  },

  clipboard: {
    id: 'clipboard',
    name: 'Área de transferência',
    description: 'Histórico da área de transferência',
    icon: '📋',
    category: 'utility',
    defaultEnabled: false,
  },

  tabmanager: {
    id: 'tabmanager',
    name: 'Gerenciador de abas',
    description: 'Gerencie abas do navegador e links rápidos',
    icon: '🗂️',
    category: 'utility',
    requiresAuth: true,
    defaultEnabled: false,
  },

  uptime: {
    id: 'uptime',
    name: 'Monitor de disponibilidade',
    description: 'Confira se sites estão disponíveis',
    icon: '🔔',
    category: 'utility',
    requiresAuth: true,
    defaultEnabled: false,
  },

  forms: {
    id: 'forms',
    name: 'Formulários',
    description: 'Acesso rápido a formulários e respostas',
    icon: '📋',
    category: 'core',
    defaultEnabled: true,
  },

  bookmarks: {
    id: 'bookmarks',
    name: 'Favoritos',
    description: 'Salve e organize seus sites favoritos',
    icon: '🔖',
    category: 'productivity',
    defaultEnabled: false,
  },

  activityfeed: {
    id: 'activityfeed',
    name: 'Histórico de atividades',
    description: 'Atividades recentes de todos os módulos',
    icon: '📊',
    category: 'core',
    defaultEnabled: false,
  },

  aibriefing: {
    id: 'aibriefing',
    name: 'Resumo diário com IA',
    description: 'Resumo matinal com eventos, tarefas e hábitos, gerado por IA',
    icon: '🌅',
    category: 'productivity',
    defaultEnabled: false,
  },

  flashcard: {
    id: 'flashcard',
    name: 'Cartões de estudo',
    description: 'Revisão de cartões de estudo com o algoritmo SM-2',
    icon: '🧠',
    category: 'productivity',
    defaultEnabled: false,
  },

  dailyquests: {
    id: 'dailyquests',
    name: 'Missões diárias',
    description: 'Desafios diários de hábitos com recompensas em XP',
    icon: '📜',
    category: 'productivity',
    defaultEnabled: false,
  },

  energytracker: {
    id: 'energytracker',
    name: 'Registro de energia',
    description: 'Registre sua energia e encontre os melhores horários de trabalho',
    icon: '⚡',
    category: 'productivity',
    defaultEnabled: false,
  },

  portfolio: {
    id: 'portfolio',
    name: 'Portfólio',
    description: 'Situação dos projetos e quantidade de tarefas',
    icon: '📂',
    category: 'productivity',
    defaultEnabled: false,
  },

  weeklyinsights: {
    id: 'weeklyinsights',
    name: 'Resumo da semana',
    description: 'Pontuação de produtividade, conquista e melhoria da revisão semanal',
    icon: '📊',
    category: 'productivity',
    defaultEnabled: false,
  },


  weatherforecast: {
    id: 'weatherforecast',
    name: 'Previsão do tempo',
    description: 'Previsão de vários dias com temperatura, condições e chuva',
    icon: '🌤️',
    category: 'utility',
    defaultEnabled: false,
  },

  quickadd: {
    id: 'quickadd',
    name: 'Criação rápida',
    description: 'Crie notas, tarefas e eventos em um widget',
    icon: '⚡',
    category: 'core',
    defaultEnabled: false,
  },


  productivitykarma: {
    id: 'productivitykarma',
    name: 'Pontuação de produtividade',
    description: 'Pontuação com base em tarefas, hábitos, horas registradas e energia',
    icon: '🔮',
    category: 'productivity',
    defaultEnabled: false,
  },
};

/**
 * Register a custom widget in the registry at runtime.
 * Called when custom widgets are loaded from persisted state.
 */
export function registerCustomWidget(config: CustomWidgetConfig): void {
  WIDGET_REGISTRY[config.id] = {
    id: config.id,
    name: config.name,
    description: config.description,
    icon: config.icon,
    category: 'custom',
    defaultEnabled: false,
  };
}

/**
 * Remove a custom widget from the registry at runtime.
 */
export function unregisterCustomWidget(id: string): void {
  delete WIDGET_REGISTRY[id];
}

// Helper to get widgets by category
export function getWidgetsByCategory(category: WidgetCategory): WidgetDefinition[] {
  return Object.values(WIDGET_REGISTRY).filter((w) => w.category === category);
}

// Helper to get all available widgets
export function getAllWidgets(): WidgetDefinition[] {
  return Object.values(WIDGET_REGISTRY);
}

// Helper to get widget by ID
export function getWidget(id: string): WidgetDefinition | undefined {
  return WIDGET_REGISTRY[id];
}

// Helper to get default enabled widgets
export function getDefaultEnabledWidgets(): string[] {
  return Object.values(WIDGET_REGISTRY)
    .filter((w) => w.defaultEnabled)
    .map((w) => w.id);
}

// Lazy-loaded CustomWidget component for custom widgets
// Uses a separate glob path since CustomWidget is not named *Widget.tsx pattern for registry
const customWidgetModule = import.meta.glob<{ CustomWidget: FC<WidgetComponentProps> }>(
  './CustomWidget.tsx'
);

let _cachedCustomWidgetLazy: LazyExoticComponent<FC<WidgetComponentProps>> | undefined;

function getCustomWidgetLazy(): LazyExoticComponent<FC<WidgetComponentProps>> {
  if (!_cachedCustomWidgetLazy) {
    const loader = customWidgetModule['./CustomWidget.tsx'];
    if (loader) {
      _cachedCustomWidgetLazy = lazy(() =>
        loader().then((m) => ({ default: m.CustomWidget }))
      );
    }
  }
  return _cachedCustomWidgetLazy!;
}

/**
 * Get the lazy-loaded component for a widget
 * Returns undefined if widget not found
 */
export function getWidgetComponent(id: string): LazyExoticComponent<FC<WidgetComponentProps>> | undefined {
  if (id.startsWith('custom-')) {
    return getCustomWidgetLazy();
  }
  return createLazyWidget(id);
}

/**
 * Get all widget components as a map (for backwards compatibility)
 * This is used by Dashboard.tsx to render widgets
 */
export function getWidgetComponentMap(): Record<string, LazyExoticComponent<FC<WidgetComponentProps>>> {
  const map: Record<string, LazyExoticComponent<FC<WidgetComponentProps>>> = {};

  for (const id of Object.keys(WIDGET_REGISTRY)) {
    if (id.startsWith('custom-')) {
      // Custom widgets all use the same component
      map[id] = getCustomWidgetLazy();
    } else {
      const component = createLazyWidget(id);
      if (component) {
        map[id] = component;
      }
    }
  }

  return map;
}
