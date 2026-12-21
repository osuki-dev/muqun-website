import type { SiteLocale } from "@/lib/locales";

type Entry = readonly [title: string, body: string];
export interface DesktopCopy {
  lead: string;
  accent: string;
  intro: string;
  /** Where Desktop runs, as one phrase: "Linux x86_64, macOS on Apple silicon, and Windows x64". */
  platforms: string;
  guide: string;
  agents: string;
  workspace: string;
  /** Desktop's own name for the local computer, as its computer picker shows it. */
  thisComputer: string;
  /** The Desktop section on Home and the guide: heading and one paragraph. */
  showcase: Entry;
  /** The tour: tool-call groups, kept terminals, remote files, the Gateway. */
  features: readonly [Entry, Entry, Entry, Entry];
  steps: readonly [Entry, Entry, Entry];
  connection: string;
  local: Entry;
  remote: Entry;
  ready: string;
  guideTitle: string;
  compatibility: string;
  start: string;
  shortcuts: string;
  keys: readonly [string, string, string, string, string, string];
  troubleshooting: string;
  fixes: readonly [Entry, Entry, Entry, Entry];
  /** The Desktop film: the play control's accessible name, then what the film shows. */
  film: Entry;
  /** The three things to install, side by side. */
  set: { heading: string; desktop: string; gateway: string; app: string };
  back: string;
}

export const desktopCopy: Record<SiteLocale, DesktopCopy> = {
  "en": {
    "film": ["Play the 38-second Desktop film","A tour of Muqun Desktop: a Claude Code session, its tool calls folded into one row and opened, a terminal that comes back after the Gateway restarts, a picture from the laptop shown inline, and the first launch installing the Gateway."],
    "lead": "Your agents.",
    "accent": "A proper desktop.",
    "intro": "One native window for the coding agents on all your computers: conversations, kept terminals, files and the decisions that need you. Desktop works through Muqun Gateway, and installs it for you on first launch.",
    "platforms": "Linux x86_64, macOS on Apple silicon, and Windows x64",
    "guide": "Installation & guide",
    "agents": "Your existing agents, with the sign-in their own CLIs already have.",
    "workspace": "A tour of the window.",
    "thisComputer": "This computer",
    "showcase": [
      "One window for every agent, on every computer.",
      "Muqun Desktop puts the sessions, terminals and files of each computer you link in one place, on Linux and macOS. It is the calm centre; the app on your phone carries the same sessions when you step away."
    ],
    "features": [
      [
        "Tool calls fold into one live row.",
        "Between two messages, a run of tool calls is a single row: the latest call as it happens, how many there were, lines added and removed, and how long it took. A failure gets a badge that opens the group where it went wrong; click the row for the full list."
      ],
      [
        "Terminals that stay.",
        "A terminal tab lives in the Gateway, not in the window. Quit Desktop, restart or update the Gateway, and the tab comes back to the same shell with its scrollback. Terminals on another computer are kept and reattached the same way."
      ],
      [
        "Files from your other computers.",
        "When an agent works on a linked computer, the files it names open from that computer, and its pictures show inline with the computer's name beside them. Desktop looks only on computers the session worked on unless you ask it to look further."
      ],
      [
        "The Gateway does the work.",
        "Sessions, terminals and agent settings all go through Muqun Gateway. If this computer has none, Desktop says so and offers to install or start it, then carries on by itself as soon as it answers."
      ]
    ],
    "steps": [
      [
        "Choose your starting point",
        "Pick a computer, installed agent and project folder. Use the agent’s existing authentication."
      ],
      [
        "Give the work some room",
        "Send a goal, attach context and open a second pane when you need it. Review tool calls and changes as they arrive."
      ],
      [
        "Stay with the thread",
        "Find sessions in the sidebar or command palette. Return to a draft, answer a question or continue the conversation."
      ]
    ],
    "connection": "At home on your computer. Connected to your others.",
    "local": [
      "This computer",
      "Desktop connects to the Gateway on this computer by itself. Agents, terminals and agent settings all run there, so they keep going when you close the window."
    ],
    "remote": [
      "Your other computers",
      "Pair another computer's Gateway in Settings → Computers to work with its sessions, terminals and files. The app on your phone or tablet sees the same sessions."
    ],
    "ready": "Make room for your next project.",
    "guideTitle": "Desktop, from setup to everyday use.",
    "compatibility": "Packages are available for Linux x86_64, for macOS on Apple silicon, and for 64-bit Windows 10 1809 (Build 17763) or Windows 11; Intel Macs are not supported yet. Linux packages target Ubuntu 24.04 (glibc 2.39) or newer and need a compatible GPU stack and a session D-Bus; embedded web content also needs WebKitGTK 4.1. The macOS app is signed and notarized. On Windows, Desktop installs for your user only, without administrator rights, and adds Muqun to the Start menu and the desktop. Remote features depend on the connected Gateway and agent capabilities.",
    "start": "Your first session.",
    "shortcuts": "A few keys go a long way.",
    "keys": [
      "Command palette",
      "Jump to a session",
      "Toggle sidebar",
      "Keyboard shortcuts",
      "Send message",
      "New line"
    ],
    "troubleshooting": "When something is missing.",
    "fixes": [
      [
        "An agent is unavailable",
        "Install and sign in to its CLI on the computer running the Gateway, then check Settings → Agents. Agent settings belong to the Gateway and take effect after it restarts. Desktop does not sign in for you."
      ],
      [
        "A remote feature is unavailable",
        "Check the selected computer and its Gateway connection. Some tools need a newer Gateway; Desktop says when one does. Update only from the appropriate release channel."
      ],
      [
        "macOS asks about a folder",
        "The first time a terminal command opens Documents, Desktop, Downloads or an external disk, macOS asks whether “Muqun Terminal” may. Answer for every place at once in Settings → Computers → Terminal access to your folders, or later in System Settings → Privacy & Security."
      ],
      [
        "Updating Desktop",
        "Desktop checks its release channel and lets you choose when to restart. Your settings, pairings and conversations are kept, and terminals keep running in the Gateway while Desktop restarts."
      ]
    ],
    "set": {
      "heading": "Everything you need.",
      "desktop": "The window for all of it. Linux x86_64 and macOS on Apple silicon.",
      "gateway": "Runs on each computer you want to reach. It carries its own terminal, so there is nothing else to install.",
      "app": "The same sessions on your phone and tablet. iOS, iPadOS and Android."
    },
    "back": "Explore Desktop"
  },
  "zh-CN": {
    "film": ["播放 38 秒的 Desktop 影片","牧群 Desktop 导览：一个 Claude Code 会话，它的工具调用折叠成一行并展开；Gateway 重启后回来的终端；内嵌显示的笔记本电脑上的图片；以及首次启动时安装 Gateway。"],
    "lead": "你的智能体。",
    "accent": "完整的桌面工作台。",
    "intro": "一个原生窗口，汇集你所有电脑上的编程智能体：对话、常驻终端、文件，以及需要你来决定的事。Desktop 通过 牧群 Gateway 工作，首次启动时会替你安装好。",
    "platforms": "Linux x86_64、Apple silicon 上的 macOS 以及 Windows x64",
    "guide": "安装与使用指南",
    "agents": "沿用你现有的智能体，以及它们各自 CLI 已有的登录。",
    "workspace": "带你看看这个窗口。",
    "thisComputer": "本机",
    "showcase": [
      "一个窗口，容纳每台电脑上的每个智能体。",
      "牧群 Desktop 把你关联的每台电脑上的会话、终端和文件集中到一处，支持 Linux 和 macOS。它是安静的中心；离开电脑时，手机上的 App 会接着承载同样的会话。"
    ],
    "features": [
      [
        "工具调用折叠成一行，实时更新。",
        "两条消息之间的一连串工具调用合并为一行：显示正在进行的最新调用、调用次数、增删的行数和耗时。出错时会出现标记，点开即可定位到出错的那一组；点击该行可查看完整列表。"
      ],
      [
        "终端一直都在。",
        "终端标签页存在于 Gateway 中，而不是窗口里。退出 Desktop、重启或更新 Gateway 后，标签页会回到同一个 shell，滚动记录也都还在。其他电脑上的终端同样会保留并重新接上。"
      ],
      [
        "来自其他电脑的文件。",
        "智能体在已关联的电脑上工作时，它提到的文件会从那台电脑打开，图片直接内嵌显示，旁边标出电脑名称。除非你让它扩大范围，Desktop 只在该会话工作过的电脑上查找。"
      ],
      [
        "工作由 Gateway 完成。",
        "会话、终端和智能体设置都经由 牧群 Gateway。如果本机还没有 Gateway，Desktop 会告诉你，并提供安装或启动；Gateway 一有响应，它就会自动继续。"
      ]
    ],
    "steps": [
      [
        "选择起点",
        "选择电脑、已安装的智能体和项目文件夹，沿用智能体现有的身份验证。"
      ],
      [
        "展开工作空间",
        "发送目标、附加上下文，按需打开第二个面板，随时查看工具调用和修改。"
      ],
      [
        "延续对话",
        "通过侧栏或命令面板找到会话，返回草稿、回答问题或继续讨论。"
      ]
    ],
    "connection": "立足本机，连接你的其他电脑。",
    "local": [
      "本机",
      "Desktop 会自动连接本机的 Gateway。智能体、终端和智能体设置都在那里运行，所以关闭窗口后它们仍会继续。"
    ],
    "remote": [
      "你的其他电脑",
      "在“设置 → 电脑”中配对另一台电脑的 Gateway，即可使用它的会话、终端和文件。手机或平板上的 App 也能看到相同的会话。"
    ],
    "ready": "为下一个项目留出空间。",
    "guideTitle": "Desktop：从安装到日常使用。",
    "compatibility": "提供 Linux x86_64、Apple silicon 上的 macOS，以及 64 位 Windows 10 1809（Build 17763）和 Windows 11 的安装包；暂不支持 Intel Mac。Linux 安装包面向 Ubuntu 24.04（glibc 2.39）或更新版本，需要兼容的 GPU 图形栈和会话 D-Bus；内嵌网页内容还需要 WebKitGTK 4.1。macOS 应用已签名并经过公证。Windows 上桌面版只为当前用户安装，不需要管理员权限，并会在开始菜单和桌面添加 Muqun 快捷方式。远程功能取决于所连接的 Gateway 和智能体的能力。",
    "start": "开始第一个会话。",
    "shortcuts": "几个快捷键，让操作更顺手。",
    "keys": [
      "命令面板",
      "跳转到会话",
      "切换侧栏",
      "快捷键列表",
      "发送消息",
      "换行"
    ],
    "troubleshooting": "遇到缺失功能时。",
    "fixes": [
      [
        "某个智能体不可用",
        "在运行 Gateway 的电脑上安装它的 CLI 并登录，然后检查“设置 → 代理”。智能体设置属于 Gateway，重启 Gateway 后生效。Desktop 不会替你登录。"
      ],
      [
        "某个远程功能不可用",
        "检查所选电脑及其 Gateway 连接。有些工具需要更新版本的 Gateway，需要时 Desktop 会提示。只从相应的发布通道更新。"
      ],
      [
        "macOS 询问文件夹权限",
        "终端命令第一次打开“文稿”“桌面”“下载”或外置磁盘时，macOS 会询问是否允许“Muqun Terminal”访问。你可以在“设置 → 电脑 → 终端对文件夹的访问”中一次性为所有位置作答，也可以之后在“系统设置 → 隐私与安全性”中修改。"
      ],
      [
        "更新 Desktop",
        "Desktop 会检查自己的发布通道，并让你决定何时重启。你的设置、配对和对话都会保留；Desktop 重启期间，终端仍在 Gateway 中运行。"
      ]
    ],
    "set": {
      "heading": "所需的一切。",
      "desktop": "统揽一切的窗口。支持 Linux x86_64 和 Apple silicon 上的 macOS。",
      "gateway": "在每台你想访问的电脑上运行。它自带终端，无需另外安装其他东西。",
      "app": "在手机和平板上使用相同的会话。支持 iOS、iPadOS 和 Android。"
    },
    "back": "了解 Desktop"
  },
  "zh-TW": {
    "film": ["播放 38 秒的 Desktop 影片","牧群 Desktop 導覽：一個 Claude Code 工作階段，它的工具呼叫摺疊成一列並展開；Gateway 重新啟動後回來的終端機；內嵌顯示的筆電上的圖片；以及首次啟動時安裝 Gateway。"],
    "lead": "你的智慧體。",
    "accent": "完整的桌面工作空間。",
    "intro": "一個原生視窗，集中你所有電腦上的程式設計智慧體：對話、常駐終端機、檔案，以及需要你決定的事。Desktop 透過牧群 Gateway 運作，首次啟動時會替你安裝好。",
    "platforms": "Linux x86_64、Apple silicon 上的 macOS 以及 Windows x64",
    "guide": "安裝與使用指南",
    "agents": "沿用你現有的智慧體，以及它們各自 CLI 已有的登入。",
    "workspace": "帶你看看這個視窗。",
    "thisComputer": "本機",
    "showcase": [
      "一個視窗，容納每台電腦上的每個智慧體。",
      "牧群 Desktop 把你連結的每台電腦上的工作階段、終端機與檔案集中在一處，支援 Linux 與 macOS。它是安靜的中心；離開電腦時，手機上的 App 會接續相同的工作階段。"
    ],
    "features": [
      [
        "工具呼叫收合成一列，即時更新。",
        "兩則訊息之間的一連串工具呼叫會合併為一列：顯示正在進行的最新呼叫、呼叫次數、新增與刪除的行數，以及花費的時間。出錯時會出現標記，點開即可找到出錯的那一組；點選該列可查看完整清單。"
      ],
      [
        "終端機一直都在。",
        "終端機分頁存在於 Gateway 中，而不是視窗裡。結束 Desktop、重新啟動或更新 Gateway 後，分頁會回到同一個 shell，捲動記錄也都還在。其他電腦上的終端機同樣會保留並重新接上。"
      ],
      [
        "來自其他電腦的檔案。",
        "智慧體在已連結的電腦上工作時，它提到的檔案會從那台電腦開啟，圖片直接內嵌顯示，旁邊標出電腦名稱。除非你要求擴大範圍，Desktop 只會在該工作階段用過的電腦上尋找。"
      ],
      [
        "工作由 Gateway 完成。",
        "工作階段、終端機與智慧體設定都經由牧群 Gateway。如果本機還沒有 Gateway，Desktop 會告訴你，並提供安裝或啟動；Gateway 一有回應，它就會自動繼續。"
      ]
    ],
    "steps": [
      [
        "選擇起點",
        "選擇電腦、已安裝的智慧體與專案資料夾，沿用智慧體現有的驗證。"
      ],
      [
        "展開工作空間",
        "傳送目標、附加上下文，按需開啟第二個窗格，查看工具呼叫與變更。"
      ],
      [
        "延續對話",
        "透過側欄或命令面板找到工作階段，返回草稿、回答問題或繼續討論。"
      ]
    ],
    "connection": "立足本機，連接你的其他電腦。",
    "local": [
      "本機",
      "Desktop 會自動連線到本機的 Gateway。智慧體、終端機與智慧體設定都在那裡執行，所以關閉視窗後仍會繼續運作。"
    ],
    "remote": [
      "你的其他電腦",
      "在「設定 → 電腦」中配對另一台電腦的 Gateway，即可使用它的工作階段、終端機與檔案。手機或平板上的 App 也能看到相同的工作階段。"
    ],
    "ready": "為下一個專案留出空間。",
    "guideTitle": "Desktop：從安裝到日常使用。",
    "compatibility": "提供 Linux x86_64、Apple silicon 上的 macOS，以及 64 位元 Windows 10 1809（Build 17763）和 Windows 11 的安裝套件；目前尚不支援 Intel Mac。Linux 套件以 Ubuntu 24.04（glibc 2.39）或更新版本為對象，需要相容的 GPU 圖形堆疊與工作階段 D-Bus；內嵌網頁內容還需要 WebKitGTK 4.1。macOS App 已簽署並經過公證。Windows 上桌面版只為目前使用者安裝，不需要系統管理員權限，並會在開始功能表和桌面新增 Muqun 捷徑。遠端功能取決於所連線的 Gateway 與智慧體的能力。",
    "start": "開始第一個工作階段。",
    "shortcuts": "幾個快捷鍵，讓操作更順手。",
    "keys": [
      "命令面板",
      "跳至工作階段",
      "切換側欄",
      "快捷鍵列表",
      "傳送訊息",
      "換行"
    ],
    "troubleshooting": "遇到缺少功能時。",
    "fixes": [
      [
        "某個智慧體無法使用",
        "在執行 Gateway 的電腦上安裝它的 CLI 並登入，然後檢查「設定 → 代理程式」。智慧體設定屬於 Gateway，重新啟動 Gateway 後生效。Desktop 不會替你登入。"
      ],
      [
        "某個遠端功能無法使用",
        "檢查所選的電腦及其 Gateway 連線。有些工具需要較新的 Gateway，需要時 Desktop 會提示。請只從適當的釋出通道更新。"
      ],
      [
        "macOS 詢問檔案夾權限",
        "終端機指令第一次開啟「文件」、「桌面」、「下載項目」或外接磁碟時，macOS 會詢問是否允許“Muqun Terminal”存取。你可以在「設定 → 電腦 → 終端機對檔案夾的存取」中一次為所有位置作答，或之後在「系統設定 → 隱私權與安全性」中更改。"
      ],
      [
        "更新 Desktop",
        "Desktop 會檢查自己的釋出通道，並讓你決定何時重新啟動。你的設定、配對與對話都會保留；Desktop 重新啟動期間，終端機仍在 Gateway 中執行。"
      ]
    ],
    "set": {
      "heading": "所需的一切。",
      "desktop": "統整一切的視窗。支援 Linux x86_64 與 Apple silicon 上的 macOS。",
      "gateway": "在每台你想連線的電腦上執行。它內建終端機，無須另外安裝其他東西。",
      "app": "在手機與平板上使用相同的工作階段。支援 iOS、iPadOS 與 Android。"
    },
    "back": "探索 Desktop"
  },
  "ja": {
    "film": ["38 秒の Desktop 紹介動画を再生","牧群 Desktop のツアー：Claude Code のセッションと、1 行にまとまって展開されるツール呼び出し、Gateway の再起動後に戻ってくるターミナル、ノートパソコン上の画像のインライン表示、そして初回起動時の Gateway のインストール。"],
    "lead": "あなたのエージェントに。",
    "accent": "専用のデスクトップを。",
    "intro": "すべてのコンピュータのコーディングエージェントを、ひとつのネイティブウィンドウに。会話、保持されるターミナル、ファイル、あなたの判断が必要な事柄までまとめて扱えます。Desktop は牧群 Gateway を通じて動作し、初回起動時に Gateway をインストールします。",
    "platforms": "Linux x86_64、Apple silicon 搭載の macOS、Windows x64",
    "guide": "インストールとガイド",
    "agents": "いま使っているエージェントを、それぞれの CLI のサインインのまま使えます。",
    "workspace": "ウィンドウをひと回り。",
    "thisComputer": "このコンピュータ",
    "showcase": [
      "すべてのコンピュータの、すべてのエージェントをひとつのウィンドウに。",
      "牧群 Desktop は、リンクした各コンピュータのセッション、ターミナル、ファイルを Linux と macOS でひとつにまとめます。落ち着いて作業できる拠点です。席を離れても、スマートフォンのアプリが同じセッションを引き継ぎます。"
    ],
    "features": [
      [
        "ツール呼び出しはライブ更新される 1 行にまとまります。",
        "2 つのメッセージの間に続くツール呼び出しは 1 行にまとまり、実行中の最新の呼び出し、呼び出し回数、追加・削除された行数、かかった時間を表示します。失敗するとバッジが付き、失敗したグループを開けます。行をクリックすると一覧をすべて表示します。"
      ],
      [
        "消えないターミナル。",
        "ターミナルのタブはウィンドウではなく Gateway の中にあります。Desktop を終了しても、Gateway を再起動・アップデートしても、タブはスクロールバックごと同じシェルに戻ります。別のコンピュータのターミナルも同じように保持され、再接続されます。"
      ],
      [
        "ほかのコンピュータのファイルも。",
        "エージェントがリンク先のコンピュータで作業すると、エージェントが示したファイルはそのコンピュータから開き、画像はコンピュータ名を添えてインラインで表示されます。指示しない限り、Desktop はそのセッションが作業したコンピュータだけを探します。"
      ],
      [
        "処理は Gateway が担います。",
        "セッション、ターミナル、エージェント設定はすべて牧群 Gateway を通ります。このコンピュータに Gateway がなければ、Desktop がそれを知らせてインストールまたは起動を提案し、Gateway が応答した時点で自動的に続行します。"
      ]
    ],
    "steps": [
      [
        "出発点を選ぶ",
        "コンピュータ、インストール済みエージェント、プロジェクトフォルダを選択。エージェントの既存の認証を使います。"
      ],
      [
        "作業を広げる",
        "目標と資料を送り、必要に応じて別のペインを開きます。ツール呼び出しや変更をその場で確認できます。"
      ],
      [
        "会話をつなぐ",
        "サイドバーやコマンドパレットからセッションへ。下書きに戻り、質問に答え、会話を続けられます。"
      ]
    ],
    "connection": "このコンピュータを拠点に、ほかのコンピュータへ。",
    "local": [
      "このコンピュータ",
      "Desktop はこのコンピュータの Gateway に自動で接続します。エージェント、ターミナル、エージェント設定はすべてそこで動くので、ウィンドウを閉じても動き続けます。"
    ],
    "remote": [
      "ほかのコンピュータ",
      "「設定 → コンピュータ」で別のコンピュータの Gateway をペアリングすると、そのセッション、ターミナル、ファイルを扱えます。スマートフォンやタブレットのアプリにも同じセッションが表示されます。"
    ],
    "ready": "次のプロジェクトのための場所を。",
    "guideTitle": "Desktop の設定から日々の使い方まで。",
    "compatibility": "パッケージは Linux x86_64、Apple silicon 搭載の macOS、64 ビット版の Windows 10 1809（Build 17763）および Windows 11 向けに提供しています。Intel Mac にはまだ対応していません。Linux パッケージは Ubuntu 24.04（glibc 2.39）以降を対象とし、互換性のある GPU スタックとセッション D-Bus が必要です。埋め込み Web コンテンツには WebKitGTK 4.1 も必要です。macOS アプリは署名と公証を受けています。Windows では、Desktop は管理者権限なしで現在のユーザー用にのみインストールされ、スタートメニューとデスクトップに Muqun が追加されます。リモート機能は、接続先の Gateway とエージェントの対応状況によって異なります。",
    "start": "最初のセッション。",
    "shortcuts": "よく使うキーを覚える。",
    "keys": [
      "コマンドパレット",
      "セッションへ移動",
      "サイドバー切替",
      "ショートカット一覧",
      "メッセージを送信",
      "改行"
    ],
    "troubleshooting": "うまく見つからないとき。",
    "fixes": [
      [
        "エージェントが使えない",
        "Gateway を実行しているコンピュータにそのエージェントの CLI をインストールしてサインインし、「設定 → エージェント」を確認してください。エージェント設定は Gateway に属し、Gateway の再起動後に反映されます。Desktop が代わりにサインインすることはありません。"
      ],
      [
        "リモート機能が使えない",
        "選択中のコンピュータと、その Gateway への接続を確認してください。新しい Gateway が必要なツールもあり、その場合は Desktop が知らせます。アップデートは適切なリリースチャネルからのみ行ってください。"
      ],
      [
        "macOS がフォルダについて尋ねてくる",
        "ターミナルのコマンドが初めて「書類」「デスクトップ」「ダウンロード」や外部ディスクを開くと、macOS は “Muqun Terminal” にアクセスを許可するか尋ねます。「設定 → コンピュータ → フォルダへのターミナルのアクセス」ですべての場所にまとめて答えるか、あとから「システム設定 → プライバシーとセキュリティ」で変更できます。"
      ],
      [
        "Desktop のアップデート",
        "Desktop はリリースチャネルを確認し、再起動のタイミングを選べるようにします。設定、ペアリング、会話は保持され、Desktop の再起動中もターミナルは Gateway で動き続けます。"
      ]
    ],
    "set": {
      "heading": "必要なものはこれだけ。",
      "desktop": "すべてをまとめるウィンドウ。Linux x86_64 と Apple silicon 搭載の macOS に対応。",
      "gateway": "アクセスしたい各コンピュータで動作します。ターミナルを内蔵しているので、ほかにインストールするものはありません。",
      "app": "スマートフォンとタブレットで同じセッションを。iOS、iPadOS、Android に対応。"
    },
    "back": "Desktop を見る"
  },
  "ko": {
    "film": ["38초 Desktop 영상 재생","Muqun Desktop 둘러보기: Claude Code 세션과 한 줄로 접혔다가 펼쳐지는 도구 호출, Gateway가 다시 시작된 뒤 돌아오는 터미널, 노트북에 있는 사진의 인라인 표시, 그리고 처음 실행할 때의 Gateway 설치."],
    "lead": "나의 에이전트.",
    "accent": "제대로 된 데스크톱.",
    "intro": "모든 컴퓨터의 코딩 에이전트를 하나의 네이티브 창에서. 대화, 유지되는 터미널, 파일, 그리고 당신의 결정이 필요한 일까지 담습니다. Desktop은 Muqun Gateway를 통해 동작하며, 처음 실행할 때 Gateway를 대신 설치합니다.",
    "platforms": "Linux x86_64, Apple silicon 기반 macOS, Windows x64",
    "guide": "설치 및 사용 안내",
    "agents": "이미 쓰고 있는 에이전트를, 각 CLI에 로그인된 상태 그대로.",
    "workspace": "창 둘러보기.",
    "thisComputer": "이 컴퓨터",
    "showcase": [
      "모든 컴퓨터의 모든 에이전트를 하나의 창에서.",
      "Muqun Desktop은 연결한 각 컴퓨터의 세션, 터미널, 파일을 Linux와 macOS에서 한곳에 모읍니다. 차분한 작업의 중심이며, 자리를 비울 때는 휴대폰 앱이 같은 세션을 이어받습니다."
    ],
    "features": [
      [
        "도구 호출은 실시간으로 갱신되는 한 줄로 접힙니다.",
        "두 메시지 사이에 이어진 도구 호출은 한 줄로 표시됩니다. 진행 중인 최신 호출, 호출 횟수, 추가·삭제된 줄 수, 걸린 시간을 보여 줍니다. 실패하면 배지가 붙고, 배지를 누르면 문제가 생긴 그룹이 열립니다. 줄을 클릭하면 전체 목록을 볼 수 있습니다."
      ],
      [
        "사라지지 않는 터미널.",
        "터미널 탭은 창이 아니라 Gateway 안에 있습니다. Desktop을 종료하거나 Gateway를 재시작·업데이트해도 탭은 스크롤백과 함께 같은 셸로 돌아옵니다. 다른 컴퓨터의 터미널도 같은 방식으로 유지되고 다시 연결됩니다."
      ],
      [
        "다른 컴퓨터의 파일까지.",
        "에이전트가 연결된 컴퓨터에서 작업하면, 에이전트가 언급한 파일은 그 컴퓨터에서 열리고 이미지는 컴퓨터 이름과 함께 본문에 바로 표시됩니다. 더 넓게 찾도록 요청하지 않는 한 Desktop은 해당 세션이 작업한 컴퓨터에서만 찾습니다."
      ],
      [
        "일은 Gateway가 합니다.",
        "세션, 터미널, 에이전트 설정은 모두 Muqun Gateway를 거칩니다. 이 컴퓨터에 Gateway가 없으면 Desktop이 알려 주고 설치하거나 시작하도록 제안하며, Gateway가 응답하는 즉시 알아서 이어갑니다."
      ]
    ],
    "steps": [
      [
        "시작점 선택",
        "컴퓨터, 설치된 에이전트, 프로젝트 폴더를 고릅니다. 에이전트의 기존 인증을 사용합니다."
      ],
      [
        "작업 공간 펼치기",
        "목표와 맥락을 보내고 필요하면 두 번째 창을 여세요. 도구 호출과 변경 사항을 확인할 수 있습니다."
      ],
      [
        "대화 이어가기",
        "사이드바나 명령 팔레트에서 세션을 찾으세요. 초안으로 돌아가거나 질문에 답하고 대화를 이어갑니다."
      ]
    ],
    "connection": "내 컴퓨터를 중심으로, 다른 컴퓨터까지.",
    "local": [
      "이 컴퓨터",
      "Desktop은 이 컴퓨터의 Gateway에 알아서 연결합니다. 에이전트, 터미널, 에이전트 설정이 모두 그곳에서 실행되므로 창을 닫아도 계속 동작합니다."
    ],
    "remote": [
      "다른 컴퓨터",
      "설정 → 컴퓨터에서 다른 컴퓨터의 Gateway를 페어링하면 그 컴퓨터의 세션, 터미널, 파일로 작업할 수 있습니다. 휴대폰이나 태블릿 앱에서도 같은 세션이 보입니다."
    ],
    "ready": "다음 프로젝트를 위한 공간.",
    "guideTitle": "Desktop 설정부터 일상적인 사용까지.",
    "compatibility": "Linux x86_64용, Apple silicon 기반 macOS용, 64비트 Windows 10 1809(Build 17763) 또는 Windows 11용 패키지를 제공합니다. Intel Mac은 아직 지원하지 않습니다. Linux 패키지는 Ubuntu 24.04(glibc 2.39) 이상을 대상으로 하며, 호환되는 GPU 스택과 세션 D-Bus가 필요합니다. 내장 웹 콘텐츠에는 WebKitGTK 4.1도 필요합니다. macOS 앱은 서명 및 공증을 마쳤습니다. Windows에서 Desktop은 관리자 권한 없이 현재 사용자용으로만 설치되며, 시작 메뉴와 바탕 화면에 Muqun을 추가합니다. 원격 기능은 연결된 Gateway와 에이전트가 지원하는 기능에 따라 다릅니다.",
    "start": "첫 번째 세션.",
    "shortcuts": "자주 쓰는 단축키.",
    "keys": [
      "명령 팔레트",
      "세션으로 이동",
      "사이드바 전환",
      "단축키 목록",
      "메시지 보내기",
      "줄 바꿈"
    ],
    "troubleshooting": "무언가 보이지 않을 때.",
    "fixes": [
      [
        "에이전트를 사용할 수 없음",
        "Gateway가 실행 중인 컴퓨터에 해당 CLI를 설치하고 로그인한 뒤 설정 → 에이전트를 확인하세요. 에이전트 설정은 Gateway에 속하며 Gateway를 재시작한 후 적용됩니다. Desktop이 대신 로그인하지는 않습니다."
      ],
      [
        "원격 기능을 사용할 수 없음",
        "선택한 컴퓨터와 그 Gateway 연결을 확인하세요. 일부 도구는 더 새로운 Gateway가 필요하며, 이 경우 Desktop이 알려 줍니다. 업데이트는 알맞은 릴리스 채널에서만 하세요."
      ],
      [
        "macOS가 폴더 접근을 묻는 경우",
        "터미널 명령이 처음으로 문서, 데스크탑, 다운로드 폴더나 외장 디스크를 열면 macOS가 “Muqun Terminal”의 접근을 허용할지 묻습니다. 설정 → 컴퓨터 → 폴더에 대한 터미널 접근에서 모든 위치에 한 번에 답하거나, 나중에 시스템 설정 → 개인정보 보호 및 보안에서 바꿀 수 있습니다."
      ],
      [
        "Desktop 업데이트",
        "Desktop은 릴리스 채널을 확인하고 재시작 시점을 직접 고르게 합니다. 설정, 페어링, 대화는 그대로 유지되며, Desktop이 재시작하는 동안에도 터미널은 Gateway에서 계속 실행됩니다."
      ]
    ],
    "set": {
      "heading": "필요한 모든 것.",
      "desktop": "모든 것을 담는 창. Linux x86_64 및 Apple silicon 기반 macOS.",
      "gateway": "접속하려는 각 컴퓨터에서 실행됩니다. 터미널이 내장되어 있어 따로 설치할 것이 없습니다.",
      "app": "휴대폰과 태블릿에서도 같은 세션을. iOS, iPadOS, Android."
    },
    "back": "Desktop 둘러보기"
  },
  "th": {
    "film": ["เล่นวิดีโอ Desktop 38 วินาที","ทัวร์ Muqun Desktop: เซสชัน Claude Code ที่การเรียกใช้เครื่องมือถูกรวมเป็นแถวเดียวแล้วเปิดดู, เทอร์มินัลที่กลับมาหลัง Gateway รีสตาร์ต, รูปภาพจากแล็ปท็อปที่แสดงในบทสนทนา และการติดตั้ง Gateway เมื่อเปิดครั้งแรก"],
    "lead": "เอเจนต์ของคุณ",
    "accent": "เดสก์ท็อปที่พร้อมทำงาน",
    "intro": "หน้าต่างแบบเนทีฟหน้าต่างเดียวสำหรับเอเจนต์เขียนโค้ดบนคอมพิวเตอร์ทุกเครื่องของคุณ ทั้งบทสนทนา เทอร์มินัลที่คงอยู่ ไฟล์ และเรื่องที่รอการตัดสินใจจากคุณ Desktop ทำงานผ่าน Muqun Gateway และติดตั้ง Gateway ให้เองเมื่อเปิดครั้งแรก",
    "platforms": "Linux x86_64, macOS บน Apple silicon และ Windows x64",
    "guide": "การติดตั้งและคู่มือ",
    "agents": "ใช้เอเจนต์ที่คุณมีอยู่แล้ว พร้อมการลงชื่อเข้าใช้ที่ CLI ของแต่ละตัวมีอยู่แล้ว",
    "workspace": "พาชมหน้าต่าง",
    "thisComputer": "คอมพิวเตอร์เครื่องนี้",
    "showcase": [
      "หน้าต่างเดียวสำหรับทุกเอเจนต์ บนทุกเครื่อง",
      "Muqun Desktop รวมเซสชัน เทอร์มินัล และไฟล์ของคอมพิวเตอร์ทุกเครื่องที่คุณเชื่อมไว้ในที่เดียว ทั้งบน Linux และ macOS เป็นศูนย์กลางที่สงบ และเมื่อคุณลุกออกไป แอปบนโทรศัพท์ก็ใช้เซสชันเดียวกันต่อได้"
    ],
    "features": [
      [
        "การเรียกใช้เครื่องมือรวมเป็นแถวเดียวที่อัปเดตสด",
        "ระหว่างสองข้อความ การเรียกใช้เครื่องมือที่ต่อเนื่องกันจะแสดงเป็นแถวเดียว ได้แก่ การเรียกล่าสุดขณะกำลังทำงาน จำนวนครั้ง จำนวนบรรทัดที่เพิ่มและลบ และเวลาที่ใช้ หากล้มเหลวจะมีป้ายกำกับที่เปิดไปยังกลุ่มที่เกิดปัญหา คลิกแถวเพื่อดูรายการทั้งหมด"
      ],
      [
        "เทอร์มินัลที่อยู่ต่อ",
        "แท็บเทอร์มินัลอยู่ใน Gateway ไม่ใช่ในหน้าต่าง ปิด Desktop รีสตาร์ตหรืออัปเดต Gateway แท็บก็จะกลับมาที่เชลล์เดิมพร้อมประวัติการเลื่อน เทอร์มินัลบนคอมพิวเตอร์เครื่องอื่นก็ถูกเก็บไว้และเชื่อมต่อกลับในแบบเดียวกัน"
      ],
      [
        "ไฟล์จากคอมพิวเตอร์เครื่องอื่น",
        "เมื่อเอเจนต์ทำงานบนคอมพิวเตอร์ที่เชื่อมไว้ ไฟล์ที่เอเจนต์อ้างถึงจะเปิดจากเครื่องนั้น และรูปภาพจะแสดงในบทสนทนาพร้อมชื่อเครื่องกำกับ Desktop จะค้นหาเฉพาะในเครื่องที่เซสชันนั้นเคยทำงาน เว้นแต่คุณจะขอให้ค้นหากว้างขึ้น"
      ],
      [
        "Gateway เป็นผู้ทำงาน",
        "เซสชัน เทอร์มินัล และการตั้งค่าเอเจนต์ล้วนผ่าน Muqun Gateway หากเครื่องนี้ยังไม่มี Desktop จะแจ้งให้ทราบและเสนอให้ติดตั้งหรือเริ่มการทำงาน แล้วทำงานต่อเองทันทีที่ Gateway ตอบสนอง"
      ]
    ],
    "steps": [
      [
        "เลือกจุดเริ่มต้น",
        "เลือกคอมพิวเตอร์ เอเจนต์ที่ติดตั้ง และโฟลเดอร์โปรเจกต์ ใช้การยืนยันตัวตนเดิมของเอเจนต์"
      ],
      [
        "เพิ่มพื้นที่ให้งาน",
        "ส่งเป้าหมาย แนบบริบท และเปิดช่องที่สองเมื่อต้องการ ตรวจเครื่องมือและการเปลี่ยนแปลงระหว่างทำงาน"
      ],
      [
        "ต่อบทสนทนาได้เสมอ",
        "ค้นหาเซสชันในแถบด้านข้างหรือแผงคำสั่ง กลับไปที่ฉบับร่าง ตอบคำถาม หรือคุยต่อ"
      ]
    ],
    "connection": "ทำงานบนเครื่องคุณ เชื่อมถึงเครื่องอื่นของคุณ",
    "local": [
      "คอมพิวเตอร์เครื่องนี้",
      "Desktop เชื่อมต่อกับ Gateway บนเครื่องนี้เอง เอเจนต์ เทอร์มินัล และการตั้งค่าเอเจนต์ทำงานอยู่ที่นั่นทั้งหมด จึงยังทำงานต่อแม้คุณปิดหน้าต่าง"
    ],
    "remote": [
      "คอมพิวเตอร์เครื่องอื่นของคุณ",
      "จับคู่ Gateway ของเครื่องอื่นใน การตั้งค่า → คอมพิวเตอร์ เพื่อทำงานกับเซสชัน เทอร์มินัล และไฟล์ของเครื่องนั้น แอปบนโทรศัพท์หรือแท็บเล็ตจะเห็นเซสชันเดียวกัน"
    ],
    "ready": "เตรียมพื้นที่ให้โปรเจกต์ถัดไป",
    "guideTitle": "Desktop ตั้งแต่เริ่มต้นจนถึงทุกวัน",
    "compatibility": "มีแพ็กเกจสำหรับ Linux x86_64, macOS บน Apple silicon และ Windows 10 1809 (Build 17763) หรือ Windows 11 แบบ 64 บิต ยังไม่รองรับ Mac ที่ใช้ Intel แพ็กเกจ Linux รองรับ Ubuntu 24.04 (glibc 2.39) ขึ้นไป และต้องมีสแตก GPU ที่เข้ากันได้และ D-Bus ของเซสชัน เนื้อหาเว็บแบบฝังยังต้องใช้ WebKitGTK 4.1 แอป macOS ได้รับการเซ็นชื่อและผ่านการรับรอง (notarization) จาก Apple แล้ว บน Windows Desktop จะติดตั้งให้เฉพาะผู้ใช้ปัจจุบันโดยไม่ต้องใช้สิทธิ์ผู้ดูแลระบบ และเพิ่ม Muqun ในเมนูเริ่มและเดสก์ท็อป ฟีเจอร์ระยะไกลขึ้นอยู่กับความสามารถของ Gateway และเอเจนต์ที่เชื่อมต่อ",
    "start": "เซสชันแรกของคุณ",
    "shortcuts": "ปุ่มไม่กี่ปุ่มช่วยได้มาก",
    "keys": [
      "แผงคำสั่ง",
      "ไปยังเซสชัน",
      "สลับแถบด้านข้าง",
      "แป้นพิมพ์ลัด",
      "ส่งข้อความ",
      "ขึ้นบรรทัดใหม่"
    ],
    "troubleshooting": "เมื่อมีบางอย่างหายไป",
    "fixes": [
      [
        "เอเจนต์ใช้งานไม่ได้",
        "ติดตั้งและลงชื่อเข้าใช้ CLI ของเอเจนต์บนเครื่องที่รัน Gateway แล้วตรวจสอบที่ การตั้งค่า → เอเจนต์ การตั้งค่าเอเจนต์เป็นของ Gateway และมีผลหลังจาก Gateway รีสตาร์ต Desktop จะไม่ลงชื่อเข้าใช้แทนคุณ"
      ],
      [
        "ฟีเจอร์ระยะไกลใช้งานไม่ได้",
        "ตรวจสอบคอมพิวเตอร์ที่เลือกและการเชื่อมต่อกับ Gateway ของเครื่องนั้น เครื่องมือบางอย่างต้องใช้ Gateway ที่ใหม่กว่า ซึ่ง Desktop จะแจ้งให้ทราบ อัปเดตจากช่องทางรุ่นที่เหมาะสมเท่านั้น"
      ],
      [
        "macOS ถามเรื่องโฟลเดอร์",
        "ครั้งแรกที่คำสั่งในเทอร์มินัลเปิดโฟลเดอร์เอกสาร เดสก์ท็อป ดาวน์โหลด หรือดิสก์ภายนอก macOS จะถามว่าอนุญาตให้ “Muqun Terminal” เข้าถึงหรือไม่ ตอบสำหรับทุกตำแหน่งพร้อมกันได้ที่ การตั้งค่า → คอมพิวเตอร์ → สิทธิ์เข้าถึงโฟลเดอร์ของเทอร์มินัล หรือเปลี่ยนภายหลังที่ การตั้งค่าระบบ → ความเป็นส่วนตัวและความปลอดภัย"
      ],
      [
        "การอัปเดต Desktop",
        "Desktop ตรวจสอบช่องทางรุ่นของตนและให้คุณเลือกเวลารีสตาร์ต การตั้งค่า การจับคู่ และบทสนทนาจะถูกเก็บไว้ และเทอร์มินัลยังทำงานต่อใน Gateway ระหว่างที่ Desktop รีสตาร์ต"
      ]
    ],
    "set": {
      "heading": "ทุกอย่างที่คุณต้องใช้",
      "desktop": "หน้าต่างสำหรับทุกอย่าง Linux x86_64 และ macOS บน Apple silicon",
      "gateway": "ทำงานบนคอมพิวเตอร์แต่ละเครื่องที่คุณต้องการเข้าถึง มีเทอร์มินัลในตัว จึงไม่ต้องติดตั้งอะไรเพิ่ม",
      "app": "เซสชันเดียวกันบนโทรศัพท์และแท็บเล็ต iOS, iPadOS และ Android"
    },
    "back": "สำรวจ Desktop"
  },
  "vi": {
    "film": ["Phát video Desktop dài 38 giây","Giới thiệu Muqun Desktop: một phiên Claude Code với các lệnh gọi công cụ gộp thành một dòng rồi mở ra, một terminal quay lại sau khi Gateway khởi động lại, một hình ảnh từ laptop hiển thị ngay trong cuộc trò chuyện, và lần chạy đầu tiên cài đặt Gateway."],
    "lead": "Agent của bạn.",
    "accent": "Một desktop đúng nghĩa.",
    "intro": "Một cửa sổ gốc duy nhất cho các agent lập trình trên mọi máy tính của bạn: hội thoại, terminal được giữ lại, tệp và những quyết định cần đến bạn. Desktop hoạt động thông qua Muqun Gateway và tự cài Gateway cho bạn ở lần mở đầu tiên.",
    "platforms": "Linux x86_64, macOS trên Apple silicon và Windows x64",
    "guide": "Cài đặt và hướng dẫn",
    "agents": "Các agent bạn đang dùng, với phiên đăng nhập mà CLI của chúng đã có sẵn.",
    "workspace": "Tham quan cửa sổ.",
    "thisComputer": "Máy tính này",
    "showcase": [
      "Một cửa sổ cho mọi agent, trên mọi máy tính.",
      "Muqun Desktop gom phiên, terminal và tệp của từng máy tính bạn liên kết về một chỗ, trên Linux và macOS. Đây là trung tâm yên tĩnh; khi bạn rời đi, ứng dụng trên điện thoại tiếp tục với cùng các phiên."
    ],
    "features": [
      [
        "Lệnh gọi công cụ gộp thành một dòng cập nhật trực tiếp.",
        "Giữa hai tin nhắn, một chuỗi lệnh gọi công cụ hiển thị thành một dòng: lệnh gọi mới nhất khi đang chạy, tổng số lệnh gọi, số dòng thêm và xóa, cùng thời gian thực hiện. Khi có lỗi, một huy hiệu sẽ mở đúng nhóm bị lỗi; nhấp vào dòng để xem toàn bộ danh sách."
      ],
      [
        "Terminal không mất đi.",
        "Tab terminal nằm trong Gateway, không phải trong cửa sổ. Thoát Desktop, khởi động lại hay cập nhật Gateway, tab vẫn quay về đúng shell cũ cùng lịch sử cuộn. Terminal trên máy tính khác cũng được giữ và kết nối lại theo cách tương tự."
      ],
      [
        "Tệp từ các máy tính khác.",
        "Khi agent làm việc trên một máy tính đã liên kết, các tệp nó nhắc đến sẽ mở từ máy đó, còn hình ảnh hiển thị ngay trong nội dung kèm tên máy. Desktop chỉ tìm trên những máy mà phiên đã làm việc, trừ khi bạn yêu cầu tìm rộng hơn."
      ],
      [
        "Gateway đảm nhận công việc.",
        "Phiên, terminal và cài đặt agent đều đi qua Muqun Gateway. Nếu máy này chưa có Gateway, Desktop sẽ báo và đề nghị cài đặt hoặc khởi động, rồi tự tiếp tục ngay khi Gateway phản hồi."
      ]
    ],
    "steps": [
      [
        "Chọn điểm bắt đầu",
        "Chọn máy tính, agent đã cài và thư mục dự án. Dùng thông tin xác thực sẵn có của agent."
      ],
      [
        "Dành chỗ cho công việc",
        "Gửi mục tiêu, đính kèm ngữ cảnh và mở ngăn thứ hai khi cần. Theo dõi công cụ và thay đổi ngay khi xuất hiện."
      ],
      [
        "Giữ mạch hội thoại",
        "Tìm phiên trong thanh bên hoặc bảng lệnh. Trở lại bản nháp, trả lời câu hỏi hoặc tiếp tục hội thoại."
      ]
    ],
    "connection": "Tại máy của bạn. Kết nối các máy khác.",
    "local": [
      "Máy tính này",
      "Desktop tự kết nối với Gateway trên máy này. Agent, terminal và cài đặt agent đều chạy ở đó, nên vẫn tiếp tục khi bạn đóng cửa sổ."
    ],
    "remote": [
      "Các máy tính khác của bạn",
      "Ghép đôi Gateway của máy khác trong Cài đặt → Máy tính để làm việc với phiên, terminal và tệp của máy đó. Ứng dụng trên điện thoại hoặc máy tính bảng cũng thấy cùng các phiên."
    ],
    "ready": "Dành chỗ cho dự án tiếp theo.",
    "guideTitle": "Desktop, từ thiết lập đến sử dụng hằng ngày.",
    "compatibility": "Có gói cài đặt cho Linux x86_64, macOS trên Apple silicon và Windows 10 1809 (Build 17763) hoặc Windows 11 64 bit; chưa hỗ trợ máy Mac dùng Intel. Gói Linux dành cho Ubuntu 24.04 (glibc 2.39) trở lên, cần ngăn xếp GPU tương thích và D-Bus của phiên; nội dung web nhúng còn cần WebKitGTK 4.1. Ứng dụng macOS đã được ký và được Apple xác thực (notarize). Trên Windows, Desktop chỉ cài cho người dùng hiện tại, không cần quyền quản trị, và thêm Muqun vào menu Start và màn hình nền. Tính năng từ xa phụ thuộc vào khả năng của Gateway và agent đang kết nối.",
    "start": "Phiên đầu tiên của bạn.",
    "shortcuts": "Vài phím giúp đi xa hơn.",
    "keys": [
      "Bảng lệnh",
      "Chuyển đến phiên",
      "Ẩn/hiện thanh bên",
      "Phím tắt",
      "Gửi tin nhắn",
      "Xuống dòng"
    ],
    "troubleshooting": "Khi thiếu điều gì đó.",
    "fixes": [
      [
        "Agent không khả dụng",
        "Cài đặt và đăng nhập CLI của agent trên máy đang chạy Gateway, rồi kiểm tra Cài đặt → Tác tử. Cài đặt agent thuộc về Gateway và có hiệu lực sau khi Gateway khởi động lại. Desktop không đăng nhập thay bạn."
      ],
      [
        "Tính năng từ xa không khả dụng",
        "Kiểm tra máy tính đã chọn và kết nối Gateway của máy đó. Một số công cụ cần Gateway mới hơn; Desktop sẽ cho bạn biết khi cần. Chỉ cập nhật từ kênh phát hành phù hợp."
      ],
      [
        "macOS hỏi về một thư mục",
        "Lần đầu một lệnh terminal mở Tài liệu, Màn hình nền, Tải về hoặc ổ đĩa ngoài, macOS sẽ hỏi có cho phép “Muqun Terminal” truy cập không. Trả lời cho mọi vị trí cùng lúc trong Cài đặt → Máy tính → Quyền truy cập thư mục của terminal, hoặc sau này trong Cài đặt hệ thống → Quyền riêng tư & Bảo mật."
      ],
      [
        "Cập nhật Desktop",
        "Desktop kiểm tra kênh phát hành của mình và để bạn chọn lúc khởi động lại. Cài đặt, ghép đôi và hội thoại đều được giữ nguyên, và terminal vẫn chạy trong Gateway khi Desktop khởi động lại."
      ]
    ],
    "set": {
      "heading": "Mọi thứ bạn cần.",
      "desktop": "Cửa sổ cho tất cả. Linux x86_64 và macOS trên Apple silicon.",
      "gateway": "Chạy trên mỗi máy tính bạn muốn truy cập. Gateway có sẵn terminal riêng, nên không cần cài thêm gì.",
      "app": "Cùng các phiên trên điện thoại và máy tính bảng. iOS, iPadOS và Android."
    },
    "back": "Khám phá Desktop"
  },
  "de": {
    "film": ["Den 38-sekündigen Desktop-Film abspielen","Ein Rundgang durch Muqun Desktop: eine Claude-Code-Sitzung, deren Werkzeugaufrufe zu einer Zeile zusammengefasst und aufgeklappt werden, ein Terminal, das nach dem Neustart des Gateways zurückkommt, ein Bild vom Laptop direkt im Verlauf und der erste Start, der das Gateway installiert."],
    "lead": "Deine Agenten.",
    "accent": "Ein echter Desktop.",
    "intro": "Ein natives Fenster für die Coding-Agenten auf all deinen Computern: Unterhaltungen, dauerhafte Terminals, Dateien und die Entscheidungen, die dich brauchen. Desktop arbeitet über Muqun Gateway und installiert es beim ersten Start für dich.",
    "platforms": "Linux x86_64, macOS auf Apple silicon und Windows x64",
    "guide": "Installation & Anleitung",
    "agents": "Deine vorhandenen Agenten, mit der Anmeldung, die ihre eigenen CLIs schon haben.",
    "workspace": "Ein Rundgang durch das Fenster.",
    "thisComputer": "Dieser Computer",
    "showcase": [
      "Ein Fenster für jeden Agenten, auf jedem Computer.",
      "Muqun Desktop bündelt die Sitzungen, Terminals und Dateien jedes verknüpften Computers an einem Ort, unter Linux und macOS. Es ist der ruhige Mittelpunkt; wenn du weggehst, führt die App auf deinem Handy dieselben Sitzungen weiter."
    ],
    "features": [
      [
        "Werkzeugaufrufe falten sich zu einer Live-Zeile.",
        "Zwischen zwei Nachrichten wird eine Folge von Werkzeugaufrufen zu einer Zeile: der neueste Aufruf, während er läuft, wie viele es waren, hinzugefügte und entfernte Zeilen und die Dauer. Ein Fehler bekommt ein Abzeichen, das die Gruppe öffnet, in der es schiefging; ein Klick auf die Zeile zeigt die ganze Liste."
      ],
      [
        "Terminals, die bleiben.",
        "Ein Terminal-Tab lebt im Gateway, nicht im Fenster. Beende Desktop, starte das Gateway neu oder aktualisiere es, und der Tab kehrt mit seinem Verlauf zur selben Shell zurück. Terminals auf einem anderen Computer werden genauso behalten und wieder verbunden."
      ],
      [
        "Dateien von deinen anderen Computern.",
        "Arbeitet ein Agent auf einem verknüpften Computer, öffnen sich die Dateien, die er nennt, von diesem Computer, und seine Bilder erscheinen direkt im Verlauf, mit dem Namen des Computers daneben. Desktop sucht nur auf den Computern, auf denen die Sitzung gearbeitet hat, es sei denn, du bittest um eine weitere Suche."
      ],
      [
        "Das Gateway erledigt die Arbeit.",
        "Sitzungen, Terminals und Agenteneinstellungen laufen alle über Muqun Gateway. Hat dieser Computer keins, sagt Desktop das und bietet an, es zu installieren oder zu starten, und macht von selbst weiter, sobald es antwortet."
      ]
    ],
    "steps": [
      [
        "Startpunkt wählen",
        "Wähle Computer, installierten Agenten und Projektordner. Die bestehende Anmeldung des Agenten bleibt erhalten."
      ],
      [
        "Raum für die Arbeit",
        "Sende ein Ziel, füge Kontext hinzu und öffne bei Bedarf einen zweiten Bereich. Verfolge Werkzeugaufrufe und Änderungen."
      ],
      [
        "Den Faden behalten",
        "Finde Sitzungen in der Seitenleiste oder Befehlspalette. Kehre zum Entwurf zurück, beantworte Fragen und setze das Gespräch fort."
      ]
    ],
    "connection": "Auf deinem Computer zu Hause. Mit deinen anderen verbunden.",
    "local": [
      "Dieser Computer",
      "Desktop verbindet sich von selbst mit dem Gateway auf diesem Computer. Agenten, Terminals und Agenteneinstellungen laufen dort, deshalb arbeiten sie weiter, wenn du das Fenster schließt."
    ],
    "remote": [
      "Deine anderen Computer",
      "Koppel das Gateway eines anderen Computers unter Einstellungen → Computer, um mit seinen Sitzungen, Terminals und Dateien zu arbeiten. Die App auf deinem Handy oder Tablet sieht dieselben Sitzungen."
    ],
    "ready": "Platz für dein nächstes Projekt.",
    "guideTitle": "Desktop: Einrichtung und tägliche Arbeit.",
    "compatibility": "Pakete gibt es für Linux x86_64, für macOS auf Apple silicon und für 64-Bit-Windows 10 1809 (Build 17763) oder Windows 11; Intel-Macs werden noch nicht unterstützt. Linux-Pakete sind für Ubuntu 24.04 (glibc 2.39) oder neuer gedacht und brauchen einen kompatiblen GPU-Stack und einen Session-D-Bus; eingebettete Webinhalte brauchen außerdem WebKitGTK 4.1. Die macOS-App ist signiert und notarisiert. Unter Windows wird Desktop nur für dein Benutzerkonto installiert, ohne Administratorrechte, und legt Muqun im Startmenü und auf dem Desktop ab. Remote-Funktionen hängen vom verbundenen Gateway und den Fähigkeiten des Agenten ab.",
    "start": "Deine erste Sitzung.",
    "shortcuts": "Wenige Tasten, kurze Wege.",
    "keys": [
      "Befehlspalette",
      "Zur Sitzung springen",
      "Seitenleiste umschalten",
      "Tastenkürzel",
      "Nachricht senden",
      "Neue Zeile"
    ],
    "troubleshooting": "Wenn etwas fehlt.",
    "fixes": [
      [
        "Ein Agent ist nicht verfügbar",
        "Installiere sein CLI auf dem Computer, auf dem das Gateway läuft, melde dich dort an und prüfe dann Einstellungen → Agenten. Agenteneinstellungen gehören zum Gateway und gelten nach dessen Neustart. Desktop meldet dich nicht an."
      ],
      [
        "Eine Remote-Funktion ist nicht verfügbar",
        "Prüfe den ausgewählten Computer und seine Gateway-Verbindung. Manche Werkzeuge brauchen ein neueres Gateway; Desktop sagt dir, wann. Aktualisiere nur über den passenden Release-Kanal."
      ],
      [
        "macOS fragt nach einem Ordner",
        "Wenn ein Terminalbefehl zum ersten Mal Dokumente, Schreibtisch, Downloads oder ein externes Laufwerk öffnet, fragt macOS, ob “Muqun Terminal” darauf zugreifen darf. Beantworte das für alle Orte auf einmal unter Einstellungen → Computer → Terminalzugriff auf deine Ordner oder später unter Systemeinstellungen → Datenschutz & Sicherheit."
      ],
      [
        "Desktop aktualisieren",
        "Desktop prüft seinen Release-Kanal und lässt dich entscheiden, wann neu gestartet wird. Deine Einstellungen, Kopplungen und Unterhaltungen bleiben erhalten, und Terminals laufen im Gateway weiter, während Desktop neu startet."
      ]
    ],
    "set": {
      "heading": "Alles, was du brauchst.",
      "desktop": "Das Fenster für alles. Linux x86_64 und macOS auf Apple silicon.",
      "gateway": "Läuft auf jedem Computer, den du erreichen willst. Es bringt sein eigenes Terminal mit, du musst also nichts weiter installieren.",
      "app": "Dieselben Sitzungen auf Handy und Tablet. iOS, iPadOS und Android."
    },
    "back": "Desktop entdecken"
  },
  "fr": {
    "film": ["Lire le film Desktop de 38 secondes","Visite de Muqun Desktop : une session Claude Code dont les appels d’outils sont regroupés sur une ligne puis dépliés, un terminal qui revient après le redémarrage du Gateway, une image du portable affichée dans la conversation, et le premier lancement qui installe le Gateway."],
    "lead": "Vos agents.",
    "accent": "Un vrai bureau.",
    "intro": "Une seule fenêtre native pour les agents de code de tous vos ordinateurs : conversations, terminaux conservés, fichiers et décisions qui vous attendent. Desktop passe par Muqun Gateway et l’installe pour vous au premier lancement.",
    "platforms": "Linux x86_64, macOS sur Apple silicon et Windows x64",
    "guide": "Installation et guide",
    "agents": "Vos agents existants, avec la connexion que leurs propres CLI ont déjà.",
    "workspace": "Visite guidée de la fenêtre.",
    "thisComputer": "Cet ordinateur",
    "showcase": [
      "Une fenêtre pour chaque agent, sur chaque ordinateur.",
      "Muqun Desktop réunit au même endroit les sessions, les terminaux et les fichiers de chaque ordinateur que vous reliez, sous Linux et macOS. C’est le centre calme ; quand vous vous éloignez, l’app sur votre téléphone reprend les mêmes sessions."
    ],
    "features": [
      [
        "Les appels d’outils se replient en une ligne en direct.",
        "Entre deux messages, une suite d’appels d’outils tient sur une seule ligne : le dernier appel en cours, leur nombre, les lignes ajoutées et supprimées, et la durée. Un échec reçoit un badge qui ouvre le groupe où il s’est produit ; cliquez sur la ligne pour voir la liste complète."
      ],
      [
        "Des terminaux qui restent.",
        "Un onglet de terminal vit dans le Gateway, pas dans la fenêtre. Quittez Desktop, redémarrez ou mettez à jour le Gateway : l’onglet revient au même shell, avec son historique de défilement. Les terminaux d’un autre ordinateur sont conservés et rattachés de la même façon."
      ],
      [
        "Les fichiers de vos autres ordinateurs.",
        "Quand un agent travaille sur un ordinateur relié, les fichiers qu’il cite s’ouvrent depuis cet ordinateur, et ses images s’affichent dans le fil avec le nom de l’ordinateur à côté. Desktop ne cherche que sur les ordinateurs où la session a travaillé, sauf si vous lui demandez d’élargir la recherche."
      ],
      [
        "Le Gateway fait le travail.",
        "Sessions, terminaux et paramètres des agents passent tous par Muqun Gateway. Si cet ordinateur n’en a pas, Desktop vous le signale et propose de l’installer ou de le démarrer, puis continue tout seul dès qu’il répond."
      ]
    ],
    "steps": [
      [
        "Choisir un point de départ",
        "Sélectionnez un ordinateur, un agent installé et un dossier de projet. Utilisez l’authentification existante de l’agent."
      ],
      [
        "Donner de l’espace au travail",
        "Envoyez un objectif, ajoutez du contexte et ouvrez un second volet si nécessaire. Suivez les outils et les modifications."
      ],
      [
        "Garder le fil",
        "Retrouvez les sessions dans la barre latérale ou la palette de commandes. Revenez au brouillon, répondez ou poursuivez la conversation."
      ]
    ],
    "connection": "Chez vous sur votre ordinateur. Relié à vos autres machines.",
    "local": [
      "Cet ordinateur",
      "Desktop se connecte tout seul au Gateway de cet ordinateur. Agents, terminaux et paramètres des agents y tournent : ils continuent donc quand vous fermez la fenêtre."
    ],
    "remote": [
      "Vos autres ordinateurs",
      "Associez le Gateway d’un autre ordinateur dans Paramètres → Ordinateurs pour travailler avec ses sessions, ses terminaux et ses fichiers. L’app sur votre téléphone ou votre tablette voit les mêmes sessions."
    ],
    "ready": "Une place pour votre prochain projet.",
    "guideTitle": "Desktop, de la configuration au quotidien.",
    "compatibility": "Des paquets sont disponibles pour Linux x86_64, pour macOS sur Apple silicon et pour Windows 10 1809 (Build 17763) ou Windows 11 en 64 bits ; les Mac Intel ne sont pas encore pris en charge. Les paquets Linux visent Ubuntu 24.04 (glibc 2.39) ou plus récent et nécessitent une pile GPU compatible et un D-Bus de session ; le contenu web intégré nécessite aussi WebKitGTK 4.1. L’app macOS est signée et notarisée. Sous Windows, Desktop s’installe uniquement pour votre utilisateur, sans droits d’administrateur, et ajoute Muqun au menu Démarrer et au bureau. Les fonctions à distance dépendent du Gateway connecté et des capacités de l’agent.",
    "start": "Votre première session.",
    "shortcuts": "Quelques touches suffisent.",
    "keys": [
      "Palette de commandes",
      "Aller à une session",
      "Afficher la barre latérale",
      "Raccourcis clavier",
      "Envoyer le message",
      "Nouvelle ligne"
    ],
    "troubleshooting": "Si quelque chose manque.",
    "fixes": [
      [
        "Un agent n’est pas disponible",
        "Installez sa CLI et connectez-vous sur l’ordinateur qui exécute le Gateway, puis vérifiez Paramètres → Agents. Les paramètres des agents appartiennent au Gateway et prennent effet après son redémarrage. Desktop ne se connecte pas à votre place."
      ],
      [
        "Une fonction à distance n’est pas disponible",
        "Vérifiez l’ordinateur sélectionné et sa connexion au Gateway. Certains outils exigent un Gateway plus récent ; Desktop vous le signale le cas échéant. Ne mettez à jour que depuis le canal de publication approprié."
      ],
      [
        "macOS pose une question sur un dossier",
        "La première fois qu’une commande du terminal ouvre Documents, Bureau, Téléchargements ou un disque externe, macOS demande si “Muqun Terminal” peut y accéder. Répondez pour tous les emplacements à la fois dans Paramètres → Ordinateurs → Accès du terminal à vos dossiers, ou plus tard dans Réglages Système → Confidentialité et sécurité."
      ],
      [
        "Mettre à jour Desktop",
        "Desktop consulte son canal de publication et vous laisse choisir quand redémarrer. Vos paramètres, associations et conversations sont conservés, et les terminaux continuent de tourner dans le Gateway pendant le redémarrage de Desktop."
      ]
    ],
    "set": {
      "heading": "Tout ce qu’il vous faut.",
      "desktop": "La fenêtre qui réunit tout. Linux x86_64 et macOS sur Apple silicon.",
      "gateway": "Tourne sur chaque ordinateur que vous voulez atteindre. Il embarque son propre terminal : rien d’autre à installer.",
      "app": "Les mêmes sessions sur votre téléphone et votre tablette. iOS, iPadOS et Android."
    },
    "back": "Découvrir Desktop"
  },
  "es": {
    "film": ["Reproducir el vídeo de Desktop de 38 segundos","Un recorrido por Muqun Desktop: una sesión de Claude Code cuyas llamadas a herramientas se agrupan en una fila y se despliegan, un terminal que vuelve tras reiniciar el Gateway, una imagen del portátil mostrada en la conversación y el primer inicio, que instala el Gateway."],
    "lead": "Tus agentes.",
    "accent": "Un escritorio de verdad.",
    "intro": "Una sola ventana nativa para los agentes de programación de todos tus ordenadores: conversaciones, terminales que se mantienen, archivos y las decisiones que te necesitan. Desktop funciona a través de Muqun Gateway y lo instala por ti la primera vez que lo abres.",
    "platforms": "Linux x86_64, macOS en Apple silicon y Windows x64",
    "guide": "Instalación y guía",
    "agents": "Tus agentes de siempre, con la sesión que ya tienen iniciada sus propias CLI.",
    "workspace": "Un recorrido por la ventana.",
    "thisComputer": "Este ordenador",
    "showcase": [
      "Una ventana para cada agente, en cada ordenador.",
      "Muqun Desktop reúne en un solo lugar las sesiones, los terminales y los archivos de cada ordenador que vinculas, en Linux y macOS. Es el centro tranquilo; cuando te alejas, la app de tu teléfono continúa con las mismas sesiones."
    ],
    "features": [
      [
        "Las llamadas a herramientas se pliegan en una fila en vivo.",
        "Entre dos mensajes, una serie de llamadas a herramientas ocupa una sola fila: la última llamada mientras ocurre, cuántas hubo, las líneas añadidas y eliminadas y cuánto tardaron. Un fallo recibe una insignia que abre el grupo donde se produjo; haz clic en la fila para ver la lista completa."
      ],
      [
        "Terminales que se quedan.",
        "Una pestaña de terminal vive en el Gateway, no en la ventana. Cierra Desktop, reinicia o actualiza el Gateway, y la pestaña vuelve al mismo shell con su historial de desplazamiento. Los terminales de otro ordenador se conservan y se vuelven a conectar de la misma forma."
      ],
      [
        "Archivos de tus otros ordenadores.",
        "Cuando un agente trabaja en un ordenador vinculado, los archivos que menciona se abren desde ese ordenador, y sus imágenes se muestran en línea con el nombre del ordenador al lado. Desktop solo busca en los ordenadores donde trabajó la sesión, salvo que le pidas buscar más allá."
      ],
      [
        "El Gateway hace el trabajo.",
        "Sesiones, terminales y ajustes de agentes pasan por Muqun Gateway. Si este ordenador no tiene uno, Desktop te lo indica y ofrece instalarlo o iniciarlo, y sigue por sí solo en cuanto responde."
      ]
    ],
    "steps": [
      [
        "Elige el punto de partida",
        "Selecciona un ordenador, un agente instalado y la carpeta del proyecto. Usa la autenticación que ya tiene el agente."
      ],
      [
        "Dale espacio al trabajo",
        "Envía un objetivo, adjunta contexto y abre otro panel si lo necesitas. Revisa las herramientas y los cambios mientras llegan."
      ],
      [
        "Mantén el hilo",
        "Encuentra sesiones en la barra lateral o la paleta de comandos. Recupera un borrador, responde preguntas o continúa la conversación."
      ]
    ],
    "connection": "En tu ordenador. Conectado a tus otros equipos.",
    "local": [
      "Este ordenador",
      "Desktop se conecta por sí solo al Gateway de este ordenador. Los agentes, los terminales y los ajustes de agentes se ejecutan allí, así que siguen funcionando cuando cierras la ventana."
    ],
    "remote": [
      "Tus otros ordenadores",
      "Empareja el Gateway de otro ordenador en Ajustes → Ordenadores para trabajar con sus sesiones, terminales y archivos. La app de tu teléfono o tableta ve las mismas sesiones."
    ],
    "ready": "Haz sitio a tu próximo proyecto.",
    "guideTitle": "Desktop, de la instalación al día a día.",
    "compatibility": "Hay paquetes para Linux x86_64, para macOS en Apple silicon y para Windows 10 1809 (Build 17763) o Windows 11 de 64 bits; los Mac con Intel aún no son compatibles. Los paquetes de Linux están pensados para Ubuntu 24.04 (glibc 2.39) o posterior y necesitan una pila de GPU compatible y un D-Bus de sesión; el contenido web integrado también necesita WebKitGTK 4.1. La app de macOS está firmada y notarizada. En Windows, Desktop se instala solo para tu usuario, sin permisos de administrador, y añade Muqun al menú Inicio y al escritorio. Las funciones remotas dependen del Gateway conectado y de las capacidades del agente.",
    "start": "Tu primera sesión.",
    "shortcuts": "Unas pocas teclas bastan.",
    "keys": [
      "Paleta de comandos",
      "Ir a una sesión",
      "Alternar barra lateral",
      "Atajos de teclado",
      "Enviar mensaje",
      "Nueva línea"
    ],
    "troubleshooting": "Cuando falta algo.",
    "fixes": [
      [
        "Un agente no está disponible",
        "Instala su CLI e inicia sesión en el ordenador donde se ejecuta el Gateway; luego revisa Ajustes → Agentes. Los ajustes de agentes pertenecen al Gateway y se aplican cuando se reinicia. Desktop no inicia sesión por ti."
      ],
      [
        "Una función remota no está disponible",
        "Comprueba el ordenador seleccionado y su conexión con el Gateway. Algunas herramientas necesitan un Gateway más reciente; Desktop te avisa cuando es así. Actualiza solo desde el canal de versiones adecuado."
      ],
      [
        "macOS pregunta por una carpeta",
        "La primera vez que un comando del terminal abre Documentos, Escritorio, Descargas o un disco externo, macOS pregunta si “Muqun Terminal” puede acceder. Responde para todos los lugares a la vez en Ajustes → Ordenadores → Acceso del terminal a tus carpetas, o más tarde en Ajustes del Sistema → Privacidad y seguridad."
      ],
      [
        "Actualizar Desktop",
        "Desktop consulta su canal de versiones y te deja elegir cuándo reiniciar. Se conservan tus ajustes, emparejamientos y conversaciones, y los terminales siguen ejecutándose en el Gateway mientras Desktop se reinicia."
      ]
    ],
    "set": {
      "heading": "Todo lo que necesitas.",
      "desktop": "La ventana para todo. Linux x86_64 y macOS en Apple silicon.",
      "gateway": "Se ejecuta en cada ordenador al que quieras acceder. Incluye su propio terminal, así que no hay nada más que instalar.",
      "app": "Las mismas sesiones en tu teléfono y tu tableta. iOS, iPadOS y Android."
    },
    "back": "Explorar Desktop"
  },
  "pt": {
    "film": ["Reproduzir o vídeo do Desktop de 38 segundos","Um tour pelo Muqun Desktop: uma sessão do Claude Code com as chamadas de ferramentas agrupadas em uma linha e depois abertas, um terminal que volta depois que o Gateway reinicia, uma imagem do notebook exibida na conversa e a primeira execução instalando o Gateway."],
    "lead": "Seus agentes.",
    "accent": "Um desktop de verdade.",
    "intro": "Uma única janela nativa para os agentes de programação de todos os seus computadores: conversas, terminais mantidos, arquivos e as decisões que precisam de você. O Desktop funciona por meio do Muqun Gateway e o instala para você na primeira inicialização.",
    "platforms": "Linux x86_64, macOS em Apple silicon e Windows x64",
    "guide": "Instalação e guia",
    "agents": "Seus agentes de sempre, com o login que as próprias CLIs deles já têm.",
    "workspace": "Um tour pela janela.",
    "thisComputer": "Este computador",
    "showcase": [
      "Uma janela para cada agente, em cada computador.",
      "O Muqun Desktop reúne em um só lugar as sessões, os terminais e os arquivos de cada computador que você vincula, no Linux e no macOS. É o centro tranquilo; quando você se afasta, o app no seu celular continua as mesmas sessões."
    ],
    "features": [
      [
        "Chamadas de ferramentas viram uma linha ao vivo.",
        "Entre duas mensagens, uma sequência de chamadas de ferramentas ocupa uma única linha: a chamada mais recente enquanto acontece, quantas foram, as linhas adicionadas e removidas e quanto tempo levou. Uma falha ganha um selo que abre o grupo onde ela ocorreu; clique na linha para ver a lista completa."
      ],
      [
        "Terminais que permanecem.",
        "Uma aba de terminal vive no Gateway, não na janela. Feche o Desktop, reinicie ou atualize o Gateway, e a aba volta ao mesmo shell com seu histórico de rolagem. Terminais em outro computador são mantidos e reconectados da mesma forma."
      ],
      [
        "Arquivos dos seus outros computadores.",
        "Quando um agente trabalha em um computador vinculado, os arquivos que ele cita abrem a partir desse computador, e as imagens aparecem no próprio fluxo com o nome do computador ao lado. O Desktop procura apenas nos computadores em que a sessão trabalhou, a menos que você peça para procurar além."
      ],
      [
        "O Gateway faz o trabalho.",
        "Sessões, terminais e configurações de agentes passam pelo Muqun Gateway. Se este computador não tiver um, o Desktop avisa e oferece instalá-lo ou iniciá-lo, e depois segue sozinho assim que ele responder."
      ]
    ],
    "steps": [
      [
        "Escolha o ponto de partida",
        "Selecione um computador, um agente instalado e a pasta do projeto. Use a autenticação existente do agente."
      ],
      [
        "Dê espaço ao trabalho",
        "Envie um objetivo, anexe contexto e abra outro painel quando precisar. Acompanhe as ferramentas e as alterações."
      ],
      [
        "Mantenha o fio da conversa",
        "Encontre sessões na barra lateral ou na paleta de comandos. Volte ao rascunho, responda uma pergunta ou continue a conversa."
      ]
    ],
    "connection": "Em casa no seu computador. Conectado aos demais.",
    "local": [
      "Este computador",
      "O Desktop se conecta sozinho ao Gateway deste computador. Agentes, terminais e configurações de agentes rodam ali, então continuam funcionando quando você fecha a janela."
    ],
    "remote": [
      "Seus outros computadores",
      "Pareie o Gateway de outro computador em Configurações → Computadores para trabalhar com as sessões, os terminais e os arquivos dele. O app no seu celular ou tablet vê as mesmas sessões."
    ],
    "ready": "Abra espaço para seu próximo projeto.",
    "guideTitle": "Desktop, da configuração ao dia a dia.",
    "compatibility": "Há pacotes para Linux x86_64, para macOS em Apple silicon e para Windows 10 1809 (Build 17763) ou Windows 11 de 64 bits; Macs com Intel ainda não são compatíveis. Os pacotes Linux são destinados ao Ubuntu 24.04 (glibc 2.39) ou mais recente e precisam de uma pilha de GPU compatível e de um D-Bus de sessão; o conteúdo web incorporado também precisa do WebKitGTK 4.1. O app para macOS é assinado e notarizado. No Windows, o Desktop é instalado apenas para o seu usuário, sem direitos de administrador, e adiciona o Muqun ao menu Iniciar e à área de trabalho. Os recursos remotos dependem do Gateway conectado e das capacidades do agente.",
    "start": "Sua primeira sessão.",
    "shortcuts": "Poucas teclas, muitos caminhos.",
    "keys": [
      "Paleta de comandos",
      "Ir para uma sessão",
      "Alternar barra lateral",
      "Atalhos de teclado",
      "Enviar mensagem",
      "Nova linha"
    ],
    "troubleshooting": "Quando algo está faltando.",
    "fixes": [
      [
        "Um agente não está disponível",
        "Instale a CLI dele e faça login no computador que executa o Gateway; depois, confira Configurações → Agentes. As configurações de agentes pertencem ao Gateway e entram em vigor depois que ele reinicia. O Desktop não faz login por você."
      ],
      [
        "Um recurso remoto não está disponível",
        "Verifique o computador selecionado e a conexão com o Gateway dele. Algumas ferramentas exigem um Gateway mais novo; o Desktop avisa quando for o caso. Atualize apenas pelo canal de lançamento adequado."
      ],
      [
        "O macOS pergunta sobre uma pasta",
        "Na primeira vez que um comando do terminal abre Documentos, Mesa, Downloads ou um disco externo, o macOS pergunta se “Muqun Terminal” pode acessá-lo. Responda por todos os locais de uma vez em Configurações → Computadores → Acesso do terminal às suas pastas, ou depois em Ajustes do Sistema → Privacidade e Segurança."
      ],
      [
        "Atualizar o Desktop",
        "O Desktop verifica seu canal de lançamento e deixa você escolher quando reiniciar. Suas configurações, pareamentos e conversas são mantidos, e os terminais continuam rodando no Gateway enquanto o Desktop reinicia."
      ]
    ],
    "set": {
      "heading": "Tudo de que você precisa.",
      "desktop": "A janela para tudo isso. Linux x86_64 e macOS em Apple silicon.",
      "gateway": "Roda em cada computador que você quer acessar. Traz o próprio terminal, então não há mais nada para instalar.",
      "app": "As mesmas sessões no celular e no tablet. iOS, iPadOS e Android."
    },
    "back": "Explorar Desktop"
  },
  "ru": {
    "film": ["Воспроизвести 38-секундный ролик о Desktop","Обзор Muqun Desktop: сессия Claude Code, вызовы инструментов которой сворачиваются в одну строку и раскрываются, терминал, который возвращается после перезапуска Gateway, изображение с ноутбука прямо в переписке и первый запуск, устанавливающий Gateway."],
    "lead": "Ваши агенты.",
    "accent": "Полноценный десктоп.",
    "intro": "Одно нативное окно для агентов-программистов на всех ваших компьютерах: диалоги, сохраняемые терминалы, файлы и решения, которые ждут вас. Desktop работает через Muqun Gateway и сам устанавливает его при первом запуске.",
    "platforms": "Linux x86_64, macOS на Apple silicon и Windows x64",
    "guide": "Установка и руководство",
    "agents": "Ваши агенты — с тем входом, который уже есть у их собственных CLI.",
    "workspace": "Обзор окна.",
    "thisComputer": "Этот компьютер",
    "showcase": [
      "Одно окно для каждого агента на каждом компьютере.",
      "Muqun Desktop собирает в одном месте сессии, терминалы и файлы каждого подключённого компьютера — в Linux и macOS. Это спокойный центр работы; когда вы отходите, приложение на телефоне продолжает те же сессии."
    ],
    "features": [
      [
        "Вызовы инструментов сворачиваются в одну живую строку.",
        "Между двумя сообщениями серия вызовов инструментов занимает одну строку: последний вызов по мере выполнения, их количество, добавленные и удалённые строки и затраченное время. При ошибке появляется значок, который открывает группу, где она произошла; нажмите на строку, чтобы увидеть полный список."
      ],
      [
        "Терминалы, которые остаются.",
        "Вкладка терминала живёт в Gateway, а не в окне. Закройте Desktop, перезапустите или обновите Gateway — вкладка вернётся к той же оболочке вместе с историей прокрутки. Терминалы на другом компьютере сохраняются и переподключаются так же."
      ],
      [
        "Файлы с других компьютеров.",
        "Когда агент работает на подключённом компьютере, названные им файлы открываются с этого компьютера, а изображения показываются прямо в ленте с именем компьютера рядом. Desktop ищет только на тех компьютерах, где работала сессия, если вы не попросите искать дальше."
      ],
      [
        "Работу выполняет Gateway.",
        "Сессии, терминалы и настройки агентов проходят через Muqun Gateway. Если на этом компьютере его нет, Desktop сообщит об этом и предложит установить или запустить его, а затем продолжит сам, как только Gateway ответит."
      ]
    ],
    "steps": [
      [
        "Выберите начало",
        "Укажите компьютер, установленного агента и папку проекта. Используется существующая авторизация агента."
      ],
      [
        "Дайте работе место",
        "Отправьте цель, приложите контекст и при необходимости откройте вторую панель. Проверяйте инструменты и изменения по мере появления."
      ],
      [
        "Не теряйте нить",
        "Находите сессии в боковой панели или палитре команд. Возвращайтесь к черновику, отвечайте на вопросы и продолжайте диалог."
      ]
    ],
    "connection": "Дома на вашем компьютере. На связи с остальными.",
    "local": [
      "Этот компьютер",
      "Desktop сам подключается к Gateway на этом компьютере. Агенты, терминалы и настройки агентов работают там, поэтому они не останавливаются, когда вы закрываете окно."
    ],
    "remote": [
      "Другие ваши компьютеры",
      "Создайте пару с Gateway другого компьютера в разделе «Настройки → Компьютеры», чтобы работать с его сессиями, терминалами и файлами. Приложение на телефоне или планшете видит те же сессии."
    ],
    "ready": "Место для следующего проекта.",
    "guideTitle": "Desktop: от настройки до ежедневной работы.",
    "compatibility": "Пакеты доступны для Linux x86_64, для macOS на Apple silicon и для 64-разрядной Windows 10 1809 (Build 17763) или Windows 11; Mac на Intel пока не поддерживаются. Пакеты для Linux рассчитаны на Ubuntu 24.04 (glibc 2.39) или новее и требуют совместимого графического стека и сеансовой шины D-Bus; для встроенного веб-содержимого также нужен WebKitGTK 4.1. Приложение для macOS подписано и нотаризовано. В Windows Desktop устанавливается только для вашего пользователя, без прав администратора, и добавляет Muqun в меню «Пуск» и на рабочий стол. Удалённые функции зависят от подключённого Gateway и возможностей агента.",
    "start": "Ваша первая сессия.",
    "shortcuts": "Несколько полезных клавиш.",
    "keys": [
      "Палитра команд",
      "Перейти к сессии",
      "Показать боковую панель",
      "Горячие клавиши",
      "Отправить сообщение",
      "Новая строка"
    ],
    "troubleshooting": "Если чего-то не хватает.",
    "fixes": [
      [
        "Агент недоступен",
        "Установите его CLI и войдите в него на компьютере, где работает Gateway, затем проверьте «Настройки → Агенты». Настройки агентов принадлежат Gateway и вступают в силу после его перезапуска. Desktop не выполняет вход за вас."
      ],
      [
        "Удалённая функция недоступна",
        "Проверьте выбранный компьютер и его подключение к Gateway. Некоторым инструментам нужен более новый Gateway; Desktop сообщит, когда это так. Обновляйтесь только из подходящего канала выпусков."
      ],
      [
        "macOS спрашивает о папке",
        "Когда команда терминала впервые открывает «Документы», «Рабочий стол», «Загрузки» или внешний диск, macOS спрашивает, можно ли “Muqun Terminal” получить к ним доступ. Ответьте сразу для всех мест в разделе «Настройки → Компьютеры → Доступ терминала к вашим папкам» или позже в «Системные настройки → Конфиденциальность и безопасность»."
      ],
      [
        "Обновление Desktop",
        "Desktop проверяет свой канал выпусков и позволяет выбрать, когда перезапуститься. Настройки, сопряжения и диалоги сохраняются, а терминалы продолжают работать в Gateway, пока Desktop перезапускается."
      ]
    ],
    "set": {
      "heading": "Всё, что нужно.",
      "desktop": "Окно для всего. Linux x86_64 и macOS на Apple silicon.",
      "gateway": "Работает на каждом компьютере, к которому вы хотите подключаться. У него собственный терминал, так что больше ничего устанавливать не нужно.",
      "app": "Те же сессии на телефоне и планшете. iOS, iPadOS и Android."
    },
    "back": "Открыть Desktop"
  }
};
