import type { UserGuide } from './types';

export const de: UserGuide = {
  "metaTitle": "Muqun Benutzerhandbuch & Referenz",
  "metaDescription": "Vollständige Anleitung zu Gateway-Installation, Handy-Kopplung, Workspaces, Terminal-Bedienelementen, Coding-Agenten (Antigravity, Claude Code, Codex, DeepSeek Harness, FX, GitHub Copilot CLI, Grok Build, OpenCode, Pi, Qoder CLI, T3 Code), Themes und Fehlerdiagnose.",
  "hero": {
    "badge": "BENUTZERHANDBUCH · REFERENZMANUAL",
    "heading": "Alles, was du brauchst, um deinen Rechner stets griffbereit zu haben.",
    "lead": "Muqun verbindet dein Smartphone, dein Tablet und Muqun Desktop direkt mit deinen eigenen Rechnern. Erfahre, wie du das Gateway installierst und einrichtest, seine Terminals nutzt, deine Coding-Agenten einrichtest und steuerst — Antigravity, Claude Code, Codex, DeepSeek Harness, FX, GitHub Copilot CLI, Grok Build, OpenCode, Pi, Qoder CLI und T3 Code —, Themes installierst und Verbindungsfehler behebst.",
    "startCta": "Erste Schritte ↓",
    "diagnosticsCta": "Fehlerdiagnose ↓",
    "issueCta": "Issue eröffnen"
  },
  "contentsLabel": "Auf dieser Seite",
  "contents": [
    {
      "id": "get-started",
      "label": "Erste Schritte",
      "nav": "Start",
      "meta": "Ablauf · ca. 5 Min.",
      "desc": "Gateway installieren, Startmodus wählen, QR-Kopplung und Tailnet-Einrichtung."
    },
    {
      "id": "terminal",
      "label": "Das Terminal",
      "nav": "Terminal",
      "meta": "im Gateway eingebaut",
      "desc": "Workspaces, Gruppen, Panels, mobile Tastenleiste und Entwickler-Tools."
    },
    {
      "id": "agents",
      "label": "Agenten",
      "nav": "Agenten",
      "meta": "antigravity · claude code · codex · copilot · deepseek · fx · grok build · opencode · pi · qoder cli · t3",
      "desc": "Agentensitzungen gegenüber Terminals, die unterstützten Agenten und ihre Einrichtung auf dem Host."
    },
    {
      "id": "sessions",
      "label": "Agentensitzungen",
      "nav": "Sitzungen",
      "meta": "Eine Werkbank, elf Agenten",
      "desc": "Was jede Agentensitzung bietet — Projekte, Modelle, Slash-Befehle, Anhänge, Freigaben — und worin sich die Agenten unterscheiden."
    },
    {
      "id": "gateway",
      "label": "Gateway-Konfiguration",
      "nav": "Gateway",
      "meta": "config.json Referenz",
      "desc": "Konfigurationsschlüssel, Ports, Dienstmodi, Autostart und Manager-Tastenkürzel."
    },
    {
      "id": "themes",
      "label": "Themes",
      "nav": "Themes",
      "meta": "Standard und importierte Themes",
      "desc": "Visuelle Themes, .muqun-theme Paketformat, Deckkraft-Regler und Erstellung."
    },
    {
      "id": "troubleshooting",
      "label": "Fehlerbehebung",
      "nav": "Diagnose",
      "meta": "Diagnose & Prüfungen",
      "desc": "Schnellprüfungen, Kopplungsfehler, abgelaufene Codes und häufige Abhilfen."
    },
    {
      "id": "contact",
      "label": "Kontakt",
      "nav": "Kontakt",
      "meta": "github · issues",
      "desc": "Issue-Checkliste, Richtlinien zur sicheren Meldung und Datenschutz."
    }
  ],
  "getStarted": {
    "eyebrow": "muqun-gateway",
    "heading": "Installiere das Gateway und kopple dein Handy.",
    "lead": "Muqun kommuniziert mit einem einzigen Programm auf deinem eigenen Rechner: dem Gateway. Du installierst es dort, startest es und koppelst das Smartphone einmalig. Es gibt kein Benutzerkonto und nichts von dir passiert unsere Server.",
    "steps": [
      {
        "title": "Starte das Installationsskript auf deinem Rechner",
        "body": "Es legt eine einzelne Binärdatei unter ~/.local/bin/muqun-gateway ab, konfiguriert sie und öffnet beim ersten Start den Kopplungsbildschirm. Das Gateway bringt sein eigenes Terminal mit, du musst also nichts weiter installieren. Unter Windows führst du stattdessen den PowerShell-Befehl aus: Er installiert nach %LOCALAPPDATA%\\Programs\\muqun-gateway\\bin und registriert auch den Anmeldedienst, Schritt 2 ist damit schon erledigt; den Kopplungs-Manager in Schritt 3 öffnest du selbst.",
        "commands": [
          {
            "code": "curl -fsSL https://muqun.dev/gateway.sh | sh",
            "label": "install"
          }
        ]
      },
      {
        "title": "Starte es auf eine von zwei Arten",
        "body": "Entweder startest du es selbst oder übergibst es dem Betriebssystem zur permanenten Überwachung. Beide Wege führen zu einem laufenden Gateway; der Unterschied liegt im Verhalten bei einem Neustart.",
        "commands": [
          {
            "code": "muqun-gateway start",
            "label": "direct",
            "detail": "Läuft im Hintergrund und bleibt auch nach dem Schließen des Terminals aktiv — bis der Rechner neu startet. muqun-gateway stop beendet es."
          },
          {
            "code": "muqun-gateway service install",
            "label": "service",
            "detail": "Registriert es beim Init-System deines Benutzers — als systemd-User-Unit unter Linux LaunchAgent unter macOS oder Aufgabe in der Aufgabenplanung unter Windows. Startet bei der Anmeldung und kehrt nach einem Absturz oder Neustart automatisch zurück. muqun-gateway service uninstall entfernt die Registrierung und behält Kopplungen bei."
          }
        ],
        "note": "Wähle genau eine Option: Wenn der Dienst installiert ist, wird ein manuelles stop vom Supervisor sofort wieder rückgängig gemacht."
      },
      {
        "title": "Öffne das Verwaltungsfenster",
        "body": "Ganz gleich, wie du es gestartet hast: Das ist der nächste Schritt. Der Manager ist ein Vollbild-Panel in deinem Terminal, das den QR-Code, aktive Prozesse und jedes aktuell berechtigte Gerät anzeigt. Der Installer öffnet ihn beim ersten Mal automatisch; mit diesem Befehl kehrst du dorthin zurück.",
        "commands": [
          {
            "code": "muqun-gateway manage",
            "label": "pair"
          }
        ]
      },
      {
        "title": "Scanne den QR-Code und tippe den Code ein",
        "body": "Scanne den QR-Code in Muqun. Der Rechner zeigt daraufhin einen kurzen Code im Format XXXX-XXXX an; die Eingabe in der App schließt die Kopplung ab. Das Scannen allein koppelt das Handy noch nicht — der Code beweist, dass die Person mit dem Handy du selbst bist."
      }
    ],
    "requirements": [
      "macOS, Linux oder 64-Bit-Windows 10 1809 (Build 17763) oder Windows 11 auf einem Rechner, den du selbst verwaltest.",
      "Sonst nichts zu installieren: Das Gateway bringt sein eigenes Terminal mit und hält es am Laufen. Unter Windows ist das Terminal PowerShell und endet, wenn du die Verbindung trennst; bleibende Terminals gibt es vorerst nur unter macOS und Linux.",
      "Beide Geräte im selben privaten Netzwerk. Tailscale ist der empfohlene Weg; verwende Tailscale Serve, niemals Funnel.",
      "Kein Konto, kein Abonnement und kein zwischengeschaltetes Relais von uns."
    ],
    "pairingNote": "Kannst du nicht scannen? Gib die Gateway-Adresse in der App manuell ein (der Manager gibt die veröffentlichte Adresse aus) und tippe denselben Bestätigungscode ein.",
    "codeNote": "Der Code ist fünf Minuten gültig und verfällt nach acht Fehlversuchen. Drücke im Manager p, um einen frischen QR-Code und Bestätigungscode zu generieren.",
    "networkBadge": "EMPFOHLENES PRIVATES NETZWERK",
    "networkHeading": "Nutze Tailscale auf beiden Geräten.",
    "networkBody": "Wir empfehlen dringend, dein Handy und den Gateway-Rechner in dasselbe Tailscale-Tailnet zu holen. Das erspart Portfreigaben im Router und hält das Gateway aus dem öffentlichen Internet heraus. Tailscale Serve kann eine private HTTPS-Adresse ergänzen; nutze Tailscale Funnel nicht für Muqun."
  },
  "agents": {
    "eyebrow": "muqun-gateway agent",
    "heading": "Agenten.",
    "lead": "Ein Terminal ist eine Shell, in die du tippst. Eine Agentensitzung ist ein Gespräch mit einem Coding-Agenten auf deinem Rechner — Antigravity, Claude Code, Codex, DeepSeek Harness, FX, GitHub Copilot CLI, Grok Build, OpenCode, Pi, Qoder CLI oder T3 Code —, das die App als Nachrichten, Tool-Karten und Fragen zeichnet statt als Bildschirm voller Text. Beide laufen über dasselbe Gateway und dieselbe Kopplung; sie unterscheiden sich darin, mit wem das Gateway für dich spricht.",
    "versus": [
      {
        "term": "Ein Terminal",
        "detail": "Das eigene Terminal des Gateways auf dem Host. Die App zeigt, was das Terminal zeigt, und die Tasten, die du sendest, sind die Tasten, die das Programm bekommt — also läuft jedes Programm, auch ein CLI-Agent, den du von Hand startest."
      },
      {
        "term": "Eine Agentensitzung",
        "detail": "Ein Agent, mit dem das Gateway über dessen eigene API spricht. Jede Sitzung gehört einem Agenten und geht immer an ihn zurück. Die Werkbank — Modi, Modelle, Slash-Befehle, Skills, Anhänge, Rückgängig, Komprimierung, Hintergrundläufe — zeigt nur, was dieser Agent unterstützt."
      }
    ],
    "supportedHeading": "Die elf Agenten",
    "supported": [
      {
        "name": "Claude Code",
        "id": "claude",
        "detail": "Standardmäßig aktiv. Das Gateway startet dein eigenes claude über Anthropics offiziellen ACP-Adapter claude-agent-acp — von deinem PATH oder beim ersten Mal per npx geholt —, deshalb braucht es Node.js 22 oder neuer. Es übernimmt die Anmeldung, die claude schon hat, und startet nur, wenn du eine Sitzung öffnest."
      },
      {
        "name": "Codex",
        "id": "codex",
        "detail": "Standardmäßig aktiv. Das Gateway findet codex auf deinem PATH, bindet dessen geteilten Daemon an (startet ihn bei Bedarf), und Codex nutzt die Anmeldung, die du schon hast. Öffnest du Codex später selbst, siehst du dieselben Threads. Nötig ist Codex 0.163 oder neuer."
      },
      {
        "name": "OpenCode",
        "id": "opencode",
        "detail": "Standardmäßig aktiv und ohne Einrichtung. Das Gateway übernimmt einen bereits laufenden OpenCode-Dienst oder startet selbst einen; nötig ist OpenCode 2. Es hat die vollständigste Werkbank der elf Agenten, samt Rückgängig, Worktrees und Hintergrund-Shells."
      },
      {
        "name": "Antigravity",
        "id": "antigravity",
        "detail": "Standardmäßig aktiv, sobald agy auf deinem PATH liegt. Starte agy einmal im Terminal, um dich mit deinem Google-Konto anzumelden. Jede Sitzung bekommt ihr eigenes agy acp, das das Gateway nach einer Stunde Leerlauf wieder freigibt."
      },
      {
        "name": "Grok Build",
        "id": "grok",
        "detail": "Standardmäßig aktiv, sobald grok auf deinem PATH liegt. Es hat die Cursor CLI abgelöst, und cursor funktioniert in config.json weiterhin als sein Name. Melde dich einmal mit grok login an; jede Sitzung startet ihr eigenes grok agent."
      },
      {
        "name": "Pi",
        "id": "pi",
        "detail": "Standardmäßig aktiv, sobald pi auf deinem PATH liegt. Anbieter und Anmeldung sind Sache von Pi selbst. Seine bash-, edit- und write-Aufrufe warten in der App auf deine Freigabe, außer pi.approvals steht auf never."
      },
      {
        "name": "FX",
        "id": "fx",
        "detail": "Standardmäßig aktiv, sobald fx auf deinem PATH liegt. Melde dich bei FX auf dem Host an und konfiguriere es dort; jede Sitzung startet ihr eigenes fx acp."
      },
      {
        "name": "Qoder CLI",
        "id": "qoder",
        "detail": "Standardmäßig aktiv, sobald qodercli auf deinem PATH liegt. Melde dich bei Qoder CLI auf dem Host an. Jede Sitzung startet ihr eigenes qodercli --acp, getrennt von einem Qoder-Terminal oder einer IDE, die du offen hast."
      },
      {
        "name": "GitHub Copilot CLI",
        "id": "copilot",
        "detail": "Aus, bis du copilot.enabled in config.json auf true setzt. Dann startet das Gateway dein eigenes copilot mit dessen eigener Anmeldung und gespeicherten Berechtigungen; es meldet dich nie an und ändert nie Copilots Einstellungen für dich."
      },
      {
        "name": "DeepSeek Harness",
        "id": "deepseek",
        "detail": "Aus, bis du es einschaltest. muqun-gateway agent setup deepseek findet ein laufendes Harness; ist es aktiviert und läuft keins, startet das Gateway selbst eins. Seine Modi sind Presets, gewählt beim Anlegen einer Sitzung; Anhänge erreichen es als Dateien auf dem Host."
      },
      {
        "name": "T3 Code",
        "id": "t3",
        "detail": "Aus, bis das Gateway Zugangsdaten dafür hat. Das Gateway koppelt sich einmal mit einem laufenden Server von T3 Code und behält diese Zugangsdaten. Es kann Anhänge und Freigaben; runtime_mode legt fest, wie viel es ohne Rückfrage tun darf."
      }
    ],
    "cliHeading": "Einrichtung über die Kommandozeile",
    "cliBody": "Auf dem Rechner, auf dem das Gateway läuft. muqun-gateway agent prüft jeden Agenten aus deiner Shell und zeigt Status, Version und Adresse, mit dem nächsten Schritt für alle, die nicht bereit sind. Solange ein eingeschalteter Agent nicht nutzbar ist, endet es mit einem Fehlercode, sodass auch ein Skript es prüfen kann.",
    "commands": [
      {
        "code": "muqun-gateway agent",
        "label": "status",
        "detail": "Der Status jedes Agenten, mit dem nächsten Schritt."
      },
      {
        "code": "muqun-gateway agent setup t3",
        "label": "t3",
        "detail": "Koppelt T3 Code. Auf demselben Rechner stellt es Zugangsdaten mit t3 auth session issue aus — mit --base-dir, wenn T3 seine Daten anderswo hat. Für ein T3 auf einem anderen Host dort t3 pair ausführen und den Code mit --token CODE übergeben."
      },
      {
        "code": "muqun-gateway agent setup deepseek",
        "label": "deepseek",
        "detail": "Findet ein laufendes DeepSeek Harness und schaltet es ein. Gesucht wird auf den Ports 3080 und 19387; liegt das Harness woanders, --endpoint URL angeben."
      },
      {
        "code": "muqun-gateway agent setup opencode",
        "label": "opencode",
        "detail": "Ändert nichts. Zeigt, welches OpenCode-Binary das Gateway nehmen würde, und dessen Version — nötig ist 2.x."
      }
    ],
    "restartNote": "setup schreibt config.json und sagt, ob das laufende Gateway neu starten muss, um die Änderung zu sehen. Ein als Dienst installiertes Gateway wird nach Rückfrage neu gestartet (--yes überspringt sie); sonst starte es selbst neu.",
    "manualHeading": "Von Hand, in config.json",
    "manualBody": "Dieselben Einstellungen, falls du sie lieber selbst schreibst. Die nötigen Blöcke ergänzen, dann das Gateway neu starten. Ein Code aus t3 pair gehört in pairing_token; beim nächsten Start tauscht das Gateway ihn einmal ein und braucht ihn danach nicht mehr. opencode.binary und codex.binary sind nur dafür da, eine bestimmte Binärdatei festzulegen.",
    "credentialNote": "Die T3-Zugangsdaten liegen in t3-credential.json im Zustandsverzeichnis des Gateways — unter Linux ~/.local/share/muqun-gateway/ — und sind nur für dich lesbar. Widerruft T3 sie oder laufen sie ab, führe agent setup t3 erneut aus.",
    "phoneHeading": "Auf dem Telefon",
    "entries": [
      {
        "term": "Eine Kachel pro Agent",
        "detail": "Home zeigt für jeden Agenten, den das Gateway meldet, eine Kachel, den zuletzt benutzten zuerst. Ab dem vierten liegen die übrigen unter Weitere Agenten. Sind mehrere bereit, fragt Neue Sitzung, welcher."
      },
      {
        "term": "Fragen kommen als Push",
        "detail": "Bittet eine Sitzung — auch die eines Subagenten — dich, ein Formular auszufüllen, bekommt jedes gekoppelte Telefon eine Mitteilung, dass der Agent deine Eingabe braucht. Berechtigungsanfragen kommen wie bisher."
      },
      {
        "term": "Einrichtung nötig",
        "detail": "Das Gateway sieht den Agenten, hat aber keine Zugangsdaten. Die Kachel öffnet eine Anleitung mit dem genauen Befehl für den Host — für T3 Code t3 pair."
      },
      {
        "term": "Update nötig",
        "detail": "Der Agent spricht ein neueres Protokoll, als dieses Gateway kennt. Aktualisiere das Gateway auf diesem Rechner, indem du den Installationsbefehl erneut ausführst."
      },
      {
        "term": "Nicht installiert, Offline",
        "detail": "Der Agent ist nicht auf dem Host oder läuft nicht. Die Kachel sagt, was zutrifft, und öffnet eine Startanleitung für genau diesen Agenten."
      },
      {
        "term": "Ältere Gateways",
        "detail": "Ein Gateway vor 0.13 bietet kein multi_agent, also bleibt die App im Einzelagent-Modus mit OpenCode und sagt, wo eine Funktion ein neueres Gateway braucht."
      }
    ]
  },
  "gateway": {
    "eyebrow": "config.json",
    "heading": "Das Gateway konfigurieren.",
    "lead": "Die meisten Benutzer müssen die Konfiguration nie manuell öffnen. Sie existiert für Sonderfälle: ein anderer Port, ein Gateway, das Neustarts überleben soll, oder wenn OpenCode an einem unüblichen Pfad liegt.",
    "configHeading": "Die Konfigurationsdatei",
    "configBody": "Sie ist im JSON-Format verfasst und wird beim Setup automatisch erzeugt. Bearbeite sie nur von Hand, wenn du einen der unten stehenden Schlüssel anpassen musst, und starte das Gateway danach neu — die Konfiguration wird nur beim Start eingelesen. Unter macOS liegt die Datei unter ~/Library/Application Support/muqun-gateway/. Daneben liegt pairing.json; gekoppelte Geräte, Push-Tokens und Logs befinden sich im Statusverzeichnis ~/.local/share/muqun-gateway/.",
    "configPathLabel": "linux",
    "configPath": "~/.config/muqun-gateway/config.json",
    "configKeys": [
      {
        "term": "label",
        "detail": "Der Name, den die App für diesen Rechner anzeigt."
      },
      {
        "term": "listen",
        "detail": "Der Socket, an den gebunden wird (Host und Port). Standard ist 0.0.0.0:23847, oder Loopback, wenn die veröffentlichte Adresse eine Loopback-Adresse ist."
      },
      {
        "term": "public_url",
        "detail": "Die im Kopplungs-QR codierte Adresse — das, was das Handy tatsächlich anruft. Ändere sie vorzugsweise im Manager mit u statt von Hand."
      },
      {
        "term": "transport_encryption",
        "detail": "Transportverschlüsselung, standardmäßig auf required (erforderlich). Geräte behalten den Modus, in dem sie gekoppelt wurden; Änderungen wirken sich erst auf künftig gekoppelte Geräte aus."
      },
      {
        "term": "rich_agent_pushes",
        "detail": "Standardmäßig aus. Wenn aktiv, fließen Agent-Fragen und Optionen direkt in den Benachrichtigungstext ein — was Terminaltext auf den Sperrbildschirm und über Apple/Google-Server leitet."
      },
      {
        "term": "opencode.autostart",
        "detail": "Standardmäßig aktiv: Das Gateway startet OpenCode selbst, wenn es keinen laufenden Dienst findet. Mit \"opencode\": { \"autostart\": false } abschaltbar."
      },
      {
        "term": "opencode.binary",
        "detail": "Welche OpenCode-Binärdatei gestartet werden soll. Falls weggelassen, wird OpenCode in ~/.opencode/bin oder im System-PATH gesucht."
      },
      {
        "term": "codex",
        "detail": "Codex Coding-Agent. Standardmäßig aktiv (enabled: true); das Gateway sucht codex auf deinem PATH und verbindet den geteilten Daemon. Mit codex.binary eine genaue Binärdatei festlegen oder mit enabled: false deaktivieren."
      },
      {
        "term": "deepseek",
        "detail": "DeepSeek Harness. Nur angebunden, wenn enabled true ist oder ein endpoint angegeben ist; token und secret, falls dein Harness sie braucht. Das Gateway durchsucht keine Ports danach."
      },
      {
        "term": "t3",
        "detail": "T3 Code. enabled, url (standardmäßig http://127.0.0.1:3773) und entweder pairing_token aus t3 pair oder ein token, den du schon hast. runtime_mode legt die Berechtigungsregel fest; standardmäßig full-access."
      }
    ],
    "portsHeading": "Ports & Bindung",
    "portsRows": [
      {
        "term": "Standard",
        "detail": "Ein TCP-Port: 23847."
      },
      {
        "term": "Ändern",
        "detail": "muqun-gateway setup --port N ausführen und neu starten."
      },
      {
        "term": "Bindung",
        "detail": "127.0.0.1 wenn die publizierte Adresse Loopback ist, andernfalls 0.0.0.0."
      },
      {
        "term": "Im Tailnet",
        "detail": "Keine Portweiterleitung im Router erforderlich — daher unsere Empfehlung."
      }
    ],
    "modesHeading": "Zwei Wege zur permanenten Ausführung",
    "modes": [
      {
        "title": "Selbst im Hintergrund starten",
        "label": "direct",
        "code": "muqun-gateway start",
        "rows": [
          {
            "term": "Startet",
            "detail": "Wenn du den Befehl ausführst."
          },
          {
            "term": "Stoppt",
            "detail": "muqun-gateway stop oder bei Rechner-Neustart."
          },
          {
            "term": "Übersteht Neustart",
            "detail": "Nein."
          },
          {
            "term": "Rückgängig",
            "detail": "Nichts nötig, einfach stop."
          }
        ]
      },
      {
        "title": "Als Systemdienst registrieren",
        "label": "service",
        "code": "muqun-gateway service install",
        "rows": [
          {
            "term": "Startet",
            "detail": "Bei Anmeldung und nach Abstürzen automatisch."
          },
          {
            "term": "Stoppt",
            "detail": "Nur bei service uninstall."
          },
          {
            "term": "Übersteht Neustart",
            "detail": "Ja."
          },
          {
            "term": "Rückgängig",
            "detail": "service uninstall (Kopplungen bleiben erhalten)."
          }
        ]
      }
    ],
    "modesNote": "Eine systemd-User-Unit unter Linux, ein LaunchAgent unter macOS, eine Aufgabe in der Aufgabenplanung unter Windows. Niemals root oder Administrator, niemals außerhalb deines Home-Verzeichnisses.",
    "autostartHeading": "Wie OpenCode gestartet wird",
    "autostartSteps": [
      "Das Gateway prüft, ob bereits ein intakter OpenCode-Dienst läuft, indem es die Adresse in ~/.local/state/opencode/service.json ausliest.",
      "Gefunden? Es dockt direkt daran an, und deine eigene opencode serve-Sitzung bleibt unberührt.",
      "Andernfalls startet es opencode serve --service selbst und überwacht den Prozess. Startet OpenCode auf einem neuen Port neu, wird dies automatisch erkannt."
    ],
    "autostartNote": "Kein OpenCode auf dem Rechner? Dann dockt nichts an; nur die Agent-Ansicht zeigt Offline, das Terminal bleibt völlig unbeeinträchtigt.",
    "autostartOffLabel": "config.json",
    "autostartOff": "\"opencode\": { \"autostart\": false }",
    "managerHeading": "Das Verwaltungsfenster",
    "managerBody": "Wird mit muqun-gateway manage geöffnet. Es listet aktive Prozesse und berechtigte Geräte auf und bietet folgende Tastenkürzel:",
    "managerKeys": [
      {
        "term": "p",
        "detail": "Kopplungs-QR-Code erneut anzeigen, um ein weiteres Gerät hinzuzufügen."
      },
      {
        "term": "x",
        "detail": "Zugriffsberechtigung für ein Gerät widerrufen."
      },
      {
        "term": "u",
        "detail": "Im QR codierte Adresse bearbeiten (a führt eine automatische Neu-Erkennung durch)."
      },
      {
        "term": "s / t",
        "detail": "Gateway starten oder stoppen, ohne den Manager zu verlassen."
      },
      {
        "term": "e",
        "detail": "Verschlüsselungsmodus für künftige Kopplungen ändern."
      },
      {
        "term": "q",
        "detail": "Manager schließen. Beendet deine Terminalsitzungen niemals."
      }
    ],
    "capabilitiesHeading": "Ältere Gateways bleiben kompatibel",
    "capabilitiesBody": "Die App fragt das Gateway, was es kann, statt es anhand der Versionsnummer zu erraten, und blendet Fehlendes aus, statt zu scheitern. Ein älteres Gateway bleibt also ein voll brauchbares Terminal: Dir entgehen die neueren Funktionen, nicht die Verbindung. Braucht eine Funktion ein neueres Gateway, sagt die App das, statt die Option stillschweigend zu verstecken.",
    "upgradeHeading": "Aktualisierung",
    "upgradeBody": "Führe einfach denselben Installationsbefehl erneut aus. Er ersetzt die Binärdatei an Ort und Stelle, behält deine Server-Identität, deine Adresse und deine Konfiguration bei, und deine gekoppelten Geräte bleiben gekoppelt. Terminals laufen über den Neustart hinweg weiter. Programme, die ein Agent mit seiner eigenen Shell im Hintergrund gestartet hat, nicht: Starte alles, was weiterlaufen muss, in einem Terminal.",
    "logsHeading": "Protokolle",
    "logsBody": "Im Direktmodus und unter macOS LaunchAgent schreibt das Gateway nach ~/.local/share/muqun-gateway/gateway.log. Unter Linux mit systemd fließen die Logs ins Journal. Für mehr Details setze vor dem Start MUQUN_LOG=debug (oder RUST_LOG=debug); Standard ist info.",
    "logsCommandLabel": "linux · Dienstmodus",
    "logsCommand": "journalctl --user -u dev.osuki.muqun-gateway"
  },
  "terminal": {
    "eyebrow": "workspace · group.panel",
    "heading": "Dein echtes Terminal.",
    "lead": "Kein Transkript, sondern dein echtes Terminal. Das Gateway bringt sein eigenes Terminal mit und hält es am Laufen — die Sitzung, die du am Schreibtisch verlassen hast, ist die Sitzung, die du wieder aufnimmst, und das Schließen der App ändert daran nichts.",
    "shotAlt": "Ein nvim-Pane mit einer geöffneten TypeScript-Datei, Auswahltasten für Claude Code, nvim und zsh sowie der Tastaturleiste über dem Eingabefeld.",
    "entries": [
      {
        "term": "Workspaces, Gruppen und Terminals",
        "detail": "Drei Ebenen, adressiert als Workspace · Gruppe.Panel. Ein Workspace ist dein Projektverzeichnis, eine Gruppe bündelt Terminals darin, und ein Terminal ist eine Shell. Muqun zeigt jeweils ein Terminal formatfüllend an, ohne den mobilen Bildschirm unleserlich zu spalten."
      },
      {
        "term": "Navigation zwischen Ebenen",
        "detail": "Wische über die Titelleiste oben, um den Workspace zu wechseln. Die Chips über dem Eingabefeld wechseln zwischen den Terminals der aktuellen Gruppe. Für alles Weitere öffnest du die Panel-Übersicht."
      },
      {
        "term": "Aktive Prozesse und Panel-Verwaltung",
        "detail": "Das Panel-Sheet listet jeden Workspace, jede Gruppe und jedes Terminal auf deinem Rechner auf. Durch langes Drücken öffnest du Aktionen wie das sichere Schließen eines Fensters."
      },
      {
        "term": "Die Terminal-Tastenleiste",
        "detail": "Die Leiste über dem Eingabefeld liefert Tasten, die auf Smartphone-Tastaturen fehlen: Esc, Tab, ⌃C, Pfeiltasten sowie kontextabhängige Tasten (Shell-Befehle, ⇧TAB und ⌃O unter Claude Code, :w und gg unter nvim). In nvim führt im Insert-Modus stets Esc. Unter Einstellungen → Terminal abschaltbar."
      },
      {
        "term": "Das Eingabefeld (Composer)",
        "detail": "Nichtproportional, mehrzeilig, und die Eingabetaste erzeugt einen Zeilenumbruch — gesendet wird per Button, da versehentlich ausgeführte Befehle vermieden werden müssen."
      },
      {
        "term": "Frühere Ausgaben nachladen",
        "detail": "Ziehe vom oberen Rand des Terminals nach unten, um mehr Scrollback zu laden. Sobald du das Live-Ende verlässt, bringt dich ein „Neueste“-Pill sofort zurück. Neue Ausgaben reißen den Bildschirm niemals weg, während du liest."
      },
      {
        "term": "Änderungen (Changes)",
        "detail": "Die git-Ansicht für das Verzeichnis des Bereichs, dasselbe Sheet wie in einer Agentensitzung — siehe Das Änderungen-Sheet weiter unten. Der Button trägt die Zahl der geänderten Dateien und erscheint nur, wenn der Bereich in einem git-Checkout liegt und das Gateway Diffs liefern kann."
      },
      {
        "term": "Dateien (Files)",
        "detail": "Alles, was die Sitzung geschrieben hat — Bilder, Code und Dokumente — durchsuchbar und direkt in der App lesbar."
      },
      {
        "term": "Im Browser öffnen",
        "detail": "Tippe den Port deines lokalen Entwicklungsservers ein und Muqun öffnet ihn über die bestehende sichere Verbindung, ohne Freigabe im Internet."
      },
      {
        "term": "Schnellaktionen (Quick actions)",
        "detail": "Gespeicherte Befehle, Prompts und Tastenkombinationen, sortiert nach deiner Nutzungshäufigkeit. Frei anpassbar."
      }
    ],
    "changes": {
      "heading": "Das Änderungen-Sheet",
      "lead": "Terminalbereiche und Agentensitzungen teilen sich ein Änderungen-Sheet. Es führt git auf dem Host aus, im Verzeichnis des Bereichs oder der Sitzung.",
      "entries": [
        {
          "term": "Der Baum",
          "detail": "Geänderte Dateien als Ordnerbaum, mit Dateianzahl und Zeilensummen. Lange Namen werden in der Mitte gekürzt, damit die Endung sichtbar bleibt, und tiefe Ordner rücken nach drei Ebenen nicht weiter ein."
        },
        {
          "term": "Umfang",
          "detail": "Das Menü oben wechselt zwischen nicht committeten Änderungen und dem Vergleich mit der Basis des Branches — der Merge-Base mit origin/HEAD, sonst main oder master."
        },
        {
          "term": "Patches laden beim Öffnen",
          "detail": "Die Liste enthält keine Diffs, daher öffnet auch eine große Änderung schnell. Mehr Kontext zeigen erweitert den Patch, den du gerade liest."
        },
        {
          "term": "Verwerfen",
          "detail": "Im …-Menü einer Datei, nach Rückfrage: Eine verfolgte Datei wird wiederhergestellt, eine unverfolgte gelöscht. Das Gateway verweigert es, wenn das Repository dein Home-Verzeichnis ist, und für jeden Pfad, der aus dem Repository herausführt — auch einen Symlink, der nach außen zeigt."
        },
        {
          "term": "Auf einem älteren Gateway",
          "detail": "Der Vergleich mit der Basis und Verwerfen im Terminal brauchen ein Gateway mit pane_vcs_files. Ohne zeigt das Terminal-Sheet denselben Baum der nicht committeten Änderungen und sonst nichts."
        }
      ]
    },
    "keyboard": {
      "heading": "Die Pad-Tastatur und erweiterte Tasten",
      "lead": "Auf dem Tablet ist die Bildschirmtastatur eine ganze Tastatur: eine ausblendbare Funktionstastenleiste, eine Zahlenreihe, feststellbares Strg, Alt und Shift (Doppeltippen sperrt) und Pos1, Ende, Bild auf und Bild ab über den Pfeilen. Kombinationen außerhalb des klassischen Satzes — Strg+Enter, Shift+Enter, Strg+Pfeile, Alt+Buchstabe, F-Tasten — werden nur gesendet, wenn das Gateway sagt, dass es sie zustellen kann.",
      "entries": [
        {
          "term": "Tasten, die nicht gehen",
          "detail": "Eine Taste, die das Gateway nicht zustellen kann, ist gedämpft gezeichnet und sagt das beim Drücken. Hältst du eine Sondertaste, werden die Tasten gedimmt, die diese Kombination nicht erreicht; eine abgelehnte Kombination verbraucht trotzdem eine einmalige Sondertaste."
        }
      ]
    },
    "note": "Muqun beobachtet stets sicher: Das Öffnen einer Sitzung verändert deine Fensteranordnung nicht, und das Schließen der App stoppt keine Hintergrundprozesse."
  },
  "sessions": {
    "eyebrow": "eine Werkbank · elf Agenten",
    "heading": "Agentensitzungen.",
    "lead": "Ein Interface, das speziell für Agenten entwickelt wurde, statt ein Terminal mit einem Agenten darin: Schneller Sitzungswechsel, Werkzeugaufrufe als Karten mit dem echten Diff darin und Rückfragen des Agenten, die du mit einem Tipp beantwortest. Jeder Agent bekommt dieselbe Werkbank, und ein Bedienelement, das ein Agent nicht unterstützt, fehlt einfach.",
    "noSignInBadge": "LOKALE LAUFZEIT · KEIN BENUTZERKONTO",
    "noSignInHeading": "Deine Agenten sprechen direkt mit ihren eigenen Anbietern.",
    "noSignIn": "Kein Login erforderlich. Muqun führt keine Konten und verlangt keine API-Schlüssel, denn nicht Muqun spricht mit deinem Modellanbieter, sondern der Agent auf deinem Rechner. Jeder behält die Anmeldung, Anbieter, Modelle und Skills, die du für ihn bereits eingerichtet hast, und das Gateway leitet keinerlei Anmeldedaten weiter.",
    "prerequisitesHeading": "Voraussetzungen",
    "prerequisites": [
      "Mindestens einer der elf Agenten auf demselben Rechner wie das Gateway, angemeldet auf die Weise, wie es für diesen Agenten üblich ist.",
      "Dieser Agent ist im Gateway eingeschaltet. Die meisten sind es standardmäßig; muqun-gateway agent zeigt den Status jedes Agenten samt nächstem Schritt für alle, die noch nicht bereit sind.",
      "Ein aktuelles Gateway, das Agentensitzungen unterstützt. Ohne das fehlen die Agenten-Kacheln einfach, und das Terminal bleibt unberührt."
    ],
    "entries": [
      {
        "term": "Sitzungen und Subagents",
        "detail": "Jede Sitzung besitzt ihren eigenen Kontext, wird pro Projekt oder übergreifend aufgelistet und gehört immer zu dem Agenten, mit dem sie begann. Startet ein Agent Subagents, werden diese eingerückt darunter dargestellt, sodass eine verzweigte Aufgabe trotzdem ein lesbares Ganzes bleibt."
      },
      {
        "term": "Projects wechseln",
        "detail": "Wechsle das Arbeitsverzeichnis des Agenten oder öffne ein neues. Bei der Auswahl eines Projekts wird die letzte Sitzung nahtlos fortgesetzt."
      },
      {
        "term": "Modelle und Modi",
        "detail": "Modellübersicht mit dem, was der Agent tatsächlich anbietet, bei mehreren Anbietern nach Anbieter gruppiert und mit der Kontextfenstergröße in jeder Zeile. Modi gehören dem jeweiligen Agenten — Build und Plan in OpenCode, Berechtigungsmodi in Claude Code, Autopilot in Copilot — und erscheinen nur bei Agenten, die welche haben."
      },
      {
        "term": "Slash-Befehle und Skills",
        "detail": "Tippe / im Eingabefeld. Einige Befehle beantwortet die App selbst, etwa /new und /models; die übrigen kommen vom Agenten auf dem Host, der bei Namensgleichheit Vorrang hat. Bei Agenten, die Skills auflisten, erscheinen sie in derselben Liste und werden im Verlauf markiert, wenn einer läuft."
      },
      {
        "term": "Anhänge und @-Erwähnungen",
        "detail": "Sende Fotos, Bilder oder Dateien. Bilder werden beim Senden neu encodiert, um EXIF-Metadaten zu entfernen. Ein Agent, der keine Datei direkt annehmen kann, bekommt sie als Datei auf dem Host. Mit @ referenzierst du Projektdateien direkt."
      },
      {
        "term": "Berechtigungen und Rückfragen",
        "detail": "Möchte der Agent Befehle ausführen, Dateien schreiben oder außerhalb des Projekts lesen, sagt die Karte, worum es geht, und du entscheidest per Tippen auf Erlauben, Immer erlauben oder Ablehnen — dieselben drei Wörter wie in der Benachrichtigung, also auch auf dem Sperrbildschirm. Rückfragen des Agenten kommen als kleines Formular zum Ausfüllen. Die automatische Freigabe nutzt den eigenen Schalter jedes Agenten und ist für Momente gedacht, in denen du zusiehst."
      },
      {
        "term": "Eingreifen & Warteschlange",
        "detail": "Läuft gerade eine Runde, wählst du bei Agenten, die das erlauben, ob deine Eingabe sofort eingreift oder sich hinten einreiht; eine eingereihte Nachricht lässt sich vor dem Senden zurückholen. In OpenCode kann außerdem ein langwieriger Tool-Aufruf in den Hintergrund verschoben und aus einer Ablage beobachtet werden."
      },
      {
        "term": "Kontext & automatische Verdichtung",
        "detail": "Das Kontextblatt zeigt, wie viel vom Fenster des Modells belegt ist und wie viele Tokens diese Sitzung verbraucht hat. Bei Agenten, die verdichten, wird ein langer Verlauf zusammengefasst, und die Timeline markiert, wo das geschah und ob automatisch."
      },
      {
        "term": "Rückgängig machen (Undo)",
        "detail": "In OpenCode setzt /undo das Projekt auf den Zustand vor deiner letzten Nachricht zurück; /redo hebt einen noch nicht übernommenen Rollback wieder auf. Bewusst als Befehl statt Button umgesetzt. Die anderen Agenten haben noch kein Rückgängig."
      }
    ],
        "note": "Werkzeugaufrufe erscheinen als Karten: Dateiänderungen zeigen ein direktes Unified Diff, genau wie in der Changes-Ansicht."
  },
  "themes": {
    "eyebrow": "muqun.dev/themes",
    "heading": "Themes.",
    "lead": "Cover Courier ist das integrierte Standard-Theme. Installiere helle und dunkle Themes aus dem Katalog, einer Datei oder einem Link, um Bilder sowie App- und Terminalfarben gemeinsam zu ändern.",
    "entries": [
      {
        "term": "Standard und importierte Themes",
        "detail": "Wähle das Theme unter Einstellungen → Darstellung und den Farbmodus System, Hell oder Dunkel. Updates importierter Themes erneuern das ausgewählte Theme und behalten deine Darstellungseinstellungen."
      },
      {
        "term": "Katalog durchstöbern",
        "detail": "Online-Katalog auf muqun.dev durchsuchen. Der Download startet erst beim Antippen, die Paketgröße wird vorab transparent angezeigt."
      },
      {
        "term": "Aufbau eines Themes",
        "detail": "Eine .muqun-theme-Datei ist ein Zip mit einer theme.json und einem assets-Ordner für Grafiken. .muqun-theme.json ist die bildfreie Variante."
      },
      {
        "term": "Anpassungsumfang",
        "detail": "Themes definieren App-, Terminal- und ANSI-Farben, Bilder, Symbole und Deckkraft. Home-Szene, Seitenhintergrund und Home-Eingabebilder haben separate Plätze mit Telefon-/Tablet- und Hell-/Dunkelvarianten. PNG, JPEG und WebP werden unterstützt; externe Fonts, SVG und Animationsdateien nicht."
      },
      {
        "term": "Dateigrößenlimits",
        "detail": "Manifest bis 256 KiB, bis zu 32 Bilder mit je max. 8 MiB, maximal 25 MiB für das gesamte Paket."
      },
      {
        "term": "Aus Datei installieren",
        "detail": "Öffne eine .muqun-theme-Datei über Dateien, AirDrop oder das Teilen-Menü, oder nutze „Datei importieren“ in der Theme-Auswahl."
      },
      {
        "term": "Per Weblink installieren",
        "detail": "Theme-URL oder GitHub-Repository angeben. Vor dem Download zeigt eine Prüfkarte die Host-Domain der Bilddateien an."
      },
      {
        "term": "Direkt aus dem Terminal installieren",
        "detail": "Tippe auf einen .muqun-theme-Pfad in der Terminalausgabe, um eine sofortige Vorschau anzuzeigen."
      },
      {
        "term": "Vorschau vor dem Anwenden",
        "detail": "Das Theme wird geladen und temporär auf die gesamte App angewendet. Dein bisheriges Theme bleibt unverändert, bis du auf „Theme anwenden“ tippst."
      },
      {
        "term": "Hintergrund-Deckkraft",
        "detail": "Zwei Regler für eigene Themes: Deckkraft des UI-Hintergrunds und des Terminal-Hintergrunds für subtile Durchschein-Effekte."
      },
      {
        "term": "Themes selbst erstellen",
        "detail": "Themes werden als Dateien verfasst. Mit dem mitgelieferten Agent-Skill beschreibst du einfach das gewünschte Design und erhältst ein fertiges Paket."
      },
      {
        "term": "Im Katalog veröffentlichen",
        "detail": "Der Katalog wird auf GitHub per Pull Request gepflegt. Nach dem Merge erscheint dein Theme automatisch auf muqun.dev."
      },
      {
        "term": "Themes löschen",
        "detail": "Einfach in der Themenliste zur Seite wischen. Unter Einstellungen → Speicher können ungenutzte Themes mit einem Klick aufgeräumt werden."
      }
    ],
    "galleryLink": "Theme-Katalog durchstöbern"
  },
  "troubleshooting": {
    "eyebrow": "when it does not connect",
    "heading": "Fehlerbehebung.",
    "lead": "Fast alle Verbindungsprobleme haben eine von vier Ursachen: Das Gateway läuft nicht, die Adresse ist nicht erreichbar, die Kopplung fehlt, oder OpenCode ist offline.",
    "checksHeading": "Schnellprüfungen",
    "checks": [
      {
        "term": "Einen Rechner koppeln",
        "detail": "Gateway auf einem eigenen Rechner installieren, den Manager öffnen und den Kopplungs-QR in Muqun scannen. Der auf dem Rechner angezeigte Bestätigungscode schließt die Kopplung ab."
      },
      {
        "term": "Verbindung prüfen",
        "detail": "Prüfen, ob das aktuelle Gateway läuft. Sicherstellen, dass Smartphone und Rechner dieselbe private Adresse erreichen, dann den Server in Muqun erneut öffnen."
      },
      {
        "term": "Gerät entfernen",
        "detail": "Server auf dem Muqun-Startbildschirm löschen, um den Zugriff zu entziehen. Alternativ im Gateway-Manager auf dem Rechner widerrufen."
      },
      {
        "term": "Benachrichtigungen erneuern",
        "detail": "Mitteilungen in den Systemeinstellungen und in Muqun aktivieren. Gekoppelten Server erneut öffnen, um das Token zu aktualisieren."
      }
    ],
    "entries": [
      {
        "term": "Kopplung schlägt fehl",
        "detail": "„Could not reach the gateway“ bedeutet, dass die Adresse im QR-Code vom Handy aus nicht erreichbar ist. Prüfe muqun-gateway status und stelle sicher, dass beide Geräte im selben Wi-Fi oder Tailnet sind. Ein an 127.0.0.1 gebundenes Gateway ist von außen unerreichbar; passe dies mit u im Manager an."
      },
      {
        "term": "Code abgelehnt oder abgelaufen",
        "detail": "Der 8-stellige Code ist 5 Minuten gültig und verfällt nach 8 Fehlversuchen. Drücke p im Manager für einen neuen Code. Die Zeichen 0, 1, I, L, O kommen nicht vor."
      },
      {
        "term": "Bedeutung des Statuspunkts",
        "detail": "Ein ausgefüllter Punkt bedeutet eine bestätigte Rückmeldung (Grün: ONLINE, Grau: OFFLINE). Ein hohler Kreis mit NOT CONNECTED bedeutet, dass noch keine Prüfung stattfand — einfaches Antippen verbindet."
      },
      {
        "term": "Aufforderung zur erneuten Kopplung",
        "detail": "Das Gerätetoken auf dem Gateway existiert nicht mehr. Koppel den Server einfach erneut; deine übrigen Einstellungen auf dem Handy bleiben erhalten."
      },
      {
        "term": "OpenCode wird nicht gefunden",
        "detail": "Wenn die Agent-Ansicht offline meldet, starte opencode serve --service auf dem Rechner und tippe auf Erneut prüfen. Falls es bereits läuft, gib in config.json den absoluten Pfad unter opencode.binary an."
      },
      {
        "term": "Modelle ausgegraut oder keine kostenlosen",
        "detail": "„Auf dem Host einrichten“ bedeutet, dass der Provider in OpenCode noch nicht konfiguriert ist. Wenn keine kostenlosen Modelle erscheinen, deaktiviere den „Nur kostenlos“-Filter. Muqun verlangt keine eigenen Gebühren."
      },
      {
        "term": "Agent möchte das Projekt verlassen",
        "detail": "Beim Lesen oder Schreiben außerhalb des Projekts erscheint eine Sicherheitsabfrage mit Pfadangabe. Prüfe den Pfad vor dem Erlauben."
      },
      {
        "term": "Changes-Button fehlt",
        "detail": "Er erscheint nur, wenn das Terminal in einem git-Checkout liegt und das Gateway neu genug ist, um Diffs zu liefern. Vergleich mit der Basis und Verwerfen brauchen Gateway 0.13 oder neuer. Zum Aktualisieren den Installationsbefehl erneut ausführen."
      },
      {
        "term": "Neueres Gateway erforderlich",
        "detail": "Die App fragt das Gateway, was es unterstützt, statt zu raten — ein altes Gateway verliert also eine Funktion und behält das Terminal. Die App sagt, wenn eine Funktion ein neueres Gateway braucht; zum Aktualisieren den Installationsbefehl erneut ausführen."
      },
      {
        "term": "Rechner hinter einem Proxy",
        "detail": "Dein Rechner kommuniziert mit den Modellanbietern. Falls ein Proxy für den Internetzugang nötig ist, konfiguriere diesen direkt in OpenCode auf dem Rechner."
      },
      {
        "term": "Terminal nicht verfügbar",
        "detail": "Das Gateway läuft, aber sein Terminal antwortet noch nicht. Das Gateway startet sein eigenes Terminal selbst und startet es bei Bedarf neu, also kurz warten und auf Wiederholen tippen. Agentensitzungen funktionieren währenddessen weiter."
      },
      {
        "term": "Eine Agentenkachel sagt Einrichtung nötig oder Update nötig",
        "detail": "Führe muqun-gateway agent auf dem Host aus: Es nennt für jeden Agenten den nächsten Schritt. Update nötig heißt, dieses Gateway ist älter als das Protokoll des Agenten — den Installationsbefehl erneut ausführen."
      },
      {
        "term": "Etwas, das ein Agent gestartet hat, läuft nicht mehr",
        "detail": "Programme, die ein Agent mit seiner eigenen Shell im Hintergrund startet — ein Dev-Server, ein Watcher —, enden, wenn das Gateway neu startet oder aktualisiert wird. Alles, was weiterlaufen muss, in einem Terminal starten, oder den Agenten bitten, exec.run zu verwenden: Das führt es in einem Gateway-Terminal aus, das Neustarts übersteht."
      }
    ]
  },
  "contact": {
    "eyebrow": "github · issues",
    "heading": "Noch Fragen?",
    "lead": "Eröffne ein Issue auf GitHub. Jedes Feedback fließt direkt in die Weiterentwicklung ein.",
    "reportHint": "Gib die App-Version, die Gateway-Version und die genauen Schritte vor dem Problem an.",
    "issueCta": "Issue auf GitHub eröffnen",
    "safetyHeading": "Datenschutz und sicheres Melden",
    "safetyBody": "Der Support benötigt niemals Zugangstokens, vollständige Terminalausgaben, Quellcode oder Kopplungs-QRs. Entferne sensible Daten vor dem Hochladen von Screenshots oder Logs.",
    "safetyLink": "Datenschutzerklärung lesen"
  }
};
