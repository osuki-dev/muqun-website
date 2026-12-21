import type { ChromeCopy } from './types';

/** Portuguese. */
export const chrome: ChromeCopy = {
  site: { name: 'Muqun' },
  nav: { home: 'Início', themes: 'Temas', support: 'Suporte', privacy: 'Privacidade' },
  theme: { light: 'Claro', dark: 'Escuro', system: 'Sistema' },
  header: { aria: { language: 'Idioma', theme: 'Tema', menu: 'Menu' } },
  footer: { copyright: '© {year} muqun.dev. Todos os direitos reservados.', github: 'GitHub' },
  error: {
    notFound: {
      title: 'Página não encontrada',
      body: 'A página que você procura não está aqui. Ela pode ter mudado de lugar, ou o link está errado.',
    },
    home: 'Ir para o início',
  },
  privacy: {
    title: 'Política de privacidade',
    lastUpdatedLabel: 'Última atualização',
  },
};
