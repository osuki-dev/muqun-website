import type { UserGuide } from './types';

export const pt: UserGuide = {
  "metaTitle": "Guia do Usuário & Referência Muqun",
  "metaDescription": "Guia completo para instalar o Gateway, parear o celular, espaços de trabalho, barra de teclas do terminal, agentes de código (Antigravity, Claude Code, Codex, DeepSeek Harness, FX, GitHub Copilot CLI, Grok Build, OpenCode, Pi, Qoder CLI, T3 Code), temas e solução de problemas.",
  "hero": {
    "badge": "GUIA DO USUÁRIO · MANUAL DE REFERÊNCIA",
    "heading": "Tudo o que você precisa para ter sua máquina sempre à mão.",
    "lead": "O Muqun conecta seu celular, seu tablet e o Muqun Desktop diretamente aos seus próprios computadores. Saiba como instalar e configurar o Gateway, usar os terminais dele, configurar e guiar seus agentes de código (Antigravity, Claude Code, Codex, DeepSeek Harness, FX, GitHub Copilot CLI, Grok Build, OpenCode, Pi, Qoder CLI e T3 Code), instalar temas e resolver falhas de conexão.",
    "startCta": "Começar ↓",
    "diagnosticsCta": "Diagnóstico ↓",
    "issueCta": "Abrir um problema"
  },
  "contentsLabel": "Nesta página",
  "contents": [
    {
      "id": "get-started",
      "label": "Primeiros passos",
      "nav": "Início",
      "meta": "Procedimento · ~5 min",
      "desc": "Instalar o Gateway, escolher o modo de inicialização, pareamento por QR e tailnet."
    },
    {
      "id": "terminal",
      "label": "O terminal",
      "nav": "Terminal",
      "meta": "integrado no Gateway",
      "desc": "Espaços de trabalho, grupos, painéis, barra de teclas e ferramentas móveis."
    },
    {
      "id": "agents",
      "label": "Agentes",
      "nav": "Agentes",
      "meta": "antigravity · claude code · codex · copilot · deepseek · fx · grok build · opencode · pi · qoder cli · t3",
      "desc": "Sessões de agente e terminais, os agentes compatíveis e como preparar cada um no host."
    },
    {
      "id": "sessions",
      "label": "As sessões de agente",
      "nav": "Sessões",
      "meta": "Uma bancada, onze agentes",
      "desc": "O que cada sessão de agente oferece — projetos, modelos, comandos /, anexos, aprovações — e onde os agentes diferem."
    },
    {
      "id": "gateway",
      "label": "Configurar o Gateway",
      "nav": "Gateway",
      "meta": "Referência config.json",
      "desc": "Chaves de configuração, portas, modos de serviço, inicialização automática e atalhos."
    },
    {
      "id": "themes",
      "label": "Temas",
      "nav": "Temas",
      "meta": "Temas padrão e importados",
      "desc": "Temas visuais, formato .muqun-theme, controles de opacidade e criação."
    },
    {
      "id": "troubleshooting",
      "label": "Solução de problemas",
      "nav": "Depuração",
      "meta": "Diagnóstico e verificações",
      "desc": "Verificações rápidas, erros de pareamento, códigos expirados e correções."
    },
    {
      "id": "contact",
      "label": "Contato",
      "nav": "Contato",
      "meta": "github · issues",
      "desc": "Checklist para envio de relatórios, normas de privacidade e segurança."
    }
  ],
  "getStarted": {
    "eyebrow": "muqun-gateway",
    "heading": "Instale o Gateway e pareie seu celular.",
    "lead": "O Muqun se comunica com um único programa no seu próprio computador: o Gateway. Instale-o lá, inicie-o e pareie o celular uma única vez. Não é preciso criar conta e nada passa pelos nossos servidores.",
    "steps": [
      {
        "title": "Execute o instalador no seu computador",
        "body": "Coloca um binário único em ~/.local/bin/muqun-gateway, configura-o e abre a tela de pareamento na primeira execução. O Gateway traz o próprio terminal, então não há mais nada para instalar. No Windows, execute o comando do PowerShell: ele instala em %LOCALAPPDATA%\\Programs\\muqun-gateway\\bin e também registra o serviço de login, então o passo 2 já está feito; abra você mesmo o gerenciador de pareamento no passo 3.",
        "commands": [
          {
            "code": "curl -fsSL https://muqun.dev/gateway.sh | sh",
            "label": "install"
          }
        ]
      },
      {
        "title": "Inicie-o de uma de duas formas",
        "body": "Você pode iniciá-lo manualmente ou entregá-lo ao sistema para mantê-lo sempre ativo. As duas formas deixam o Gateway funcionando; a diferença é o comportamento depois que a máquina reinicia.",
        "commands": [
          {
            "code": "muqun-gateway start",
            "label": "direct",
            "detail": "Roda em segundo plano e continua ativo depois que você fecha o terminal, até o computador reiniciar. muqun-gateway stop o encerra."
          },
          {
            "code": "muqun-gateway service install",
            "label": "service",
            "detail": "Registra-o no sistema de inicialização do seu usuário (systemd no Linux, LaunchAgent no macOS, uma tarefa do Agendador de Tarefas no Windows). Inicia com a sessão e se recupera de falhas. muqun-gateway service uninstall remove o serviço mantendo os pareamentos."
          }
        ],
        "note": "Escolha apenas um: com o serviço instalado, pará-lo com stop será desfeito pelo supervisor."
      },
      {
        "title": "Abra o gerenciador de pareamento",
        "body": "Seja qual for o modo de inicialização, este é o próximo passo. O gerenciador é um painel em tela cheia no terminal que mostra o código QR, os processos e os dispositivos autorizados.",
        "commands": [
          {
            "code": "muqun-gateway manage",
            "label": "pair"
          }
        ]
      },
      {
        "title": "Leia o código QR e digite o código",
        "body": "Leia o código QR com o Muqun. O computador vai mostrar um código curto no formato XXXX-XXXX; digitá-lo no app conclui o processo. Ler o QR não basta por si só: o código confirma sua presença física."
      }
    ],
    "requirements": [
      "macOS, Linux ou Windows 10 1809 (Build 17763) ou Windows 11 de 64 bits, em um computador seu.",
      "Nada mais para instalar: o Gateway traz o próprio terminal e o mantém funcionando. No Windows, o terminal é o PowerShell e termina quando você se desconecta; terminais mantidos só existem por enquanto no macOS e no Linux.",
      "Os dois dispositivos na mesma rede privada. Recomendamos o Tailscale (use o Tailscale Serve, nunca o Funnel).",
      "Sem contas, sem assinaturas e sem intermediários nossos."
    ],
    "pairingNote": "Não consegue ler o QR? Digite à mão no app o endereço do Gateway (indicado no gerenciador) e informe o mesmo código curto.",
    "codeNote": "O código vale por 5 minutos e expira após 8 tentativas erradas. Pressione p no gerenciador para gerar um novo QR e um novo código.",
    "networkBadge": "REDE PRIVADA RECOMENDADA",
    "networkHeading": "Use o Tailscale nos dois dispositivos.",
    "networkBody": "Recomendamos fortemente colocar o celular e o computador do Gateway na mesma tailnet do Tailscale. Isso evita o redirecionamento de portas no roteador e mantém o Gateway fora da Internet pública. O Tailscale Serve permite adicionar um endereço HTTPS privado (não use o Tailscale Funnel para o Muqun)."
  },
  "agents": {
    "eyebrow": "muqun-gateway agent",
    "heading": "Agentes.",
    "lead": "Um terminal é um shell em que você digita. Uma sessão de agente é uma conversa com um agente de código que roda no seu computador — Antigravity, Claude Code, Codex, DeepSeek Harness, FX, GitHub Copilot CLI, Grok Build, OpenCode, Pi, Qoder CLI ou T3 Code — que o app desenha como mensagens, cartões de ferramenta e perguntas, e não como uma tela de texto. Os dois passam pelo mesmo Gateway e pelo mesmo pareamento; a diferença é com quem o Gateway fala por você.",
    "versus": [
      {
        "term": "Um terminal",
        "detail": "O terminal do próprio Gateway no host. O app mostra o que o terminal mostra, e as teclas que você envia são as que o programa recebe — por isso qualquer programa funciona, inclusive um agente CLI que você execute à mão."
      },
      {
        "term": "Uma sessão de agente",
        "detail": "Um agente com quem o Gateway fala pela API do próprio agente. Cada sessão pertence a um agente e sempre volta para ele. A bancada — modos, modelos, comandos de barra, skills, anexos, desfazer, compactação, execuções em segundo plano — mostra só o que aquele agente suporta."
      }
    ],
    "supportedHeading": "Os onze agentes",
    "supported": [
      {
        "name": "Claude Code",
        "id": "claude",
        "detail": "Ativado por padrão. O Gateway executa o seu próprio claude pelo adaptador ACP oficial da Anthropic, o claude-agent-acp — do seu PATH, ou baixado com npx na primeira vez —, por isso precisa do Node.js 22 ou mais recente. Ele reaproveita o login que o claude já tem e só inicia quando você abre uma sessão."
      },
      {
        "name": "Codex",
        "id": "codex",
        "detail": "Ativado por padrão. O Gateway descobre o codex no seu PATH, conecta-se ao daemon compartilhado (iniciando-o se necessário), e o Codex usa o login que você já tem. Se depois você abrir o Codex por conta própria, verá as mesmas conversas. Precisa do Codex 0.163 ou mais recente."
      },
      {
        "name": "OpenCode",
        "id": "opencode",
        "detail": "Ativado por padrão e sem configuração. O Gateway adota um serviço do OpenCode que já esteja rodando, ou inicia um ele mesmo; precisa do OpenCode 2. Tem a bancada mais completa dos onze agentes, com desfazer, worktrees e shells em segundo plano."
      },
      {
        "name": "Antigravity",
        "id": "antigravity",
        "detail": "Ativado por padrão assim que o agy está no seu PATH. Rode o agy uma vez em um terminal para entrar com sua conta Google. Cada sessão ganha o seu próprio agy acp, que o Gateway libera após uma hora ocioso."
      },
      {
        "name": "Grok Build",
        "id": "grok",
        "detail": "Ativado por padrão assim que o grok está no seu PATH. Ele substituiu a Cursor CLI, e cursor continua valendo como o nome dele no config.json. Entre uma vez com grok login; cada sessão roda o seu próprio grok agent."
      },
      {
        "name": "Pi",
        "id": "pi",
        "detail": "Ativado por padrão assim que o pi está no seu PATH. Provedores e login são do próprio Pi. As chamadas bash, edit e write dele esperam sua aprovação no app, a menos que pi.approvals seja never."
      },
      {
        "name": "FX",
        "id": "fx",
        "detail": "Ativado por padrão assim que o fx está no seu PATH. Entre e configure o FX no host; cada sessão roda o seu próprio fx acp."
      },
      {
        "name": "Qoder CLI",
        "id": "qoder",
        "detail": "Ativado por padrão assim que o qodercli está no seu PATH. Entre no Qoder CLI no host. Cada sessão roda o seu próprio qodercli --acp, separado de um terminal ou IDE do Qoder que você tenha aberto."
      },
      {
        "name": "GitHub Copilot CLI",
        "id": "copilot",
        "detail": "Desligado até você definir copilot.enabled como true no config.json. Aí o Gateway executa o seu próprio copilot, com o login e as permissões salvas dele, e nunca faz login nem altera as configurações do Copilot por você."
      },
      {
        "name": "DeepSeek Harness",
        "id": "deepseek",
        "detail": "Fica desligado até você ativá-lo. O muqun-gateway agent setup deepseek encontra um Harness em execução; depois de ativado, se nenhum estiver rodando, o Gateway inicia um ele mesmo. Os modos são predefinições escolhidas ao criar uma sessão; os anexos chegam como arquivos no host."
      },
      {
        "name": "T3 Code",
        "id": "t3",
        "detail": "Fica desligado até o Gateway ter uma credencial para ele. O Gateway faz o pareamento uma vez com um servidor do T3 Code em execução e guarda essa credencial. Ele aceita anexos e aprovações; o runtime_mode define quanto ele pode fazer sem perguntar."
      }
    ],
    "cliHeading": "Prepará-los pela linha de comando",
    "cliBody": "No computador onde roda o Gateway. muqun-gateway agent verifica cada agente a partir do seu shell e mostra estado, versão e endereço, com o próximo passo para os que não estão prontos. Ele sai com código diferente de zero enquanto um agente ativado não puder ser usado, então um script também pode verificar.",
    "commands": [
      {
        "code": "muqun-gateway agent",
        "label": "status",
        "detail": "O estado de cada agente, com o próximo passo."
      },
      {
        "code": "muqun-gateway agent setup t3",
        "label": "t3",
        "detail": "Faz o pareamento com o T3 Code. Na mesma máquina, emite uma credencial com t3 auth session issue — acrescente --base-dir se o T3 guarda os dados em outro lugar. Para um T3 em outro host, rode t3 pair lá e passe o código com --token CODE."
      },
      {
        "code": "muqun-gateway agent setup deepseek",
        "label": "deepseek",
        "detail": "Encontra um DeepSeek Harness em execução e o ativa. Procura nas portas 3080 e 19387; passe --endpoint URL se o Harness estiver em outro lugar."
      },
      {
        "code": "muqun-gateway agent setup opencode",
        "label": "opencode",
        "detail": "Não muda nada. Mostra qual binário do OpenCode o Gateway usaria e sua versão — precisa ser 2.x."
      }
    ],
    "restartNote": "setup grava o config.json e diz se o Gateway em execução precisa reiniciar para ver a mudança. Um Gateway instalado como serviço é reiniciado para você após uma confirmação (--yes pula a pergunta); caso contrário, reinicie-o você mesmo.",
    "manualHeading": "À mão, no config.json",
    "manualBody": "As mesmas configurações, para quem prefere escrevê-las. Acrescente os blocos de que precisa e reinicie o Gateway. Um código do t3 pair vai em pairing_token; na próxima inicialização o Gateway o troca uma vez e não precisa mais dele. opencode.binary e codex.binary servem só para fixar um binário específico.",
    "credentialNote": "A credencial do T3 fica em t3-credential.json, no diretório de estado do Gateway — ~/.local/share/muqun-gateway/ no Linux —, legível só por você. Se o T3 a revogar ou ela expirar, rode agent setup t3 de novo.",
    "phoneHeading": "No celular",
    "entries": [
      {
        "term": "Um bloco por agente",
        "detail": "A tela inicial mostra um bloco para cada agente que o Gateway informa, com o último usado primeiro. Passando de três, os demais ficam em Mais agentes. Quando mais de um está pronto, Nova sessão pergunta qual."
      },
      {
        "term": "Perguntas chegam como notificação",
        "detail": "Quando uma sessão — inclusive a de um subagente — pede que você preencha um formulário, cada celular pareado recebe uma notificação de que o agente precisa da sua resposta. Permissões continuam sendo notificadas."
      },
      {
        "term": "Precisa de configuração",
        "detail": "O Gateway vê o agente, mas não tem credencial para ele. O bloco abre um guia com o comando exato a rodar no host — para o T3 Code, t3 pair."
      },
      {
        "term": "Precisa de atualização",
        "detail": "O agente fala um protocolo mais novo do que este Gateway conhece. Atualize o Gateway nesse computador rodando de novo o comando de instalação."
      },
      {
        "term": "Não instalado, Offline",
        "detail": "O agente não está no host ou não está rodando. O bloco diz qual dos dois e abre um guia de início escrito para aquele agente."
      },
      {
        "term": "Gateways mais antigos",
        "detail": "Um Gateway anterior ao 0.13 não oferece multi_agent, então o app fica no modo de um só agente com o OpenCode e avisa quando um recurso precisa de um Gateway mais novo."
      }
    ]
  },
  "gateway": {
    "eyebrow": "config.json",
    "heading": "Configurar o Gateway.",
    "lead": "A maioria dos usuários nunca precisa editar esta configuração. Ela existe para casos específicos: mudar de porta, sobreviver a reinicializações ou definir caminhos incomuns para o OpenCode.",
    "configHeading": "O arquivo de configuração",
    "configBody": "Em formato JSON, é criado automaticamente durante a instalação. Edite-o apenas se precisar alterar as chaves abaixo e reinicie o Gateway depois. No macOS fica em ~/Library/Application Support/muqun-gateway/. Os dispositivos pareados e os logs ficam em ~/.local/share/muqun-gateway/.",
    "configPathLabel": "linux",
    "configPath": "~/.config/muqun-gateway/config.json",
    "configKeys": [
      {
        "term": "label",
        "detail": "O nome que o app mostra para este computador."
      },
      {
        "term": "listen",
        "detail": "O socket em que ele escuta (host e porta). Padrão 0.0.0.0:23847 (ou 127.0.0.1 se o endereço for local)."
      },
      {
        "term": "public_url",
        "detail": "O endereço codificado no QR de pareamento. É melhor alterá-lo com a tecla u no gerenciador."
      },
      {
        "term": "transport_encryption",
        "detail": "Criptografia de transporte, required por padrão. Afeta os próximos dispositivos a parear e mantém os atuais."
      },
      {
        "term": "rich_agent_pushes",
        "detail": "Desativado por padrão. Se ativado, as perguntas do agente vão no texto da notificação, expondo o terminal na tela de bloqueio."
      },
      {
        "term": "opencode.autostart",
        "detail": "Ativado por padrão: o Gateway inicia o OpenCode se não encontrar nenhum rodando. Você pode desativar com \"opencode\": { \"autostart\": false }."
      },
      {
        "term": "opencode.binary",
        "detail": "Caminho do binário do OpenCode a executar. Se omitido, procura em ~/.opencode/bin ou no PATH."
      },
      {
        "term": "codex",
        "detail": "Agente de código Codex. Ativado por padrão (enabled: true); o Gateway procura o codex no PATH e se conecta ao daemon compartilhado. Use codex.binary para definir um binário exato, ou desative com enabled: false."
      },
      {
        "term": "deepseek",
        "detail": "DeepSeek Harness. Só é conectado quando enabled é true ou um endpoint é informado; token e secret se o seu Harness precisar. O Gateway nunca varre portas atrás dele."
      },
      {
        "term": "t3",
        "detail": "T3 Code. enabled, url (http://127.0.0.1:3773 por padrão) e ou o pairing_token do t3 pair ou um token que você já tenha. runtime_mode define a política de permissões; full-access por padrão."
      }
    ],
    "portsHeading": "Portas e escuta",
    "portsRows": [
      {
        "term": "Padrão",
        "detail": "Uma única porta TCP: 23847."
      },
      {
        "term": "Alterar",
        "detail": "Execute muqun-gateway setup --port N e reinicie."
      },
      {
        "term": "Endereço de escuta",
        "detail": "127.0.0.1 se o endereço for loopback, 0.0.0.0 nos demais casos."
      },
      {
        "term": "Em uma tailnet",
        "detail": "Não exige abrir portas no roteador, daí a nossa recomendação."
      }
    ],
    "modesHeading": "Duas formas de manter rodando",
    "modes": [
      {
        "title": "Início manual direto",
        "label": "direct",
        "code": "muqun-gateway start",
        "rows": [
          {
            "term": "Inicia",
            "detail": "Quando você executa o comando."
          },
          {
            "term": "Para",
            "detail": "muqun-gateway stop ou quando o sistema reinicia."
          },
          {
            "term": "Sobrevive a reinicialização",
            "detail": "Não."
          },
          {
            "term": "Reversão",
            "detail": "Basta executar stop."
          }
        ]
      },
      {
        "title": "Como serviço do sistema",
        "label": "service",
        "code": "muqun-gateway service install",
        "rows": [
          {
            "term": "Inicia",
            "detail": "Ao entrar na sessão, e se recupera de falhas."
          },
          {
            "term": "Para",
            "detail": "Apenas através de service uninstall."
          },
          {
            "term": "Sobrevive a reinicialização",
            "detail": "Sim."
          },
          {
            "term": "Reversão",
            "detail": "service uninstall (pareamentos mantidos)."
          }
        ]
      }
    ],
    "modesNote": "Unidade de usuário do systemd no Linux, LaunchAgent no macOS, tarefa do Agendador de Tarefas no Windows. Nunca usa privilégios de root ou de administrador nem sai da sua pasta de usuário.",
    "autostartHeading": "Como o OpenCode é iniciado",
    "autostartSteps": [
      "Procura um serviço OpenCode saudável em execução lendo ~/.local/state/opencode/service.json.",
      "Se encontrar, conecta-se diretamente a ele e mantém as sessões existentes ativas.",
      "Caso contrário, inicia opencode serve --service e monitora o processo, adaptando-se a novas portas."
    ],
    "autostartNote": "Sem OpenCode no computador? Nada é conectado e apenas a tela do agente mostra o estado offline; o terminal não é afetado.",
    "autostartOffLabel": "config.json",
    "autostartOff": "\"opencode\": { \"autostart\": false }",
    "managerHeading": "Gerenciador de pareamento",
    "managerBody": "Aberto com muqun-gateway manage. Mostra processos e dispositivos autorizados, com os seguintes atalhos:",
    "managerKeys": [
      {
        "term": "p",
        "detail": "Mostrar novamente o código QR para parear outro celular."
      },
      {
        "term": "x",
        "detail": "Revogar o acesso de um dispositivo selecionado."
      },
      {
        "term": "u",
        "detail": "Editar o endereço do QR (a para voltar a detectar automaticamente)."
      },
      {
        "term": "s / t",
        "detail": "Iniciar ou parar o Gateway sem sair do gerenciador."
      },
      {
        "term": "e",
        "detail": "Alterar a política de criptografia de transporte para futuros pareamentos."
      },
      {
        "term": "q",
        "detail": "Fechar o gerenciador (nunca interrompe suas sessões de terminal)."
      }
    ],
    "capabilitiesHeading": "Compatibilidade com versões antigas",
    "capabilitiesBody": "O app pergunta ao Gateway o que ele consegue fazer em vez de adivinhar pelo número da versão, e oculta o que não existe em vez de falhar. Assim, um Gateway mais antigo continua sendo um terminal perfeitamente bom: você perde os recursos mais recentes, não a conexão. Quando um recurso precisa de um Gateway mais recente, o app avisa em vez de ocultar a opção em silêncio.",
    "upgradeHeading": "Atualização",
    "upgradeBody": "Basta executar novamente o mesmo comando de instalação. Ele substitui o binário no mesmo lugar, mantém a identidade do seu servidor, seu endereço e sua configuração, e seus dispositivos pareados continuam pareados. Os terminais continuam funcionando durante a reinicialização. Os programas que um agente iniciou em segundo plano com o próprio shell não: inicie em um terminal tudo o que precisa continuar funcionando.",
    "logsHeading": "Logs e diagnóstico",
    "logsBody": "No modo direto e com LaunchAgent no macOS, os logs são gravados em ~/.local/share/muqun-gateway/gateway.log. No Linux com systemd, consulte o journalctl. Para mais detalhes, use MUQUN_LOG=debug (ou RUST_LOG=debug).",
    "logsCommandLabel": "linux · modo serviço",
    "logsCommand": "journalctl --user -u dev.osuki.muqun-gateway"
  },
  "terminal": {
    "eyebrow": "workspace · group.panel",
    "heading": "Seu terminal de verdade.",
    "lead": "É o seu terminal de verdade, e não uma transcrição. O Gateway traz o próprio terminal e o mantém funcionando, então a sessão que você deixou na mesa é a sessão que você retoma, e fechar o app não muda nada nela.",
    "shotAlt": "Um painel nvim com um arquivo TypeScript aberto, abas Claude Code, nvim e zsh, e barra de teclas sobre o compositor.",
    "entries": [
      {
        "term": "Espaços, grupos e terminais",
        "detail": "Três níveis: espaço · grupo.painel. Um espaço é a sua pasta de trabalho, um grupo reúne terminais e um terminal é um shell. O Muqun mostra um terminal de cada vez em tela cheia para garantir a máxima legibilidade."
      },
      {
        "term": "Alternar entre visualizações",
        "detail": "Deslize a barra superior para mudar de espaço de trabalho. Os botões acima do campo de texto alternam entre os terminais do mesmo grupo."
      },
      {
        "term": "Processos e painel lateral",
        "detail": "O painel lateral lista todos os espaços, grupos e terminais da máquina. Um toque longo permite fechar janelas com segurança."
      },
      {
        "term": "Barra de teclas do terminal",
        "detail": "A faixa acima do campo de texto oferece teclas essenciais que faltam nos celulares: Esc, Tab, ⌃C, setas e teclas contextuais (atalhos de shell, ⇧TAB e ⌃O no Claude Code, :w e gg no nvim). Pode ser desativada em Ajustes → Terminal."
      },
      {
        "term": "Compositor de texto (Composer)",
        "detail": "Fonte monoespaçada, suporte a várias linhas e a tecla Enter insere quebras de linha: o envio é feito por botão para evitar execuções acidentais."
      },
      {
        "term": "Histórico de rolagem",
        "detail": "Puxe para baixo no topo do terminal para carregar o histórico anterior. Se você sair do fim da saída ao vivo, aparece um botão para voltar na hora."
      },
      {
        "term": "Alterações Git (Changes)",
        "detail": "A visão git do diretório do painel, a mesma folha que uma sessão de agente usa — veja A folha de Alterações abaixo. O botão mostra o número de arquivos alterados e só aparece quando o painel está dentro de um repositório git e o Gateway consegue servir diffs."
      },
      {
        "term": "Arquivos (Files)",
        "detail": "Navegue pelos arquivos gerados na sessão (imagens, código e documentos) sem precisar sair do app."
      },
      {
        "term": "Abrir no navegador",
        "detail": "Digite a porta do seu servidor de desenvolvimento e o Muqun o abre pelo túnel existente, sem expô-lo à Internet."
      },
      {
        "term": "Ações rápidas",
        "detail": "Comandos salvos, prompts frequentes e combinações de teclas, ordenados por relevância e editáveis a qualquer momento."
      }
    ],
    "changes": {
      "heading": "A folha de Alterações",
      "lead": "Painéis de terminal e sessões de agente compartilham uma mesma folha de Alterações. Ela roda git no host, no diretório do painel ou da sessão.",
      "entries": [
        {
          "term": "A árvore",
          "detail": "Os arquivos alterados como árvore de pastas, com a contagem de arquivos e os totais de linhas. Nomes longos são encurtados no meio para manter a extensão visível, e pastas profundas param de recuar depois de três níveis."
        },
        {
          "term": "Escopo",
          "detail": "O menu no topo alterna entre as alterações não confirmadas e a comparação com a base do branch — o merge-base com origin/HEAD, ou então main ou master."
        },
        {
          "term": "Patches carregam ao abrir um arquivo",
          "detail": "A lista não traz diffs, então mesmo uma alteração grande abre rápido. Mostrar mais contexto amplia o patch que você está lendo."
        },
        {
          "term": "Descartar",
          "detail": "No menu … de um arquivo, após confirmação: um arquivo rastreado é restaurado, um não rastreado é apagado. O Gateway recusa quando o repositório é o seu diretório pessoal e para qualquer caminho que saia do repositório — inclusive um link simbólico apontando para fora."
        },
        {
          "term": "Em um Gateway mais antigo",
          "detail": "Comparar com a base e Descartar no terminal exigem um Gateway que ofereça pane_vcs_files. Sem ele, a folha do terminal mostra a mesma árvore de alterações não confirmadas e nada mais."
        }
      ]
    },
    "keyboard": {
      "heading": "O teclado do tablet e as teclas estendidas",
      "lead": "No tablet, o teclado na tela é um teclado inteiro: uma faixa de teclas de função que pode ser ocultada, uma fileira de números, ctrl, alt e shift fixáveis (toque duplo para travar) e Home, End, Page Up e Page Down sobre as setas. Combinações fora do conjunto clássico — Ctrl+Enter, Shift+Enter, Ctrl+setas, Alt+letra, teclas F — só são enviadas quando o Gateway diz que consegue entregá-las.",
      "entries": [
        {
          "term": "Teclas que ele não consegue enviar",
          "detail": "Uma tecla que o Gateway não consegue entregar aparece esmaecida e avisa quando pressionada. Enquanto um modificador está pressionado, escurecem as teclas que aquela combinação não alcança, e uma combinação recusada também consome um modificador de uso único."
        }
      ]
    },
    "note": "O Muqun é sempre um observador: abrir uma sessão não mexe no layout e fechar o app não encerra nenhum processo em segundo plano."
  },
  "sessions": {
    "eyebrow": "uma bancada · onze agentes",
    "heading": "Sessões de agente.",
    "lead": "Uma interface criada especificamente para agentes em vez de um simples terminal com um agente dentro: alterne entre sessões, veja diffs reais nos cartões de ferramenta e responda às perguntas do agente com um toque. Todo agente tem a mesma bancada, e um controle que um agente não suporta simplesmente não aparece.",
    "noSignInBadge": "EXECUÇÃO LOCAL · SEM CONTA",
    "noSignInHeading": "Seus agentes falam diretamente com os próprios provedores.",
    "noSignIn": "Sem login. O Muqun não gerencia contas nem pede chaves de API, porque quem conversa com o seu provedor de modelos não é o Muqun, e sim o agente no seu computador. Cada um mantém o login, os provedores, os modelos e as habilidades que você já configurou para ele, e o Gateway não armazena credenciais.",
    "prerequisitesHeading": "Requisitos",
    "prerequisites": [
      "Pelo menos um dos onze agentes no mesmo computador que o Gateway, com login feito do jeito habitual desse agente.",
      "Esse agente ativado no Gateway. A maioria já vem ativada; o muqun-gateway agent mostra o estado de cada um, com o próximo passo para os que não estão prontos.",
      "Gateway recente compatível com sessões de agente. Sem isso, os blocos de agente simplesmente não aparecem e o terminal não é afetado."
    ],
    "entries": [
      {
        "term": "Sessões e subagentes",
        "detail": "Cada sessão tem seu próprio contexto independente, listada por projeto ou em todos, e sempre ligada ao agente com que começou. Quando um agente cria subagentes, eles aparecem recuados sob a sessão principal, e uma tarefa que se ramificou continua sendo algo legível."
      },
      {
        "term": "Projetos",
        "detail": "Mude a pasta de trabalho do agente com facilidade. Escolher um projeto reabre na hora a última sessão ativa dele."
      },
      {
        "term": "Modelos e modos",
        "detail": "Veja os modelos que o agente realmente oferece, agrupados por provedor quando há vários, com a janela de contexto em cada linha. Os modos são do próprio agente — Build e Plan no OpenCode, modos de permissão no Claude Code, Autopilot no Copilot — e só aparecem nos agentes que os têm."
      },
      {
        "term": "Comandos / e habilidades",
        "detail": "Digite / no campo de texto. Alguns comandos são resolvidos diretamente pelo app, como /new e /models; os demais vêm do agente no host, que vence quando os nomes colidem. Nos agentes que listam habilidades, elas aparecem na mesma lista e são marcadas na transcrição quando uma é executada."
      },
      {
        "term": "Anexos e menções com @",
        "detail": "Envie fotos ou arquivos. As imagens são recodificadas para eliminar metadados EXIF. Um agente que não consegue receber um arquivo diretamente o recebe como arquivo no host. Use @ para referenciar arquivos do projeto."
      },
      {
        "term": "Permissões e perguntas",
        "detail": "Quando o agente precisa executar comandos, escrever arquivos ou ler fora do projeto, o cartão diz o que é e você responde Permitir, Permitir sempre ou Negar — as mesmas três palavras da notificação, então dá para responder pela tela de bloqueio. As perguntas do agente chegam como um pequeno formulário para preencher. A aprovação automática usa o interruptor próprio de cada agente e serve para quando você está acompanhando."
      },
      {
        "term": "Intervenção e fila",
        "detail": "Enquanto um turno está rodando, você escolhe — nos agentes que permitem — se o que digita intervém na hora ou entra na fila atrás dele, e uma mensagem na fila pode ser recolhida antes de sair. No OpenCode, uma chamada de ferramenta demorada também pode ir para segundo plano e ser acompanhada em uma bandeja."
      },
      {
        "term": "Contexto e compactação",
        "detail": "A folha de contexto mostra quanto da janela do modelo está ocupado e os tokens gastos por esta sessão. Nos agentes que compactam, um histórico longo é resumido, e a linha do tempo marca onde isso aconteceu e se foi automático."
      },
      {
        "term": "Desfazer (Undo)",
        "detail": "No OpenCode, /undo restaura o projeto ao estado anterior à sua última mensagem; /redo cancela um recuo que você não manteve. É um comando, e não um botão, de propósito. Os outros agentes ainda não têm desfazer."
      }
    ],
        "note": "As chamadas de ferramentas aparecem como cartões: as edições mostram seu diff unificado, exatamente como na tela Alterações."
  },
  "themes": {
    "eyebrow": "muqun.dev/themes",
    "heading": "Temas.",
    "lead": "Cover Courier é o tema integrado padrão. Instale temas claros e escuros do catálogo, de um arquivo ou link para mudar juntos imagens e cores do aplicativo e terminal.",
    "entries": [
      {
        "term": "Temas padrão e importados",
        "detail": "Escolha em Ajustes → Aparência e use Sistema, Claro ou Escuro. Atualizações de temas importados renovam o tema escolhido e preservam suas preferências de aparência."
      },
      {
        "term": "Explorar o catálogo",
        "detail": "Consulte o catálogo oficial em muqun.dev. Os downloads só começam quando você abre um item, com o tamanho do arquivo indicado antes."
      },
      {
        "term": "Estrutura de um tema",
        "detail": "Um arquivo .muqun-theme é um zip com theme.json e uma pasta assets de imagens. .muqun-theme.json é a variante sem imagens."
      },
      {
        "term": "Personalizações suportadas",
        "detail": "Um tema define cores do aplicativo, terminal e ANSI, imagens, ícones e opacidade. Cena inicial, fundo de página e arte do campo inicial têm espaços separados para celular/tablet e claro/escuro. Aceita PNG, JPEG e WebP, mas não fontes externas, SVG ou arquivos de animação."
      },
      {
        "term": "Limites de tamanho",
        "detail": "Manifesto até 256 KiB, até 32 imagens com máximo de 8 MiB cada e 25 MiB para o pacote final."
      },
      {
        "term": "Instalar a partir de arquivo",
        "detail": "Abra um .muqun-theme pelo app Arquivos, pelo AirDrop ou pelo compartilhamento, ou use «Importar arquivo» nos ajustes de tema."
      },
      {
        "term": "Instalar a partir de link",
        "detail": "Informe uma URL pública ou um repositório do GitHub. O domínio de origem das imagens é validado antes do download."
      },
      {
        "term": "Instalar a partir do terminal",
        "detail": "Toque em um caminho .muqun-theme na saída do terminal para abrir um cartão de pré-visualização imediata."
      },
      {
        "term": "Pré-visualização antes de aplicar",
        "detail": "O tema é aplicado temporariamente ao app inteiro para que você possa navegar à vontade antes de tocar em «Aplicar tema»."
      },
      {
        "term": "Opacidade do fundo",
        "detail": "Ajuste de forma independente a opacidade do fundo da interface e do terminal para criar efeitos de transparência agradáveis."
      },
      {
        "term": "Crie seu próprio tema",
        "detail": "Os temas são arquivos de configuração. Você pode pedir ao seu agente, pela habilidade incluída, que crie o estilo que você quer."
      },
      {
        "term": "Publicar no catálogo",
        "detail": "O catálogo é um repositório público no GitHub. Envie um Pull Request para aparecer em muqun.dev em poucos minutos."
      },
      {
        "term": "Remover temas",
        "detail": "Deslize sobre um tema na lista para removê-lo. Em Ajustes → Armazenamento você pode limpar todos os temas não usados."
      }
    ],
    "galleryLink": "Explorar o catálogo de temas"
  },
  "troubleshooting": {
    "eyebrow": "when it does not connect",
    "heading": "Solução de problemas.",
    "lead": "A grande maioria das falhas de conexão tem uma de quatro causas: o Gateway não está rodando, o endereço está inacessível, o pareamento foi perdido ou o OpenCode está fora do ar.",
    "checksHeading": "Verificações rápidas",
    "checks": [
      {
        "term": "Parear computador",
        "detail": "Instale o Gateway em um computador seu, abra o gerenciador e leia o QR de pareamento no Muqun. O código de confirmação mostrado no computador conclui o pareamento."
      },
      {
        "term": "Corrigir conexão",
        "detail": "Verifique se a versão mais recente do Gateway está ativa. Confirme que o celular e o computador alcançam o mesmo endereço privado e depois abra o servidor de novo no Muqun."
      },
      {
        "term": "Remover dispositivo",
        "detail": "Apague o servidor na tela inicial do Muqun para retirar a autorização. Você também pode fazer isso no gerenciador do Gateway."
      },
      {
        "term": "Restabelecer notificações",
        "detail": "Ative as permissões de notificação no celular e no Muqun. Abra o servidor de novo para registrar o novo token."
      }
    ],
    "entries": [
      {
        "term": "Não consegue parear",
        "detail": "O erro «Could not reach the gateway» significa que o celular não alcança o IP do QR. Verifique com o comando muqun-gateway status e confira se os dois estão no mesmo Wi-Fi ou na mesma tailnet do Tailscale. Se o Gateway estiver escutando em 127.0.0.1, ele não vai receber conexões externas; corrija com u no gerenciador."
      },
      {
        "term": "Código recusado ou expirado",
        "detail": "O código de 8 caracteres expira depois de 5 minutos ou 8 tentativas erradas. Pressione p no gerenciador para gerar um novo código. Os caracteres ambíguos (0, 1, I, L, O) foram omitidos."
      },
      {
        "term": "Significado da luz de status",
        "detail": "Ponto preenchido significa resposta confirmada (verde: ONLINE, cinza: OFFLINE). Círculo vazio com NOT CONNECTED indica que o teste ainda não foi feito; basta tocar para abrir."
      },
      {
        "term": "Pede novo pareamento",
        "detail": "O token deste aparelho foi revogado ou perdido em uma limpeza do Gateway. Basta ler o código QR de novo."
      },
      {
        "term": "OpenCode não encontrado",
        "detail": "Se a tela do agente indicar OpenCode service offline, rode opencode serve --service no computador e toque em Tentar de novo. Se ele já estiver rodando, informe o caminho absoluto em config.json, em opencode.binary."
      },
      {
        "term": "Modelos em cinza ou sem opções grátis",
        "detail": "«Configurar no host» indica que o provedor não está configurado no OpenCode. Se você não vir modelos grátis, desligue o filtro «Apenas grátis». O Muqun não cobra nada pelo uso dos modelos."
      },
      {
        "term": "O agente quer sair do projeto",
        "detail": "Os pedidos de leitura ou escrita fora do projeto mostram o caminho exato. Avalie o caminho antes de conceder a permissão."
      },
      {
        "term": "Falta o botão Alterações",
        "detail": "Ele só aparece quando o terminal está dentro de um repositório git e o Gateway é novo o bastante para servir diffs. Comparar com a base e Descartar exigem Gateway 0.13 ou posterior. Atualize rodando de novo o comando de instalação."
      },
      {
        "term": "Requer um Gateway mais recente",
        "detail": "O app pergunta ao Gateway o que ele suporta em vez de adivinhar, por isso um Gateway antigo perde um recurso e mantém o terminal. O app avisa quando um recurso precisa de um Gateway mais recente; atualize executando de novo o comando de instalação."
      },
      {
        "term": "O computador está atrás de um proxy",
        "detail": "É o seu computador que se comunica com os provedores de IA. Se você precisar de proxy, configure-o no OpenCode na própria máquina."
      },
      {
        "term": "Terminal indisponível",
        "detail": "O Gateway está ativo, mas o terminal dele ainda não responde. O Gateway inicia e reinicia o próprio terminal, então espere um momento e toque em Repetir. Enquanto isso, as sessões de agente continuam funcionando."
      },
      {
        "term": "Um bloco de agente diz Precisa de configuração ou Precisa de atualização",
        "detail": "Rode muqun-gateway agent no host: ele indica o próximo passo de cada agente. Precisa de atualização quer dizer que este Gateway é mais antigo que o protocolo do agente — rode de novo o comando de instalação."
      },
      {
        "term": "Algo que um agente iniciou parou",
        "detail": "Os programas que um agente inicia em segundo plano com o próprio shell — um servidor de desenvolvimento, um watcher — param quando o Gateway reinicia ou é atualizado. Inicie em um terminal tudo o que precisa continuar funcionando, ou peça ao agente que use exec.run, que o executa em um terminal do Gateway que sobrevive às reinicializações."
      }
    ]
  },
  "contact": {
    "eyebrow": "github · issues",
    "heading": "Ainda com dúvidas?",
    "lead": "Abra um problema no GitHub. É o canal principal para receber sugestões e resolver falhas.",
    "reportHint": "Informe a versão do app, a versão do Gateway e a ação feita logo antes do problema.",
    "issueCta": "Abrir um problema no GitHub",
    "safetyHeading": "Privacidade e segurança nos relatórios",
    "safetyBody": "O suporte nunca vai pedir tokens de acesso, saídas completas de terminal, código confidencial ou códigos QR. Remova qualquer dado sensível antes de anexar imagens ou logs.",
    "safetyLink": "Ler a política de privacidade"
  }
};
