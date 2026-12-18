<div align="center">
<img src="public/images/logos/logo_colorful.png" alt="AlephOS" width="500">

# AlephOS em português

Aplicativo de produtividade pessoal que guarda seus dados no próprio dispositivo.

[Licença MIT](LICENSE) | [Versão original](https://os.neuman.dev) | [Código original](https://github.com/travisjneuman/neumanos) | [Documentação original](https://os.neuman.dev/create/platform/readme) | [Relatar problema](https://github.com/travisjneuman/neumanos/issues) | [Sugerir recurso](https://github.com/travisjneuman/neumanos/discussions)

<img src="public/images/screenshots/welcome_screenshot.png" alt="Tela de boas-vindas da versão original" width="48%"> <img src="public/images/screenshots/homepage_screenshot.png" alt="Painel da versão original" width="48%">
</div>

## O que é o AlephOS?

O AlephOS reúne anotações, tarefas, calendário, controle de horas e ferramentas de criação em um aplicativo web. Funciona sem cadastro e salva seus dados no navegador, usando IndexedDB. Você pode exportá-los para fazer backup ou mudar de navegador. O armazenamento disponível depende do navegador e do dispositivo.

O aplicativo tem código aberto e é gratuito. Recursos que consultam serviços externos, como previsão do tempo e provedores de IA, precisam de conexão à internet. Ao usá-los, os dados necessários são enviados ao serviço escolhido.

## Recursos

### Notas e organização do conhecimento

Editor de texto rico, suporte a Markdown, links entre notas com a sintaxe `[[nome da nota]]`, grafo de conexões feito com D3, notas diárias, etiquetas, comandos de barra e pesquisa no conteúdo.

### Tarefas e projetos

Quadros Kanban com colunas personalizadas e cartões que podem ser arrastados, subtarefas, prioridades, tarefas recorrentes e quatro tipos de dependência com intervalo de tempo. O gráfico de Gantt mostra a linha do tempo e o caminho crítico. O painel de projetos apresenta gráficos de trabalho restante, uso de recursos e velocidade da equipe. Também há controle de horas faturáveis e geração de faturas.

### Hábitos e rotina

Registro de hábitos com sequências de dias e mapas de frequência, cartões de estudo com revisão espaçada (algoritmo SM-2), missões diárias com XP, rotinas e integração com diário.

### Controle de horas

Um cronômetro na barra lateral acompanha o tempo em qualquer página. Registre horas por projeto, consulte resumos diários e semanais, gere relatórios mensais e exporte CSV. É possível editar registros manualmente ou em lote.

### Calendário

Visualizações por mês, semana, dia e agenda. Arraste eventos para reagendar, crie recorrências, receba lembretes no navegador e confira conflitos de horário. Há importação e exportação de arquivos ICS para uso com outros calendários. Os prazos das tarefas aparecem na agenda.

### Painel e widgets

A página inicial tem mais de 60 widgets que podem ser reorganizados. Há previsão do tempo, relógios, calculadoras, contagem regressiva, cotações, notícias, Pomodoro e resumos de notas, tarefas e eventos.

### Atividade e estatísticas

Veja as ações recentes em notas, tarefas, calendário e hábitos. Consulte mapas de frequência e tendências de produtividade.

### Terminal com IA

Conecte sua própria chave de API a um dos nove provedores: OpenRouter, OpenAI, Anthropic Claude, Google Gemini, Groq, Mistral, xAI Grok, DeepSeek ou Hugging Face. As chaves são armazenadas localmente com criptografia AES-256-GCM. O aplicativo tem entrada por voz, acesso ao contexto dos módulos e um terminal no navegador com integração de comandos por IA.

### Documentos, planilhas e apresentações

Crie documentos, planilhas, apresentações, diagramas e formulários. As planilhas têm mais de 390 fórmulas compatíveis com Excel, classificação, filtros, formatação condicional e tabelas dinâmicas. As apresentações têm editor de slides, oito modelos, animações e modo de apresentação. Há exportação em PDF, HTML, Markdown, CSV e PPTX, conforme o tipo de arquivo.

### Planejamento diário e foco

A página Hoje mostra a agenda, as tarefas, os hábitos e o tempo registrado. O modo Foco tem cronômetro em tela cheia, tarefa atual e atalhos de teclado.

### Modelos

Crie notas, tarefas e eventos de uma vez com modelos reutilizáveis (Ctrl+Shift+T). Use-os em reuniões, revisões semanais ou planejamento de projetos.

### Registro de energia

Registre seu nível de energia ao longo do dia e consulte sua relação com tarefas concluídas e sessões de foco.

### Automações

Crie regras para executar ações quando uma tarefa muda de status, um evento se aproxima ou um hábito é concluído.

### Biblioteca de links

Guarde favoritos em pastas, importe arquivos HTML de favoritos do navegador e encontre links duplicados. Os ícones dos sites ficam em cache local. Exporte seus favoritos no formato padrão quando quiser.

## Privacidade e backup

- Notas, tarefas, eventos e configurações são armazenados no navegador. Limpar os dados do site pode apagar o trabalho salvo.
- Não é necessário criar conta. A aplicação é estática e não exige servidor de banco de dados.
- As chaves de IA ficam criptografadas com senha de sessão no armazenamento local. São usadas para autenticar solicitações ao provedor escolhido.
- A versão original hospedada usa Cloudflare Web Analytics para estatísticas de acesso. Esta adaptação mantém a implementação original.
- Faça backups periódicos em Configurações e guarde o arquivo `.brain` em um local seguro.

## Como rodar esta adaptação no computador

Requisitos: Node.js 22 (versão indicada no projeto) e npm.

Abra um terminal na pasta do projeto:

```bash
npm install
npm run dev
```

Abra http://localhost:5173 no navegador. Para conferir os tipos, executar os testes unitários e gerar os arquivos de produção:

```bash
npm run type-check
npm test -- --run
npm run build
```

O build é gerado na pasta `dist/`. Para testá-lo localmente:

```bash
npm run preview
```

Use o endereço mostrado no terminal. O aplicativo pode ser instalado como PWA em navegadores compatíveis e funciona offline após carregar os recursos necessários.

## Tecnologias

| Parte | Tecnologia |
| --- | --- |
| Interface | React 19 |
| Linguagem | TypeScript 5.9 |
| Build | Vite 7 |
| Estilos | Tailwind CSS 4 |
| Estado e armazenamento | Zustand 5, Dexie 4 e IndexedDB |
| Editor de notas | Lexical |
| Documentos | TipTap / ProseMirror |
| Planilhas | formula.js e hot-formula-parser |
| Apresentações e diagramas | Konva |
| Gráficos | Recharts e D3 |
| Testes | Vitest e testes de navegador hospedados no GitHub Actions |
| Lint | ESLint 10 |

## Contribuições e créditos

O AlephOS é uma adaptação independente do [NeumanOS](https://github.com/travisjneuman/neumanos), para português do Brasil. Este repositório é mantido por ssrminizin-arch. O código original continua sob a [licença MIT](LICENSE), cujo aviso de copyright foi preservado.

Para contribuir com o projeto original, consulte [CONTRIBUTING.md](CONTRIBUTING.md). Os guias do projeto em `docs/` e os canais oficiais permanecem disponíveis no idioma original.

[GitHub](https://github.com/ssrminizin-arch/AlephOS) | [Issues](https://github.com/ssrminizin-arch/AlephOS/issues)
