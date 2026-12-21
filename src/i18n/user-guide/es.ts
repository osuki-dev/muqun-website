import type { UserGuide } from './types';

export const es: UserGuide = {
  "metaTitle": "Guía de usuario y referencia de Muqun",
  "metaDescription": "Guía completa para instalar el Gateway, emparejar tu teléfono, espacios de trabajo, barra de teclas del terminal, agentes de código (Antigravity, Claude Code, Codex, DeepSeek Harness, FX, GitHub Copilot CLI, Grok Build, OpenCode, Pi, Qoder CLI, T3 Code), temas y resolución de problemas.",
  "hero": {
    "badge": "GUÍA DE USUARIO · MANUAL DE REFERENCIA",
    "heading": "Todo lo que necesitas para tener tu máquina siempre a mano.",
    "lead": "Muqun conecta tu teléfono, tu tableta y Muqun Desktop directamente a tus propios ordenadores. Aprende a instalar y configurar el Gateway, usar sus terminales, preparar y dirigir tus agentes de código (Antigravity, Claude Code, Codex, DeepSeek Harness, FX, GitHub Copilot CLI, Grok Build, OpenCode, Pi, Qoder CLI y T3 Code), instalar temas y resolver problemas de conexión.",
    "startCta": "Empezar ↓",
    "diagnosticsCta": "Diagnóstico ↓",
    "issueCta": "Abrir una incidencia"
  },
  "contentsLabel": "En esta página",
  "contents": [
    {
      "id": "get-started",
      "label": "Primeros pasos",
      "nav": "Inicio",
      "meta": "Procedimiento · ~5 min",
      "desc": "Instalar el Gateway, elegir modo de inicio, emparejamiento QR y tailnet."
    },
    {
      "id": "terminal",
      "label": "El terminal",
      "nav": "Terminal",
      "meta": "integrado en el Gateway",
      "desc": "Espacios de trabajo, grupos, paneles, barra de teclas móviles y herramientas."
    },
    {
      "id": "agents",
      "label": "Agentes",
      "nav": "Agentes",
      "meta": "antigravity · claude code · codex · copilot · deepseek · fx · grok build · opencode · pi · qoder cli · t3",
      "desc": "Sesiones de agente frente a terminales, los agentes compatibles y cómo preparar cada uno en el host."
    },
    {
      "id": "sessions",
      "label": "Las sesiones de agente",
      "nav": "Sesiones",
      "meta": "Un banco de trabajo, once agentes",
      "desc": "Lo que ofrece cada sesión de agente — proyectos, modelos, comandos /, adjuntos, aprobaciones — y en qué se diferencian los agentes."
    },
    {
      "id": "gateway",
      "label": "Configurar el Gateway",
      "nav": "Pasarela",
      "meta": "Referencia config.json",
      "desc": "Claves de configuración, puertos, modos de servicio, autoarranque y atajos."
    },
    {
      "id": "themes",
      "label": "Temas",
      "nav": "Temas",
      "meta": "Temas predeterminados e importados",
      "desc": "Temas visuales, formato .muqun-theme, controles de opacidad y creación."
    },
    {
      "id": "troubleshooting",
      "label": "Resolución de problemas",
      "nav": "Depuración",
      "meta": "Diagnóstico y comprobaciones",
      "desc": "Verificaciones rápidas, errores de emparejamiento, códigos caducados y soluciones."
    },
    {
      "id": "contact",
      "label": "Contacto",
      "nav": "Contacto",
      "meta": "github · issues",
      "desc": "Lista para informes de errores, pautas de privacidad y seguridad."
    }
  ],
  "getStarted": {
    "eyebrow": "muqun-gateway",
    "heading": "Instala el Gateway y empareja tu teléfono.",
    "lead": "Muqun se comunica con un único programa en tu propio ordenador: el Gateway. Lo instalas allí, lo inicias y vinculas el teléfono una sola vez. No se requiere cuenta y nada tuyo pasa por nuestros servidores.",
    "steps": [
      {
        "title": "Ejecuta el instalador en tu ordenador",
        "body": "Coloca un binario único en ~/.local/bin/muqun-gateway, lo configura y abre la pantalla de emparejamiento en la primera ejecución. El Gateway incluye su propio terminal, así que no hay nada más que instalar. En Windows, ejecuta en su lugar el comando de PowerShell: instala en %LOCALAPPDATA%\\Programs\\muqun-gateway\\bin y registra también el servicio de inicio de sesión, así que el paso 2 ya está hecho; abre tú mismo el administrador de emparejamiento en el paso 3.",
        "commands": [
          {
            "code": "curl -fsSL https://muqun.dev/gateway.sh | sh",
            "label": "install"
          }
        ]
      },
      {
        "title": "Inícialo de una de estas dos formas",
        "body": "Puedes iniciarlo tú mismo o dejar que el sistema lo mantenga activo en segundo plano. Ambas opciones dejan el Gateway en funcionamiento; difieren en cómo responden al reiniciar el equipo.",
        "commands": [
          {
            "code": "muqun-gateway start",
            "label": "direct",
            "detail": "Se ejecuta en segundo plano y continúa activo tras cerrar el terminal, hasta que el ordenador se reinicie. muqun-gateway stop lo detiene."
          },
          {
            "code": "muqun-gateway service install",
            "label": "service",
            "detail": "Lo registra en el sistema de inicio de tu usuario (systemd en Linux, LaunchAgent en macOS, una tarea del Programador de tareas en Windows). Arranca al iniciar sesión y se recupera tras reinicios o caídas. muqun-gateway service uninstall elimina el servicio conservando los emparejamientos."
          }
        ],
        "note": "Elige solo una: si el servicio está instalado, detenerlo con stop será revertido de inmediato por el supervisor."
      },
      {
        "title": "Abre el administrador de emparejamiento",
        "body": "Sin importar el modo de inicio, este es el siguiente paso. El administrador es un panel a pantalla completa en el terminal que muestra el código QR, los procesos y los dispositivos con token activo.",
        "commands": [
          {
            "code": "muqun-gateway manage",
            "label": "pair"
          }
        ]
      },
      {
        "title": "Escanea e introduce el código",
        "body": "Escanea el código QR desde Muqun. El ordenador mostrará un código corto en formato XXXX-XXXX; introducirlo en la app completa el emparejamiento. Escanear no basta por sí solo: el código confirma tu identidad."
      }
    ],
    "requirements": [
      "macOS, Linux o Windows 10 1809 (Build 17763) o Windows 11 de 64 bits, en un ordenador propio.",
      "Nada más que instalar: el Gateway incluye su propio terminal y lo mantiene en marcha. En Windows el terminal es PowerShell y termina al desconectarte; los terminales que se conservan solo existen por ahora en macOS y Linux.",
      "Ambos dispositivos en la misma red privada. Tailscale es la opción recomendada (usa Tailscale Serve, nunca Funnel).",
      "Sin cuentas, sin suscripciones y sin servidores intermediarios nuestros."
    ],
    "pairingNote": "¿No puedes escanear? Escribe la dirección del Gateway manualmente en la app (el administrador muestra la dirección pública) e introduce el mismo código corto.",
    "codeNote": "El código es válido durante 5 minutos y se anula tras 8 intentos fallidos. Pulsa p en el administrador para generar un nuevo QR y código.",
    "networkBadge": "RED PRIVADA RECOMENDADA",
    "networkHeading": "Usa Tailscale en ambos dispositivos.",
    "networkBody": "Recomendamos encarecidamente conectar el teléfono y el ordenador del Gateway a la misma tailnet de Tailscale. Evita abrir puertos en el router y protege el Gateway de la red pública. Tailscale Serve puede añadir una dirección HTTPS privada (no utilices Tailscale Funnel con Muqun)."
  },
  "agents": {
    "eyebrow": "muqun-gateway agent",
    "heading": "Agentes.",
    "lead": "Un terminal es un shell en el que escribes. Una sesión de agente es una conversación con un agente de código que se ejecuta en tu ordenador — Antigravity, Claude Code, Codex, DeepSeek Harness, FX, GitHub Copilot CLI, Grok Build, OpenCode, Pi, Qoder CLI o T3 Code — y que la app dibuja como mensajes, tarjetas de herramienta y preguntas en lugar de una pantalla de texto. Los dos pasan por el mismo Gateway y la misma vinculación; se diferencian en con qué habla el Gateway por ti.",
    "versus": [
      {
        "term": "Un terminal",
        "detail": "El terminal propio del Gateway en el host. La app muestra lo que muestra el terminal, y las teclas que envías son las que recibe el programa, así que funciona cualquier programa, incluido un agente CLI que ejecutes a mano."
      },
      {
        "term": "Una sesión de agente",
        "detail": "Un agente con el que el Gateway habla por su propia API. Cada sesión pertenece a un agente y siempre vuelve a él. El banco de trabajo — modos, modelos, comandos de barra, skills, adjuntos, deshacer, compactación, ejecuciones en segundo plano — solo muestra lo que ese agente admite."
      }
    ],
    "supportedHeading": "Los once agentes",
    "supported": [
      {
        "name": "Claude Code",
        "id": "claude",
        "detail": "Activado por defecto. El Gateway ejecuta tu propio claude mediante el adaptador ACP oficial de Anthropic, claude-agent-acp — desde tu PATH, o descargado con npx la primera vez —, así que necesita Node.js 22 o posterior. Reutiliza el inicio de sesión que claude ya tiene y solo arranca cuando abres una sesión."
      },
      {
        "name": "Codex",
        "id": "codex",
        "detail": "Activado por defecto. El Gateway detecta codex en tu PATH, se vincula a su daemon compartido (iniciándolo si es necesario) y Codex usa el inicio de sesión que ya tienes. Si luego abres Codex tú mismo, ves los mismos hilos. Necesita Codex 0.163 o posterior."
      },
      {
        "name": "OpenCode",
        "id": "opencode",
        "detail": "Activado por defecto y sin configuración. El Gateway adopta un servicio de OpenCode que ya esté en marcha o inicia uno él mismo; necesita OpenCode 2. Tiene el banco de trabajo más completo de los once agentes, con deshacer, worktrees y shells en segundo plano incluidos."
      },
      {
        "name": "Antigravity",
        "id": "antigravity",
        "detail": "Activado por defecto en cuanto agy está en tu PATH. Ejecuta agy una vez en un terminal para iniciar sesión con tu cuenta de Google. Cada sesión obtiene su propio agy acp, que el Gateway libera tras una hora de inactividad."
      },
      {
        "name": "Grok Build",
        "id": "grok",
        "detail": "Activado por defecto en cuanto grok está en tu PATH. Sustituyó a Cursor CLI, y cursor sigue valiendo como su nombre en config.json. Inicia sesión una vez con grok login; cada sesión ejecuta su propio grok agent."
      },
      {
        "name": "Pi",
        "id": "pi",
        "detail": "Activado por defecto en cuanto pi está en tu PATH. Los proveedores y el inicio de sesión son los del propio Pi. Sus llamadas bash, edit y write esperan tu aprobación en la app, salvo que pi.approvals sea never."
      },
      {
        "name": "FX",
        "id": "fx",
        "detail": "Activado por defecto en cuanto fx está en tu PATH. Inicia sesión y configura FX en el host; cada sesión ejecuta su propio fx acp."
      },
      {
        "name": "Qoder CLI",
        "id": "qoder",
        "detail": "Activado por defecto en cuanto qodercli está en tu PATH. Inicia sesión en Qoder CLI en el host. Cada sesión ejecuta su propio qodercli --acp, aparte de un terminal o IDE de Qoder que tengas abierto."
      },
      {
        "name": "GitHub Copilot CLI",
        "id": "copilot",
        "detail": "Apagado hasta que pongas copilot.enabled en true en config.json. Entonces el Gateway ejecuta tu propio copilot, con su propio inicio de sesión y permisos guardados, y nunca inicia sesión ni cambia los ajustes de Copilot por ti."
      },
      {
        "name": "DeepSeek Harness",
        "id": "deepseek",
        "detail": "Apagado hasta que lo actives. muqun-gateway agent setup deepseek encuentra un Harness en ejecución; una vez activado, si no hay ninguno en marcha, el Gateway inicia uno él mismo. Sus modos son preajustes elegidos al crear una sesión; los adjuntos le llegan como archivos del host."
      },
      {
        "name": "T3 Code",
        "id": "t3",
        "detail": "Apagado hasta que el Gateway tenga una credencial para él. El Gateway se vincula una vez con un servidor de T3 Code en ejecución y guarda esa credencial. Admite adjuntos y aprobaciones; runtime_mode fija cuánto puede hacer sin preguntar."
      }
    ],
    "cliHeading": "Prepararlos desde la línea de comandos",
    "cliBody": "En el ordenador donde corre el Gateway. muqun-gateway agent comprueba cada agente desde tu shell y muestra su estado, versión y dirección, con el siguiente paso para los que no están listos. Termina con un código distinto de cero mientras un agente activado no se pueda usar, así que un script también puede comprobarlo.",
    "commands": [
      {
        "code": "muqun-gateway agent",
        "label": "status",
        "detail": "El estado de cada agente, con el siguiente paso."
      },
      {
        "code": "muqun-gateway agent setup t3",
        "label": "t3",
        "detail": "Vincula T3 Code. En la misma máquina emite una credencial con t3 auth session issue; añade --base-dir si T3 guarda sus datos en otro sitio. Para un T3 en otro host, ejecuta allí t3 pair y pasa el código con --token CODE."
      },
      {
        "code": "muqun-gateway agent setup deepseek",
        "label": "deepseek",
        "detail": "Encuentra un DeepSeek Harness en marcha y lo activa. Busca en los puertos 3080 y 19387; pasa --endpoint URL si el Harness está en otro lugar."
      },
      {
        "code": "muqun-gateway agent setup opencode",
        "label": "opencode",
        "detail": "No cambia nada. Muestra qué binario de OpenCode usaría el Gateway y su versión; necesita la 2.x."
      }
    ],
    "restartNote": "setup escribe config.json e indica si el Gateway en marcha debe reiniciarse para ver el cambio. Un Gateway instalado como servicio se reinicia por ti tras una confirmación (--yes la omite); si no, reinícialo tú.",
    "manualHeading": "A mano, en config.json",
    "manualBody": "Los mismos ajustes, por si prefieres escribirlos tú. Añade los bloques que necesites y reinicia el Gateway. Un código de t3 pair va en pairing_token; en el siguiente arranque el Gateway lo canjea una vez y ya no lo necesita. opencode.binary y codex.binary solo sirven para fijar un binario concreto.",
    "credentialNote": "La credencial de T3 se guarda en t3-credential.json, en el directorio de estado del Gateway (~/.local/share/muqun-gateway/ en Linux), y solo tú puedes leerla. Si T3 la revoca o caduca, vuelve a ejecutar agent setup t3.",
    "phoneHeading": "En el teléfono",
    "entries": [
      {
        "term": "Un mosaico por agente",
        "detail": "Inicio muestra un mosaico por cada agente que informa el Gateway, con el último que usaste primero. A partir de tres, el resto queda en Más agentes. Si hay más de uno listo, Nueva sesión pregunta cuál."
      },
      {
        "term": "Las preguntas llegan como notificaciones",
        "detail": "Cuando una sesión — también la de un subagente — te pide rellenar un formulario, cada teléfono vinculado recibe una notificación de que el agente necesita tu respuesta. Los permisos se notifican como antes."
      },
      {
        "term": "Requiere configuración",
        "detail": "El Gateway ve el agente pero no tiene credencial para él. El mosaico abre una guía con el comando exacto que ejecutar en el host; para T3 Code, t3 pair."
      },
      {
        "term": "Requiere actualización",
        "detail": "El agente habla un protocolo más nuevo del que conoce este Gateway. Actualiza el Gateway en ese ordenador volviendo a ejecutar el comando de instalación."
      },
      {
        "term": "No instalado, Sin conexión",
        "detail": "El agente no está en el host o no se está ejecutando. El mosaico dice cuál de las dos y abre una guía de inicio escrita para ese agente."
      },
      {
        "term": "Gateways anteriores",
        "detail": "Un Gateway anterior a 0.13 no ofrece multi_agent, así que la app se queda en modo de un solo agente con OpenCode y avisa cuando una función necesita un Gateway más reciente."
      }
    ]
  },
  "gateway": {
    "eyebrow": "config.json",
    "heading": "Configurar el Gateway.",
    "lead": "La mayoría de usuarios no necesitan abrir la configuración. Está disponible para casos concretos: cambiar de puerto, mantener el Gateway tras un reinicio o usar una ruta no estándar para OpenCode.",
    "configHeading": "El archivo de configuración",
    "configBody": "Es un archivo JSON generado durante la instalación. Modifícalo manualmente solo cuando necesites ajustar las claves indicadas y reinicia el Gateway después. En macOS se ubica en ~/Library/Application Support/muqun-gateway/. Los dispositivos vinculados y registros se guardan en ~/.local/share/muqun-gateway/.",
    "configPathLabel": "linux",
    "configPath": "~/.config/muqun-gateway/config.json",
    "configKeys": [
      {
        "term": "label",
        "detail": "El nombre que la aplicación muestra para este ordenador."
      },
      {
        "term": "listen",
        "detail": "El socket al que se vincula (host y puerto). Por defecto 0.0.0.0:23847 (o 127.0.0.1 si la dirección publicada es local)."
      },
      {
        "term": "public_url",
        "detail": "La dirección codificada en el QR de emparejamiento. Es preferible modificarla pulsando u en el administrador."
      },
      {
        "term": "transport_encryption",
        "detail": "Cifrado de transporte, por defecto required. Se aplica a los dispositivos vinculados en el futuro sin alterar los existentes."
      },
      {
        "term": "rich_agent_pushes",
        "detail": "Desactivado por defecto. Si se activa, las preguntas del agente se insertan en el cuerpo de la notificación (mostrando texto del terminal en la pantalla de bloqueo)."
      },
      {
        "term": "opencode.autostart",
        "detail": "Activado por defecto: el Gateway inicia OpenCode si no detecta ninguno en ejecución. Desactívalo con \"opencode\": { \"autostart\": false }."
      },
      {
        "term": "opencode.binary",
        "detail": "Ruta al binario de OpenCode. Si se omite, se busca en ~/.opencode/bin o en tu PATH."
      },
      {
        "term": "codex",
        "detail": "Agente de código Codex. Activado por defecto (enabled: true); el Gateway busca codex en tu PATH y se conecta al daemon compartido. Usa codex.binary para indicar un binario exacto, o desactívalo con enabled: false."
      },
      {
        "term": "deepseek",
        "detail": "DeepSeek Harness. Solo se conecta cuando enabled es true o se da un endpoint; token y secret si tu Harness los necesita. El Gateway nunca rastrea puertos para buscarlo."
      },
      {
        "term": "t3",
        "detail": "T3 Code. enabled, url (http://127.0.0.1:3773 por defecto) y, o bien pairing_token de t3 pair, o bien un token que ya tengas. runtime_mode fija su política de permisos; full-access por defecto."
      }
    ],
    "portsHeading": "Puertos y enlaces",
    "portsRows": [
      {
        "term": "Por defecto",
        "detail": "Un único puerto TCP: 23847."
      },
      {
        "term": "Cambiarlo",
        "detail": "Ejecuta muqun-gateway setup --port N y reinicia."
      },
      {
        "term": "Dónde escucha",
        "detail": "127.0.0.1 si la dirección es loopback, 0.0.0.0 en los demás casos."
      },
      {
        "term": "En una tailnet",
        "detail": "No requiere abrir puertos en el router, por eso lo recomendamos."
      }
    ],
    "modesHeading": "Dos formas de mantenerlo activo",
    "modes": [
      {
        "title": "Inicio manual directo",
        "label": "direct",
        "code": "muqun-gateway start",
        "rows": [
          {
            "term": "Inicio",
            "detail": "Cuando ejecutas el comando."
          },
          {
            "term": "Parada",
            "detail": "muqun-gateway stop o al reiniciar el equipo."
          },
          {
            "term": "Sobrevive al reinicio",
            "detail": "No."
          },
          {
            "term": "Desinstalación",
            "detail": "Nada que hacer, solo detener con stop."
          }
        ]
      },
      {
        "title": "Como servicio del sistema",
        "label": "service",
        "code": "muqun-gateway service install",
        "rows": [
          {
            "term": "Inicio",
            "detail": "Al iniciar sesión y tras caídas inesperadas."
          },
          {
            "term": "Parada",
            "detail": "Únicamente con service uninstall."
          },
          {
            "term": "Sobrevive al reinicio",
            "detail": "Sí."
          },
          {
            "term": "Desinstalación",
            "detail": "service uninstall (se conservan emparejamientos)."
          }
        ]
      }
    ],
    "modesNote": "Unidad de usuario de systemd en Linux, LaunchAgent en macOS, tarea del Programador de tareas en Windows. Nunca requiere permisos de root ni de administrador ni sale de tu directorio de usuario.",
    "autostartHeading": "Cómo arranca OpenCode",
    "autostartSteps": [
      "Comprueba si ya hay un servicio OpenCode sano en ejecución leyendo la dirección en ~/.local/state/opencode/service.json.",
      "Si lo encuentra, se conecta directamente a él y tus sesiones abiertas se mantienen intactas.",
      "En caso contrario, ejecuta opencode serve --service y supervisa el proceso detectando automáticamente cualquier cambio de puerto."
    ],
    "autostartNote": "¿No tienes OpenCode instalado? El sistema no conecta nada y solo la pantalla del agente mostrará desconexión; el terminal no se ve afectado.",
    "autostartOffLabel": "config.json",
    "autostartOff": "\"opencode\": { \"autostart\": false }",
    "managerHeading": "Panel de emparejamiento",
    "managerBody": "Se abre con muqun-gateway manage. Muestra procesos y dispositivos autorizados y admite estas teclas:",
    "managerKeys": [
      {
        "term": "p",
        "detail": "Mostrar de nuevo el QR para vincular otro dispositivo."
      },
      {
        "term": "x",
        "detail": "Revocar el acceso a un dispositivo seleccionado."
      },
      {
        "term": "u",
        "detail": "Editar la dirección codificada en el QR (a para volver a detectarla)."
      },
      {
        "term": "s / t",
        "detail": "Iniciar o detener el Gateway sin salir del administrador."
      },
      {
        "term": "e",
        "detail": "Cambiar el modo de cifrado para emparejamientos futuros."
      },
      {
        "term": "q",
        "detail": "Cerrar el administrador (nunca interrumpe tus sesiones de terminal)."
      }
    ],
    "capabilitiesHeading": "Compatibilidad con versiones anteriores",
    "capabilitiesBody": "La app pregunta al Gateway qué puede hacer en lugar de adivinarlo por su número de versión, y oculta lo que no está en vez de fallar. Así, un Gateway más antiguo sigue siendo un terminal perfectamente válido: pierdes las funciones más nuevas, no la conexión. Cuando una función necesita un Gateway más reciente, la app lo dice en lugar de ocultar la opción en silencio.",
    "upgradeHeading": "Actualizaciones",
    "upgradeBody": "Vuelve a ejecutar el mismo comando de instalación. Reemplaza el binario en su sitio, conserva la identidad de tu servidor, tu dirección y tu configuración, y tus dispositivos emparejados siguen emparejados. Los terminales siguen en marcha tras el reinicio. Los programas que un agente lanzó en segundo plano con su propio shell, no: inicia en un terminal todo lo que deba seguir en marcha.",
    "logsHeading": "Registros",
    "logsBody": "En modo directo y con LaunchAgent en macOS, los registros van a ~/.local/share/muqun-gateway/gateway.log. En Linux con systemd, se consultan con journalctl. Para mayor nivel de detalle define MUQUN_LOG=debug (o RUST_LOG=debug) antes de iniciar.",
    "logsCommandLabel": "linux · modo servicio",
    "logsCommand": "journalctl --user -u dev.osuki.muqun-gateway"
  },
  "terminal": {
    "eyebrow": "workspace · group.panel",
    "heading": "Tu terminal de verdad.",
    "lead": "Es tu terminal real, no una transcripción. El Gateway incluye su propio terminal y lo mantiene en marcha, así que la sesión que dejaste en tu escritorio es la que retomas, y cerrar la app no le cambia nada.",
    "shotAlt": "Un panel de nvim con un archivo TypeScript abierto, pestañas para Claude Code, nvim y zsh, y la barra de teclas sobre la entrada.",
    "entries": [
      {
        "term": "Espacios, grupos y terminales",
        "detail": "Tres niveles: espacio · grupo.panel. Un espacio es tu directorio de trabajo, un grupo reúne terminales y un terminal es una shell. Muqun muestra un terminal a la vez a pantalla completa para garantizar una lectura óptima."
      },
      {
        "term": "Moverte entre vistas",
        "detail": "Desliza la barra superior de título para cambiar de espacio. Las etiquetas sobre el campo de texto cambian de terminal dentro del mismo grupo."
      },
      {
        "term": "Procesos y panel lateral",
        "detail": "El panel lateral enumera todos los espacios, grupos y terminales de la máquina. Una pulsación prolongada abre opciones para cerrar de forma segura."
      },
      {
        "term": "Barra de teclas del terminal",
        "detail": "La barra sobre la entrada de texto incluye teclas esenciales que faltan en el teclado móvil: Esc, Tab, ⌃C, flechas, y teclas contextuales que cambian según el programa en ejecución (⇧TAB y ⌃O en Claude Code, :w y gg en nvim). Se puede desactivar en Ajustes → Terminal."
      },
      {
        "term": "Editor de comandos (Composer)",
        "detail": "Fuente monoespaciada, soporte multilínea y la tecla Intro añade saltos de línea: el envío se realiza mediante un botón para evitar pulsar comandos no deseados."
      },
      {
        "term": "Historial de salida",
        "detail": "Tira hacia abajo desde la parte superior del terminal para cargar el historial anterior. Si dejas el extremo en vivo, un botón flotante te devuelve al final al instante."
      },
      {
        "term": "Cambios (Changes)",
        "detail": "La vista git del directorio del panel, la misma hoja que usa una sesión de agente; consulta La hoja de Cambios más abajo. El botón lleva el número de archivos cambiados y solo aparece cuando el panel está dentro de un repositorio git y el Gateway puede servir diffs."
      },
      {
        "term": "Archivos (Files)",
        "detail": "Accede a los archivos creados durante tus sesiones (imágenes, código y documentos), legibles sin salir de la app."
      },
      {
        "term": "Abrir en el navegador",
        "detail": "Introduce el puerto de tu servidor de desarrollo y Muqun lo abrirá mediante la conexión segura existente sin exponerlo a Internet."
      },
      {
        "term": "Acciones rápidas",
        "detail": "Comandos guardados, prompts habituales y atajos de teclado, ordenados por frecuencia de uso. Personalizables en cualquier momento."
      }
    ],
    "changes": {
      "heading": "La hoja de Cambios",
      "lead": "Los paneles de terminal y las sesiones de agente comparten una misma hoja de Cambios. Ejecuta git en el host, en el directorio del panel o de la sesión.",
      "entries": [
        {
          "term": "El árbol",
          "detail": "Los archivos cambiados como árbol de carpetas, con el número de archivos y los totales de líneas. Los nombres largos se acortan por el medio para que la extensión siga visible, y las carpetas profundas dejan de sangrarse a partir del tercer nivel."
        },
        {
          "term": "Alcance",
          "detail": "El menú superior alterna entre los cambios sin confirmar y la comparación con la base de la rama: el merge-base con origin/HEAD o, si no, main o master."
        },
        {
          "term": "Los parches se cargan al abrir un archivo",
          "detail": "La lista no lleva diffs, así que incluso un cambio grande se abre rápido. Mostrar más contexto amplía el parche que estás leyendo."
        },
        {
          "term": "Descartar",
          "detail": "En el menú … de un archivo, tras una confirmación: un archivo con seguimiento se restaura y uno sin seguimiento se borra. El Gateway se niega cuando el repositorio es tu directorio personal y para cualquier ruta que salga del repositorio, incluido un enlace simbólico que apunte fuera."
        },
        {
          "term": "Con un Gateway anterior",
          "detail": "Comparar con la base y Descartar en un terminal necesitan un Gateway que ofrezca pane_vcs_files. Sin él, la hoja del terminal muestra el mismo árbol de cambios sin confirmar y nada más."
        }
      ]
    },
    "keyboard": {
      "heading": "El teclado de la tableta y las teclas extendidas",
      "lead": "En una tableta, el teclado en pantalla es un teclado entero: una franja de teclas de función que puedes ocultar, una fila de números, ctrl, alt y shift fijables (doble toque para bloquear) e Inicio, Fin, RePág y AvPág sobre las flechas. Las combinaciones fuera del juego clásico — Ctrl+Intro, Mayús+Intro, Ctrl+flechas, Alt+letra, teclas F — solo se envían cuando el Gateway dice que puede entregarlas.",
      "entries": [
        {
          "term": "Teclas que no puede enviar",
          "detail": "Una tecla que el Gateway no puede entregar aparece atenuada y lo dice al pulsarla. Mientras mantienes un modificador, se oscurecen las teclas que esa combinación no alcanza, y una combinación rechazada también gasta un modificador de un solo uso."
        }
      ]
    },
    "note": "Muqun actúa siempre como un observador seguro: abrir una sesión no altera tus ventanas y cerrar la app no interrumpe ninguna tarea."
  },
  "sessions": {
    "eyebrow": "un banco de trabajo · once agentes",
    "heading": "Sesiones de agente.",
    "lead": "Una interfaz creada específicamente para los agentes en vez de un simple terminal con un agente dentro: cambia de sesión con rapidez, visualiza diffs reales en las tarjetas de herramienta y responde a las preguntas del agente con un solo toque. Todos los agentes comparten el mismo banco de trabajo, y un control que un agente no admite simplemente no aparece.",
    "noSignInBadge": "EJECUCIÓN LOCAL · SIN CUENTA",
    "noSignInHeading": "Tus agentes hablan directamente con sus propios proveedores.",
    "noSignIn": "No requiere iniciar sesión. Muqun no maneja cuentas ni solicita claves API, porque quien se comunica con tu proveedor de modelos no es Muqun sino el agente en tu propio ordenador. Cada uno conserva el inicio de sesión, los proveedores, los modelos y las habilidades que ya configuraste para él, y el Gateway no almacena ni reenvía tus credenciales.",
    "prerequisitesHeading": "Requisitos",
    "prerequisites": [
      "Al menos uno de los once agentes en el mismo ordenador que el Gateway, con la sesión iniciada como suele hacerse en ese agente.",
      "Ese agente activado en el Gateway. La mayoría lo están por defecto; muqun-gateway agent muestra el estado de cada uno, con el siguiente paso para los que no están listos.",
      "Un Gateway reciente que admita sesiones de agente. Sin él, las fichas de agente simplemente no aparecen y el terminal no se ve afectado."
    ],
    "entries": [
      {
        "term": "Sesiones y subagentes",
        "detail": "Cada sesión tiene su propio contexto, se lista por proyecto o entre todos, y siempre queda ligada al agente con el que empezó. Cuando un agente inicia subagentes, estos se muestran indentados debajo de la sesión principal, así que una tarea que se ramificó sigue siendo algo legible."
      },
      {
        "term": "Proyectos",
        "detail": "Cambia el directorio de trabajo del agente al instante. Al elegir un proyecto se reanuda automáticamente su última sesión activa."
      },
      {
        "term": "Modelos y modos",
        "detail": "Consulta los modelos que el agente ofrece realmente, agrupados por proveedor cuando hay varios, con el tamaño de la ventana de contexto en cada fila. Los modos son los del propio agente — Build y Plan en OpenCode, modos de permisos en Claude Code, Autopilot en Copilot — y solo aparecen en los agentes que los tienen."
      },
      {
        "term": "Comandos / y habilidades",
        "detail": "Escribe / en la entrada de texto. Algunos comandos los resuelve directamente la app, como /new y /models; el resto vienen del agente en el ordenador anfitrión, que prevalece cuando los nombres coinciden. En los agentes que listan habilidades, estas aparecen en la misma lista y se marcan en la transcripción cuando se ejecuta una."
      },
      {
        "term": "Adjuntos y menciones con @",
        "detail": "Envía fotos o archivos. Las imágenes se recodifican para eliminar metadatos EXIF. Un agente que no puede recibir un archivo directamente lo recibe como archivo en el anfitrión. Escribe @ para vincular rápidamente archivos del proyecto."
      },
      {
        "term": "Permisos y preguntas",
        "detail": "Cuando el agente desea ejecutar comandos, escribir un archivo o leer fuera del proyecto, una tarjeta te indica de qué se trata y eliges entre Permitir, Permitir siempre o Denegar — las mismas tres palabras que en la notificación, así que también puedes responder desde la pantalla de bloqueo. Las preguntas del agente llegan como un pequeño formulario que rellenar. La aprobación automática usa el interruptor propio de cada agente y es para cuando estás mirando."
      },
      {
        "term": "Intervención y cola",
        "detail": "Mientras se ejecuta un turno, eliges —en los agentes que lo permiten— si lo que escribes interviene de inmediato o espera su turno en la cola, y un mensaje en cola se puede retirar antes de que salga. En OpenCode, además, una llamada a herramienta lenta puede enviarse a segundo plano y supervisarse desde una bandeja."
      },
      {
        "term": "Contexto y compactación",
        "detail": "La hoja de contexto muestra cuánto de la ventana del modelo está ocupado y los tokens que ha gastado esta sesión. En los agentes que compactan, un historial largo se resume, y la línea de tiempo marca dónde ocurrió y si fue automático."
      },
      {
        "term": "Deshacer (Undo)",
        "detail": "En OpenCode, /undo revierte el proyecto al estado previo a tu último mensaje; /redo cancela una reversión que no has conservado. Diseñado como comando y no como botón, a propósito. Los demás agentes todavía no tienen deshacer."
      }
    ],
        "note": "Las llamadas a herramientas aparecen como tarjetas interactivas: las ediciones muestran su diff unificado en línea, igual que en el visor de Cambios."
  },
  "themes": {
    "eyebrow": "muqun.dev/themes",
    "heading": "Temas.",
    "lead": "Cover Courier es el tema integrado por defecto. Instala temas claros y oscuros del catálogo, un archivo o un enlace para cambiar juntos imágenes y colores de app y terminal.",
    "entries": [
      {
        "term": "Temas predeterminados e importados",
        "detail": "Elige en Ajustes → Apariencia y selecciona Sistema, Claro u Oscuro. Las actualizaciones de temas importados renuevan el tema elegido y conservan tus preferencias de apariencia."
      },
      {
        "term": "Explorar el catálogo",
        "detail": "Explora los temas publicados en muqun.dev. La descarga no comienza hasta que abres un tema, mostrándote el tamaño del paquete de antemano."
      },
      {
        "term": "Estructura de un tema",
        "detail": "Un archivo .muqun-theme es un zip con un theme.json y una carpeta assets de imágenes. .muqun-theme.json es la versión solo de colores sin imágenes."
      },
      {
        "term": "Alcance de personalización",
        "detail": "Un tema define colores de app, terminal y ANSI, imágenes, iconos y opacidad. Escena de Inicio, fondo de página e imágenes del cuadro de Inicio tienen espacios separados para teléfono/tableta y claro/oscuro. Se admiten PNG, JPEG y WebP, pero no fuentes externas, SVG ni archivos de animación."
      },
      {
        "term": "Límites de tamaño",
        "detail": "Manifiesto de hasta 256 KiB, hasta 32 imágenes de máximo 8 MiB cada una y 25 MiB para el archivo comprimido final."
      },
      {
        "term": "Instalar desde archivo",
        "detail": "Abre un .muqun-theme desde Archivos, AirDrop o compartir, o usa «Importar archivo» en la pantalla de temas de la app."
      },
      {
        "term": "Instalar desde enlace",
        "detail": "Introduce una URL pública o un repositorio de GitHub. Se verifica la procedencia de las imágenes antes de descargar nada."
      },
      {
        "term": "Instalar desde el terminal",
        "detail": "Toca en una ruta .muqun-theme que aparezca en la salida de consola para ver una tarjeta de previsualización al instante."
      },
      {
        "term": "Vista previa antes de aplicar",
        "detail": "El tema se aplica temporalmente a toda la app para que puedas inspeccionarlo con total libertad antes de pulsar «Aplicar tema»."
      },
      {
        "term": "Opacidad del fondo",
        "detail": "Ajusta de forma independiente la opacidad del fondo de la app y del terminal para lograr transparencias agradables."
      },
      {
        "term": "Crear tu propio tema",
        "detail": "Los temas se escriben en archivos. Puedes pedirle a tu agente de IA mediante la habilidad integrada que cree la apariencia que deseas."
      },
      {
        "term": "Publicar en el catálogo",
        "detail": "El catálogo es un repositorio público de GitHub. Envía un Pull Request con tu carpeta para aparecer en muqun.dev en pocos minutos."
      },
      {
        "term": "Eliminar temas",
        "detail": "Desliza sobre un tema en la lista para desinstalarlo. En Ajustes → Almacenamiento puedes limpiar los temas en desuso."
      }
    ],
    "galleryLink": "Explorar el catálogo de temas"
  },
  "troubleshooting": {
    "eyebrow": "when it does not connect",
    "heading": "Resolución de problemas.",
    "lead": "La inmensa mayoría de incidencias se reducen a cuatro causas: el Gateway no está corriendo, la dirección no es accesible, se perdió el emparejamiento o OpenCode no está activo.",
    "checksHeading": "Comprobaciones rápidas",
    "checks": [
      {
        "term": "Emparejar ordenador",
        "detail": "Instala el Gateway en un ordenador propio, abre su panel de control y escanea el QR de emparejamiento en Muqun. El código de confirmación que aparece en el ordenador completa el emparejamiento."
      },
      {
        "term": "Corregir conexión",
        "detail": "Verifica que el Gateway más reciente está en ejecución. Comprueba que el teléfono y el ordenador pueden alcanzar la misma dirección privada y vuelve a abrir el servidor en Muqun."
      },
      {
        "term": "Eliminar dispositivo",
        "detail": "Borra el servidor en la pantalla de inicio de Muqun para retirar el acceso. También puedes revocarlo desde el administrador del Gateway."
      },
      {
        "term": "Restablecer notificaciones",
        "detail": "Activa los permisos de notificación en los ajustes del sistema y en Muqun. Vuelve a abrir el servidor para actualizar el token en el Gateway."
      }
    ],
    "entries": [
      {
        "term": "No se puede emparejar",
        "detail": "El error «Could not reach the gateway» significa que el teléfono no llega a la IP indicada en el QR. Comprueba muqun-gateway status y asegúrate de compartir la misma red Wi-Fi o tailnet de Tailscale. Si el Gateway está vinculado a 127.0.0.1 será inaccesible desde el exterior; cámbialo con u en el administrador."
      },
      {
        "term": "Código rechazado o caducado",
        "detail": "El código de 8 caracteres caduca a los 5 minutos o tras 8 intentos incorrectos. Pulsa p en el administrador para generar un nuevo QR y código. Se omiten caracteres confusos como 0, 1, I, L y O."
      },
      {
        "term": "Significado del punto de estado",
        "detail": "Un punto relleno indica respuesta comprobada (verde para ONLINE, gris para OFFLINE). Un círculo vacío con NOT CONNECTED indica que aún no se ha comprobado la conexión; pulsa en el servidor para conectar."
      },
      {
        "term": "Pide volver a emparejar",
        "detail": "El token del dispositivo se ha eliminado en el Gateway o su estado se ha reiniciado. Vuelve a escanear el QR; los demás ajustes de la app se mantendrán."
      },
      {
        "term": "No se encuentra OpenCode",
        "detail": "Si la pantalla del agente muestra OpenCode service offline, ejecuta opencode serve --service en el ordenador y pulsa Reintentar. Si ya está corriendo, define la ruta completa en config.json bajo opencode.binary."
      },
      {
        "term": "Modelos atenuados o sin gratuitos",
        "detail": "«Configurar en el host» indica que falta parametrizar ese proveedor en OpenCode. Si no ves modelos gratuitos, apaga el filtro de «Solo gratuitos» para ver toda la lista disponible."
      },
      {
        "term": "El agente solicita salir del proyecto",
        "detail": "Las tarjetas de solicitud muestran la ruta exacta involucrada para leer o escribir fuera del proyecto. Revisa la ruta con atención antes de conceder permiso."
      },
      {
        "term": "Falta el botón de Cambios",
        "detail": "Solo aparece cuando el terminal está dentro de un repositorio git y el Gateway es lo bastante reciente para servir diffs. Comparar con la base y Descartar necesitan Gateway 0.13 o posterior. Actualiza volviendo a ejecutar el comando de instalación."
      },
      {
        "term": "Requiere un Gateway más reciente",
        "detail": "La app pregunta al Gateway qué admite en lugar de adivinar, así que un Gateway antiguo pierde una función y conserva el terminal. La app avisa cuando una función necesita un Gateway más reciente; actualiza volviendo a ejecutar el comando de instalación."
      },
      {
        "term": "El host está tras un proxy",
        "detail": "Tu ordenador es el que conecta con los proveedores de IA. Si necesitas proxy para acceder a la red, configúralo en OpenCode dentro de esa máquina."
      },
      {
        "term": "Terminal no disponible",
        "detail": "El Gateway está en marcha, pero su terminal aún no responde. El Gateway inicia y reinicia su propio terminal, así que espera un momento y toca Reintentar. Mientras tanto, las sesiones de agente siguen funcionando."
      },
      {
        "term": "Un mosaico de agente dice Requiere configuración o Requiere actualización",
        "detail": "Ejecuta muqun-gateway agent en el host: indica el siguiente paso para cada agente. Requiere actualización significa que este Gateway es más antiguo que el protocolo del agente; vuelve a ejecutar el comando de instalación."
      },
      {
        "term": "Algo que inició un agente se ha detenido",
        "detail": "Los programas que un agente inicia en segundo plano con su propio shell —un servidor de desarrollo, un watcher— se detienen cuando el Gateway se reinicia o se actualiza. Inicia en un terminal todo lo que deba seguir en marcha, o pide al agente que use exec.run, que lo ejecuta en un terminal del Gateway que sobrevive a los reinicios."
      }
    ]
  },
  "contact": {
    "eyebrow": "github · issues",
    "heading": "¿Sigues con dudas?",
    "lead": "Abre una incidencia en GitHub. Es el canal principal para recibir sugerencias y corregir incidencias.",
    "reportHint": "Incluye la versión de la app, la del Gateway y la acción realizada justo antes del problema.",
    "issueCta": "Abrir una incidencia en GitHub",
    "safetyHeading": "Privacidad e informes seguros",
    "safetyBody": "El equipo de soporte nunca te solicitará tokens de acceso, transcripciones completas de terminal, código fuente confidencial ni códigos QR. Elimina cualquier dato sensible antes de adjuntar capturas o registros.",
    "safetyLink": "Leer la política de privacidad"
  }
};
