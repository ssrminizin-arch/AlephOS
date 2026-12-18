/**
 * About Us Content
 *
 * Centralized content for the About Us modal and related brand messaging.
 * This keeps content separate from component logic for easier maintenance.
 *
 * Structure:
 * - stories: Full narratives for desktop (Story 1 = Platform, Story 2 = Founder)
 * - compact: Shortened versions for mobile display
 * - foundation: 1% status messaging
 * - philosophy: Hero/footer reusable blocks
 * - taglines: Micro tagline options for various contexts
 */

export interface AboutUsContent {
  stories: {
    platform: {
      title: string;
      subtitle: string;
      content: string;
    };
    founder: {
      title: string;
      subtitle: string;
      content: string;
    };
  };
  compact: {
    platform: {
      title: string;
      subtitle: string;
      content: string;
    };
    founder: {
      title: string;
      subtitle: string;
      content: string;
    };
  };
  foundation: string;
  philosophy: {
    full: string;
    short: string;
  };
  taglines: string[];
}

const platform = {
  title: 'Sobre o projeto',
  subtitle: 'AlephOS',
  content: 'O AlephOS reúne ferramentas de organização pessoal no navegador. É uma adaptação em português do Brasil do NeumanOS, licenciado sob a licença MIT. O código preserva o armazenamento local, os recursos e a compatibilidade de dados da base original.',
};

const founder = {
  title: 'Créditos do projeto original',
  subtitle: 'NeumanOS',
  content: 'O NeumanOS é a base do AlephOS. O repositório original está disponível em https://github.com/travisjneuman/neumanos. Os avisos de copyright e a licença MIT foram mantidos.',
};

export const aboutUsContent: AboutUsContent = {
  stories: { platform, founder },
  compact: { platform, founder },
  foundation: 'Adaptação independente do NeumanOS.',
  philosophy: {
    full: 'Seus arquivos e notas ficam no navegador. Faça backups e escolha quais serviços externos deseja usar.',
    short: 'Organize seu dia com armazenamento local.',
  },
  taglines: ['Organize seu dia com o AlephOS.'],
};

/**
 * Get a random tagline from the available options
 */
export function getRandomTagline(): string {
  return aboutUsContent.taglines[Math.floor(Math.random() * aboutUsContent.taglines.length)];
}
