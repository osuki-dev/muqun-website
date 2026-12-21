import type { SiteLocale } from "@/lib/locales";

interface Policy {
  intro: string;
  sections: { title: string; paragraphs: string[] }[];
}

/** Every published locale carries the same policy scope; no silent English fallback. */
export const privacyTranslations: Record<SiteLocale, Policy> = {
  en: {
    intro:
      "This policy covers the Muqun mobile app, Muqun Desktop and the website. Muqun connects to a Gateway you control. There is no Muqun account, advertising, or advertising tracking. Optional AI and voice services process data as described below.",
    sections: [
      {
        title: "Data on your device",
        paragraphs: [
          "Muqun stores Gateway names, addresses, pairing details and credentials; SSH connection details and credentials if configured; preferences and quick commands; agent and project information, session lists and task records; themes, fonts and downloaded assets. Conversation and terminal content is also held in memory while you use it. Selected files, images and recordings can create temporary local copies.",
          "Gateway and SSH credentials are encrypted in the operating system’s secure credential storage. Voice settings, including the API key, also use secure credential storage. These entries use device-only accessibility on iOS. Other preferences, records and files use ordinary app storage; their backup behavior depends on the operating system. They are not all protected or deleted in the same way as credentials.",
        ],
      },
      {
        title: "Your Gateway, agents and AI providers",
        paragraphs: [
          "Terminal and agent connections go to the Gateway you pair, without an Osuki relay. The Gateway receives the credentials, workspace and session identifiers, commands, prompts, attachments and other content needed for your actions, and returns terminal output, conversations and tool results. If you use SSH, the configured SSH host also handles that connection.",
          "An agent running on your computer may send your prompts, files, code, conversation context and tool results to its configured AI model provider or other connected services. The recipients depend on your Gateway and agent configuration; the agent software is not necessarily the final provider. Review those services’ privacy and retention terms before sharing personal or confidential information. Use HTTPS or a trusted encrypted private network such as Tailscale; HTTP alone does not encrypt traffic.",
          "Pairing sends your device name and a locally generated installation identifier to the Gateway. When Gateway transport encryption is enabled, pairing establishes device-specific keys that protect supported app-to-Gateway requests and responses; the Gateway can still read the content. Gateway owners can disable this encryption, and older pairings may lack it. It does not protect onward connections to AI or voice services. In manual address pairing, the submitted pairing code itself is not protected by that code-based encryption, so use HTTPS or a trusted encrypted connection such as SSH or Tailscale.",
          "Where supported, opening agent account details or refreshing account limits asks the Gateway for a usage snapshot from the agent account configured on your computer. The app displays reported usage, limits, reset times, plan or credit information; it does not request the provider’s login credentials for this feature. These are account-wide snapshots, which may be temporarily cached by the Gateway, rather than a complete billing record.",
        ],
      },
      {
        title: "Camera, photos and files",
        paragraphs: [
          "When you scan a pairing QR code, camera frames are processed on your device and are not saved or uploaded. You can enter a Gateway address manually instead.",
          "Taking an attachment photo or choosing photos or files is different: Muqun starts uploading the selected items to the chosen Gateway after selection, before you send the message. File contents and details such as names and types are included. Removing an attachment from the draft does not recall an upload that has already reached the Gateway. Sending the message makes the attachment available to the agent, which may pass it to its configured providers.",
          "Viewing conversation images can fetch thumbnails, previews or originals from your Gateway. Opening an image or saving it may download the original, depending on Gateway support; selected upload images may also be resized before upload. Displayed or decrypted images can be kept in memory, image caches or temporary local files, so transport encryption does not mean there is no local image copy. Saving to Photos, Files or a sharing destination creates a separate copy outside the app’s cache, which you must manage there.",
        ],
      },
      {
        title: "Optional voice transcription",
        paragraphs: [
          "Audio is sent only when you configure a transcription service in Settings and actively use voice input with microphone permission. The built-in presets point to OpenAI; you can choose a compatible custom service. In file mode, a temporary recording is sent directly to that service when you finish recording. In realtime mode, audio is streamed directly to the service while recording. The request also includes the configured model, language and API key where applicable. This connection does not pass through your Gateway or an Osuki relay.",
          "The returned transcript goes into your draft for editing before you send it. Audio has already been shared with the transcription service at that point. Cancelling stops further recording and requests but cannot recall audio already transmitted. Muqun attempts to delete the temporary recording when the session finishes or is cancelled; interrupted cleanup can leave a local copy. You can stop using voice input, remove its configuration in Settings, or revoke microphone permission in system settings. Provider retention and deletion follow the service’s terms.",
        ],
      },
      {
        title: "App Lock",
        paragraphs: [
          "With App Lock enabled, your operating system performs biometric or passcode authentication. Muqun receives the result, not your biometric data or passcode.",
        ],
      },
      {
        title: "Optional notifications",
        paragraphs: [
          "When notifications are enabled, Muqun registers an Expo push token and sends it, your device name, platform and language to your Gateway. Delivery uses Expo and Apple or Google push services, which process the token, notification content and delivery metadata. Content depends on notifications generated by the Gateway and may include workspace or task information. Turning notifications off attempts to unregister the token from the Gateway and disables the app’s push registration; an unreachable Gateway may retain its record. You can also disable notifications in system settings.",
        ],
      },
      {
        title: "Updates, themes and website requests",
        paragraphs: [
          "App builds with online updates enabled contact updates.muqun.dev to check for and download updates and release notes. Requests include technical information such as platform, update channel, build compatibility and release identifiers; release-note requests include your selected language. The compatibility identifier describes the app build, not a biometric fingerprint. Cloudflare hosts this infrastructure and the website and can process IP addresses and request metadata needed to serve them.",
          "Browsing or importing online themes and other remote assets contacts muqun.dev, GitHub or the source you choose. Those hosts receive the requested address and ordinary connection metadata. Downloaded themes and assets are stored locally. The website stores your appearance preference in your browser’s local storage; you can clear it with browser site data. These service requests are separate from your terminal and agent connections.",
        ],
      },
      {
        title: "Muqun Desktop",
        paragraphs: [
          "Muqun Desktop works through the Gateway on your computer and the Gateways of computers you pair with it. It connects to them directly, over your own network or a private network such as Tailscale, without an Osuki relay. Pairing sends the device name “Muqun Desktop” and a request identifier generated on your computer; the Gateway returns an access token and, with transport encryption, a device key. Desktop keeps these in a file in its data folder that only your user account can read. Sessions, prompts, attachments, terminal input and output, agent settings and tool results pass between Desktop and those Gateways in the same way as for the app, and agents may send content to their providers as described above.",
          "On your computer Desktop keeps: your preferences; the window layout, message drafts, recent models and folders, pinned sessions and the list of terminal tabs it opened (each tab’s identifier, computer, folder and title); a record of its last 200 app events (the action, its outcome, versions and timing) for Settings → Diagnostics; and a cache of the pictures and files it has shown, including ones fetched from your other computers, and of theme previews. They stay until you clear them in Settings → Storage or remove Desktop’s folders. The terminals themselves and their output are kept by the Gateway, not by Desktop.",
          "A file or picture that lives on another computer you paired is fetched from that computer’s Gateway only when a session refers to it, up to 25 MiB. Desktop asks only the computers the session worked on, unless you choose to look on the others.",
          "Desktop itself contacts muqun.dev: to check its release channel when it starts, every six hours while it runs and when you open Settings → About; to download a Desktop or Gateway update, or the Gateway on first launch, after you choose to, checking each download against its published SHA-256 checksum; and to list, preview and download themes from the theme gallery. These requests name the release channel or theme requested, and theme requests carry the Desktop version. Cloudflare serves them and processes IP addresses and request metadata. Importing a theme from a link contacts the host in that link. Installing the Bun runtime for plugins downloads it from GitHub, and installing a plugin fetches it from the source you name.",
          "Desktop has no telemetry, analytics or crash reporting and does not upload its diagnostics; Copy diagnostics only puts them on your clipboard. Notifications are shown by your system on the same computer; no push service is used.",
          "Voice input in Desktop records from your microphone only while you dictate and sends the audio directly to the transcription service you configure, with its API key. Desktop keeps that key in the system’s secret service on Linux and otherwise, including on macOS, in a file that only your user account can read.",
          "Plugins are programs you choose to install. They run with your user account’s permissions, and a plugin panel may receive your language, operating system, Desktop version, theme and the current project folder. The Browser panel loads the sites you open in it, in a private browsing session.",
          "On macOS, Desktop asks for the microphone only for voice input. The Gateway’s terminal appears as “Muqun Terminal”: macOS asks once for each place before a command can open your Documents, Desktop or Downloads folder or an external disk, and you can answer in Desktop’s Settings → Computers or later in System Settings → Privacy & Security.",
        ],
      },
      {
        title: "Retention, deletion and your choices",
        paragraphs: [
          "Remove saved Gateways and SSH hosts in the app and clear voice configuration to remove their saved connection records. Settings → Storage can clear supported image caches and temporary copies; it does not erase all app data, agent records, credentials or installed themes. Themes can be managed in the theme library. Local preferences and records remain until changed or removed through the relevant feature or app-data controls. Do not rely on uninstalling alone to remove iOS secure credential entries.",
          "Removing a local record, clearing a cache or uninstalling Muqun does not delete data from your Gateway, agent, AI provider, transcription service or notification provider. Supported session deletion requests are sent to the Gateway; this is not a guarantee that providers or backups are erased. Manage remote files, histories and device access with the Gateway operator and request provider deletion under their policies. Revoke Gateway access tokens or third-party API keys at their source to invalidate them. Muqun does not set or guarantee those services’ retention periods.",
        ],
      },
      {
        title: "Support, changes and contact",
        paragraphs: [
          "If you contact Osuki for support, we use the information you provide to respond. Avoid sending access tokens, private code or unredacted logs. We may revise this policy when features or services change; the revision date appears above. For privacy questions, contact us at:",
        ],
      },
    ],
  },
  "zh-CN": {
    intro:
      "本政策适用于牧群移动应用、牧群 Desktop 和网站。牧群连接由你管理的 Gateway，不设牧群账号，没有广告或广告追踪。可选 AI 和语音服务会按下文所述处理数据。",
    sections: [
      {
        title: "设备上的数据",
        paragraphs: [
          "牧群保存 Gateway 名称、地址、配对信息和凭据；已配置的 SSH 连接信息与凭据；偏好设置和快捷命令；代理、项目、会话列表和任务记录；主题、字体及下载的资源。使用期间，对话和终端内容也会保留在内存中。选取文件、图片和录音可能产生本地临时副本。",
          "Gateway 和 SSH 凭据经过加密，保存在操作系统的安全凭据存储中。语音配置（包括 API 密钥）也使用安全凭据存储。这些条目在 iOS 上采用仅限本机的访问级别。其他偏好、记录和文件使用普通应用存储，备份行为取决于操作系统；它们的保护和删除方式并不都与凭据相同。",
        ],
      },
      {
        title: "你的 Gateway、代理和 AI 服务商",
        paragraphs: [
          "终端和代理连接直接到达你配对的 Gateway，不经过 Osuki 中继。Gateway 接收完成操作所需的凭据、工作区及会话标识、命令、提示词、附件和其他内容，并返回终端输出、对话和工具结果。使用 SSH 时，已配置的 SSH 主机也会处理连接。",
          "电脑上运行的代理可能把提示词、文件、代码、对话上下文及工具结果发送给其配置的 AI 模型服务商或其他已连接服务。接收方取决于 Gateway 和代理配置，代理软件本身不一定是最终服务商。分享个人或机密信息前，请查看相关服务的隐私和保留条款。请使用 HTTPS 或 Tailscale 等可信的加密私有网络；HTTP 本身不加密流量。",
          "配对会将设备名称和本机生成的安装标识发送至 Gateway。启用 Gateway 传输加密时，配对建立设备专属密钥，保护受支持的应用与 Gateway 请求和响应；Gateway 仍可读取内容。管理者可以关闭此加密，旧配对也可能未启用。它不保护后续的 AI 或语音服务连接。手动地址配对时，提交的配对码本身不受基于该码的加密保护，因此请使用 HTTPS 或 SSH、Tailscale 等可信加密连接。",
          "在支持的情况下，打开代理账户详情或刷新账户额度，会请求 Gateway 查询电脑上已配置代理账户的用量快照。应用显示服务报告的用量、额度、重置时间、套餐或积分信息；此功能不要求你在应用中提供服务商登录凭据。这些信息是账户范围的快照，Gateway 可能临时缓存，并非完整账单记录。",
        ],
      },
      {
        title: "相机、照片和文件",
        paragraphs: [
          "扫描配对二维码时，相机画面在设备上处理，不会保存或上传。你也可以手动输入 Gateway 地址。",
          "拍摄附件照片或选取照片、文件的处理方式不同：选取后，牧群即开始向所选 Gateway 上传，无需等到发送消息。上传包含文件内容及名称、类型等信息。从草稿移除附件不会撤回已到达 Gateway 的上传。发送消息后，代理可以使用附件，并可能转交其配置的服务商。",
          "查看对话图片时，可能从 Gateway 获取缩略图、预览或原图。打开图片或保存时可能按 Gateway 支持情况下载原图；选取上传的图片也可能先调整尺寸。显示或解密的图片可保存在内存、图片缓存或本地临时文件中，因此传输加密不代表本机没有图片副本。保存至照片、文件或分享目标会产生应用缓存之外的独立副本，需要在对应位置管理。",
        ],
      },
      {
        title: "可选语音转写",
        paragraphs: [
          "只有你在设置中配置转写服务，并主动使用已获麦克风权限的语音输入时，才会发送音频。内置预设指向 OpenAI，你也可以选择兼容的自定义服务。文件模式在结束录音后，把临时录音直接发送到该服务；实时模式在录音期间直接传输音频。请求还会按配置携带模型、语言和 API 密钥。此连接不经过 Gateway 或 Osuki 中继。",
          "返回的文字放入草稿供你编辑，然后由你发送；此时音频已经分享给转写服务。取消会停止后续录音和请求，但不能撤回已传输的音频。会话完成或取消时，牧群会尝试删除临时录音；清理中断可能留下本地副本。你可以停止使用语音、在设置中清除语音配置，或在系统设置中撤销麦克风权限。服务商的数据保留和删除遵循其条款。",
        ],
      },
      {
        title: "应用锁",
        paragraphs: [
          "开启应用锁后，由操作系统进行生物识别或密码验证。牧群仅获得验证结果，不会获得生物识别数据或密码。",
        ],
      },
      {
        title: "可选通知",
        paragraphs: [
          "开启通知后，牧群注册 Expo 推送令牌，并将令牌、设备名称、平台和语言发送到 Gateway。通知由 Expo 及 Apple 或 Google 推送服务投递，它们会处理令牌、通知内容和投递元数据。内容取决于 Gateway 生成的通知，可能包含工作区或任务信息。关闭通知会尝试向 Gateway 注销令牌，并取消应用的推送注册；无法连接的 Gateway 可能仍保留记录。你也可以在系统设置中关闭通知。",
        ],
      },
      {
        title: "更新、主题和网站请求",
        paragraphs: [
          "启用在线更新的应用版本会连接 updates.muqun.dev 检查和下载更新及版本说明。请求包含平台、更新频道、构建兼容性和版本标识等技术信息；版本说明请求还包含所选语言。兼容性标识描述应用构建，并非生物识别指纹。Cloudflare 托管此基础设施和网站，可处理提供服务所需的 IP 地址和请求元数据。",
          "浏览或导入在线主题及其他远程资源时，会连接 muqun.dev、GitHub 或你选择的来源。这些站点会收到请求地址和常规连接元数据。下载的主题和资源保存在本地。网站将外观偏好保存在浏览器本地存储中，可通过清除网站数据删除。这些服务请求与终端和代理连接相互独立。",
        ],
      },
      {
        title: "牧群 Desktop",
        paragraphs: [
          "牧群 Desktop 通过你电脑上的 Gateway 以及与它配对的电脑上的 Gateway 工作。它经由你自己的网络或 Tailscale 等私有网络直接连接这些 Gateway，不经过 Osuki 中继。配对会发送设备名称“Muqun Desktop”和在你电脑上生成的请求标识；Gateway 返回访问令牌，启用传输加密时还会返回设备密钥。Desktop 将这些信息保存在其数据文件夹中的一个文件里，只有你的用户账户可以读取。会话、提示词、附件、终端输入与输出、代理设置和工具结果在 Desktop 与这些 Gateway 之间传递的方式与应用相同，代理也可能按上文所述把内容发送给其服务商。",
          "Desktop 在你的电脑上保存：你的偏好设置；窗口布局、消息草稿、最近使用的模型和文件夹、置顶的会话，以及它打开过的终端标签页列表（每个标签页的标识、电脑、文件夹和标题）；供设置 → 诊断使用的最近 200 条应用事件记录（操作、结果、版本和时间信息）；以及它显示过的图片和文件（包括从你其他电脑获取的）和主题预览的缓存。这些数据会一直保留，直到你在设置 → 存储中清除，或删除 Desktop 的文件夹。终端本身及其输出由 Gateway 保存，而非 Desktop。",
          "位于你已配对的另一台电脑上的文件或图片，仅在会话引用它时才从该电脑的 Gateway 获取，上限为 25 MiB。Desktop 只询问该会话工作过的电脑，除非你选择在其他电脑上查找。",
          "Desktop 本身会连接 muqun.dev：在启动时、运行期间每六小时以及你打开设置 → 关于时，检查其发布通道；在你选择后，下载 Desktop 或 Gateway 更新，或在首次启动时下载 Gateway，并用公布的 SHA-256 校验和核对每个下载；以及从主题图库列出、预览和下载主题。这些请求会注明所请求的发布通道或主题，主题请求还会携带 Desktop 版本。Cloudflare 提供这些请求的服务，并处理 IP 地址和请求元数据。通过链接导入主题会连接该链接中的主机。为插件安装 Bun 运行时会从 GitHub 下载它，安装插件会从你指定的来源获取它。",
          "Desktop 没有遥测、分析或崩溃报告，也不会上传其诊断信息；“复制诊断信息”只会把它们放到你的剪贴板。通知由同一台电脑上的系统显示，不使用任何推送服务。",
          "Desktop 中的语音输入仅在你口述时通过麦克风录音，并将音频连同该服务的 API 密钥直接发送到你配置的转写服务。在 Linux 上，Desktop 将该密钥保存在系统的密钥服务中；在其他系统（包括 macOS）上，则保存在只有你的用户账户可以读取的文件中。",
          "插件是你选择安装的程序。它们以你用户账户的权限运行，插件面板可能会收到你的语言、操作系统、Desktop 版本、主题和当前项目文件夹。浏览器面板在私密浏览会话中加载你在其中打开的网站。",
          "在 macOS 上，Desktop 仅为语音输入请求使用麦克风。Gateway 的终端显示为“Muqun Terminal”：在命令能够打开你的“文稿”“桌面”或“下载”文件夹或外置磁盘之前，macOS 会对每个位置询问一次；你可以在 Desktop 的设置 → 电脑中作答，也可以之后在系统设置 → 隐私与安全性中作答。",
        ],
      },
      {
        title: "保留、删除和你的选择",
        paragraphs: [
          "在应用中移除已保存的 Gateway、SSH 主机，或清除语音配置，可删除对应的已存连接记录。设置 → 存储可清理支持的图片缓存和临时副本，但不会清除全部应用数据、代理记录、凭据或已安装主题。主题可在主题库中管理。本地偏好和记录会保留至通过相应功能或应用数据管理方式修改或删除。不要仅依赖卸载来删除 iOS 安全凭据条目。",
          "删除本地记录、清理缓存或卸载牧群，不会删除 Gateway、代理、AI 服务商、转写服务或通知服务商的数据。支持的会话删除请求会发送到 Gateway，但不保证服务商或备份中的数据也被清除。请通过 Gateway 管理者管理远程文件、历史和设备权限，并按服务商政策请求删除数据。令牌或 API 密钥应在签发方撤销，才能失效。牧群不设定或保证这些服务的数据保留期限。",
        ],
      },
      {
        title: "支持、政策变更和联系",
        paragraphs: [
          "你联系 Osuki 寻求支持时，我们使用你提供的信息来回复。请勿发送访问令牌、私有代码或未经脱敏的日志。功能或服务变化时，我们可能修订本政策，修订日期见上方。如有隐私问题，请联系：",
        ],
      },
    ],
  },
  "zh-TW": {
    intro:
      "本政策適用於牧群行動應用程式、牧群 Desktop 及網站。牧群連接由你管理的 Gateway，不設牧群帳號，沒有廣告或廣告追蹤。選用 AI 與語音服務會依下文所述處理資料。",
    sections: [
      {
        title: "裝置上的資料",
        paragraphs: [
          "牧群儲存 Gateway 名稱、位址、配對資訊與憑證；已設定的 SSH 連線資訊與憑證；偏好設定與快速指令；代理程式、專案、工作階段清單與任務紀錄；主題、字型及下載資源。使用期間，對話與終端機內容也會保留在記憶體中。選取檔案、圖片及錄音可能產生本機暫存副本。",
          "Gateway 與 SSH 憑證經加密，儲存於作業系統的安全憑證儲存空間。語音設定（包括 API 金鑰）也使用安全憑證儲存。這些項目在 iOS 上採用僅限本機的存取層級。其他偏好、紀錄及檔案使用一般應用程式儲存，備份行為取決於作業系統；保護與刪除方式並不全都與憑證相同。",
        ],
      },
      {
        title: "你的 Gateway、代理程式及 AI 服務商",
        paragraphs: [
          "終端機與代理程式連線直接到達你配對的 Gateway，不經 Osuki 中繼。Gateway 接收操作所需的憑證、工作區與工作階段識別碼、指令、提示詞、附件及其他內容，並回傳終端機輸出、對話與工具結果。使用 SSH 時，已設定的 SSH 主機也會處理連線。",
          "電腦上的代理程式可能將提示詞、檔案、程式碼、對話脈絡及工具結果傳送給所設定的 AI 模型服務商或其他已連接服務。接收方取決於 Gateway 與代理程式設定；代理軟體本身不一定是最終服務商。分享個人或機密資訊前，請查看相關服務的隱私與保留條款。請使用 HTTPS 或 Tailscale 等可信任的加密私有網路；HTTP 本身不加密流量。",
          "配對會將裝置名稱及本機產生的安裝識別碼傳送至 Gateway。啟用 Gateway 傳輸加密時，配對建立裝置專屬金鑰，保護支援的應用程式與 Gateway 請求及回應；Gateway 仍可讀取內容。管理者可關閉此加密，舊配對也可能未啟用。它不保護後續的 AI 或語音服務連線。手動位址配對時，提交的配對碼本身不受以該碼為基礎的加密保護，因此請使用 HTTPS 或 SSH、Tailscale 等可信任的加密連線。",
          "在支援的情況下，開啟代理程式帳戶詳情或重新整理額度，會要求 Gateway 查詢電腦上已設定代理帳戶的用量快照。應用程式顯示回報的用量、額度、重設時間、方案或點數資訊；此功能不要求你在應用程式中提供服務商登入憑證。這些資訊是帳戶範圍的快照，Gateway 可能暫時快取，並非完整帳單紀錄。",
        ],
      },
      {
        title: "相機、照片及檔案",
        paragraphs: [
          "掃描配對 QR 碼時，相機影像在裝置上處理，不會儲存或上傳。你也可以手動輸入 Gateway 位址。",
          "拍攝附件照片或選取照片、檔案的處理方式不同：選取後，牧群即開始上傳至所選 Gateway，不必等到傳送訊息。上傳包括檔案內容及名稱、類型等資訊。從草稿移除附件不會撤回已到達 Gateway 的上傳。傳送訊息後，代理程式可使用附件，也可能轉交所設定的服務商。",
          "檢視對話圖片時，可能從 Gateway 取得縮圖、預覽或原圖。開啟圖片或儲存時，可能依 Gateway 支援情況下載原圖；選取上傳的圖片也可能先調整尺寸。顯示或解密的圖片可保存在記憶體、圖片快取或本機暫存檔中，因此傳輸加密不代表本機沒有圖片副本。儲存至照片、檔案或分享目標會產生應用程式快取以外的獨立副本，須在對應位置管理。",
        ],
      },
      {
        title: "選用語音轉寫",
        paragraphs: [
          "只有你在設定中配置轉寫服務，並主動使用已獲麥克風權限的語音輸入時，才會傳送音訊。內建預設指向 OpenAI，你也可以選擇相容的自訂服務。檔案模式在結束錄音後，將暫存錄音直接傳送至該服務；即時模式則在錄音期間直接串流音訊。請求也會依設定攜帶模型、語言及 API 金鑰。此連線不經 Gateway 或 Osuki 中繼。",
          "回傳文字會放入草稿，供你編輯後自行傳送；此時音訊已分享給轉寫服務。取消會停止後續錄音與請求，但無法撤回已傳輸的音訊。工作階段完成或取消時，牧群會嘗試刪除暫存錄音；清理中斷可能留下本機副本。你可以停止使用語音、在設定中清除語音配置，或在系統設定中撤銷麥克風權限。服務商的資料保留與刪除依其條款辦理。",
        ],
      },
      {
        title: "應用程式鎖定",
        paragraphs: [
          "啟用應用程式鎖定後，由作業系統執行生物辨識或密碼驗證。牧群僅取得驗證結果，不會取得生物辨識資料或密碼。",
        ],
      },
      {
        title: "選用通知",
        paragraphs: [
          "啟用通知後，牧群註冊 Expo 推播權杖，並將權杖、裝置名稱、平台及語言傳送至 Gateway。通知由 Expo 及 Apple 或 Google 推播服務投遞，它們會處理權杖、通知內容及投遞中繼資料。內容取決於 Gateway 產生的通知，可能包含工作區或任務資訊。關閉通知會嘗試向 Gateway 取消權杖註冊，並取消應用程式的推播註冊；無法連線的 Gateway 可能仍保留紀錄。你也可以在系統設定中關閉通知。",
        ],
      },
      {
        title: "更新、主題及網站請求",
        paragraphs: [
          "啟用線上更新的應用程式版本會連接 updates.muqun.dev 檢查及下載更新與版本說明。請求包含平台、更新頻道、組建相容性及版本識別碼等技術資訊；版本說明請求也包含所選語言。相容性識別碼描述應用程式組建，並非生物辨識指紋。Cloudflare 託管此基礎設施及網站，可處理提供服務所需的 IP 位址及請求中繼資料。",
          "瀏覽或匯入線上主題及其他遠端資源時，會連接 muqun.dev、GitHub 或你選擇的來源。這些網站會收到請求位址及一般連線中繼資料。下載的主題及資源儲存在本機。網站將外觀偏好儲存在瀏覽器本機儲存空間，可透過清除網站資料刪除。這些服務請求與終端機及代理程式連線相互獨立。",
        ],
      },
      {
        title: "牧群 Desktop",
        paragraphs: [
          "牧群 Desktop 透過你電腦上的 Gateway，以及與其配對之電腦上的 Gateway 運作。它經由你自己的網路或 Tailscale 等私有網路直接連線至這些 Gateway，不經 Osuki 中繼。配對會傳送裝置名稱“Muqun Desktop”及在你電腦上產生的請求識別碼；Gateway 回傳存取權杖，啟用傳輸加密時另回傳裝置金鑰。Desktop 將這些資料保存在其資料檔案夾中的一個檔案，只有你的使用者帳戶可讀取。工作階段、提示詞、附件、終端機輸入與輸出、代理程式設定及工具結果在 Desktop 與這些 Gateway 之間傳遞的方式與應用程式相同，代理程式也可能依上文所述將內容傳送給其服務商。",
          "Desktop 在你的電腦上保存：你的偏好設定；視窗版面配置、訊息草稿、最近使用的模型與檔案夾、置頂的工作階段，以及它開啟過的終端機分頁清單（每個分頁的識別碼、電腦、檔案夾與標題）；供設定 → 診斷使用的最近 200 筆應用程式事件紀錄（操作、結果、版本及時間資訊）；以及它顯示過的圖片與檔案（包括從你其他電腦取得者）和主題預覽的快取。這些資料會保留至你在設定 → 儲存空間中清除，或移除 Desktop 的檔案夾為止。終端機本身及其輸出由 Gateway 保存，而非 Desktop。",
          "位於你已配對之另一台電腦上的檔案或圖片，僅在工作階段引用時才從該電腦的 Gateway 取得，上限為 25 MiB。Desktop 只詢問該工作階段曾運作的電腦，除非你選擇在其他電腦上尋找。",
          "Desktop 本身會連接 muqun.dev：在啟動時、執行期間每六小時，以及你開啟設定 → 關於時，檢查其釋出通道；在你選擇後，下載 Desktop 或 Gateway 更新，或在首次啟動時下載 Gateway，並以公布的 SHA-256 總和檢查碼核對每個下載；以及從主題圖庫列出、預覽及下載主題。這些請求會指明所請求的釋出通道或主題，主題請求另攜帶 Desktop 版本。Cloudflare 提供這些請求的服務，並處理 IP 位址及請求中繼資料。透過連結匯入主題會連接該連結中的主機。為外掛安裝 Bun 執行環境會從 GitHub 下載，安裝外掛則會從你指定的來源取得。",
          "Desktop 沒有遙測、分析或當機回報，也不會上傳其診斷資訊；「複製診斷資訊」只會將它們放到你的剪貼簿。通知由同一台電腦上的系統顯示，不使用推播服務。",
          "Desktop 中的語音輸入只在你口述時透過麥克風錄音，並將音訊連同該服務的 API 金鑰直接傳送至你設定的轉寫服務。在 Linux 上，Desktop 將該金鑰保存在系統的密鑰服務中；在其他系統（包括 macOS）上，則保存在只有你的使用者帳戶可讀取的檔案中。",
          "外掛是你選擇安裝的程式。它們以你使用者帳戶的權限執行，外掛面板可能收到你的語言、作業系統、Desktop 版本、主題及目前的專案檔案夾。瀏覽器面板會在私密瀏覽工作階段中載入你在其中開啟的網站。",
          "在 macOS 上，Desktop 僅為語音輸入要求使用麥克風。Gateway 的終端機顯示為“Muqun Terminal”：在指令能開啟你的「文件」、「桌面」或「下載項目」檔案夾或外接磁碟之前，macOS 會針對每個位置詢問一次；你可以在 Desktop 的設定 → 電腦中回應，也可以之後在系統設定 → 隱私權與安全性中回應。",
        ],
      },
      {
        title: "保留、刪除及你的選擇",
        paragraphs: [
          "在應用程式中移除已儲存的 Gateway、SSH 主機，或清除語音配置，可刪除對應的連線紀錄。設定 → 儲存空間可清理支援的圖片快取及暫存副本，但不會清除全部應用程式資料、代理紀錄、憑證或已安裝主題。主題可在主題庫中管理。本機偏好與紀錄會保留至透過相應功能或應用程式資料管理方式修改或刪除。請勿僅依賴解除安裝來刪除 iOS 安全憑證項目。",
          "刪除本機紀錄、清理快取或解除安裝牧群，不會刪除 Gateway、代理程式、AI 服務商、轉寫服務或通知服務商的資料。支援的工作階段刪除請求會傳送至 Gateway，但不保證服務商或備份中的資料也被清除。請透過 Gateway 管理者管理遠端檔案、歷史與裝置權限，並依服務商政策請求刪除資料。權杖或 API 金鑰應向簽發方撤銷，才能失效。牧群不設定或保證這些服務的資料保留期限。",
        ],
      },
      {
        title: "支援、政策變更及聯絡",
        paragraphs: [
          "你聯絡 Osuki 尋求支援時，我們使用你提供的資訊來回覆。請勿傳送存取權杖、私有程式碼或未遮蔽敏感內容的紀錄。功能或服務變更時，我們可能修訂本政策，修訂日期見上方。如有隱私問題，請聯絡：",
        ],
      },
    ],
  },
  ja: {
    intro:
      "本ポリシーは牧群のモバイルアプリ、牧群 Desktop、ウェブサイトに適用されます。牧群は利用者が管理する Gateway に接続します。牧群アカウント、広告、広告目的の追跡はありません。任意の AI・音声サービスは、以下のとおりデータを処理します。",
    sections: [
      {
        title: "端末内のデータ",
        paragraphs: [
          "牧群は Gateway の名前、アドレス、ペアリング情報と認証情報、設定した SSH 接続情報と認証情報、設定とクイックコマンド、エージェント・プロジェクト情報、セッション一覧とタスク記録、テーマ、フォント、ダウンロードした素材を保存します。使用中は会話とターミナルの内容もメモリに保持します。選択したファイル、画像、録音には一時的なローカルコピーが作られる場合があります。",
          "Gateway と SSH の認証情報は暗号化され、OS の安全な認証情報ストレージに保存されます。API キーを含む音声設定も同じ安全なストレージを使い、iOS では端末専用のアクセス属性を設定します。他の設定、記録、ファイルは通常のアプリ領域に保存され、バックアップ動作は OS によります。すべてが認証情報と同じ方法で保護・削除されるわけではありません。",
        ],
      },
      {
        title: "Gateway、エージェント、AI 提供者",
        paragraphs: [
          "ターミナルとエージェントは、Osuki の中継を経由せず、ペアリングした Gateway に接続します。Gateway は操作に必要な認証情報、ワークスペース・セッション識別子、コマンド、プロンプト、添付ファイルなどを受信し、出力、会話、ツールの結果を返します。SSH を使う場合は、設定した SSH ホストも接続を処理します。",
          "コンピューター上のエージェントは、プロンプト、ファイル、コード、会話の文脈、ツールの結果を、設定された AI モデル提供者や接続先サービスに送信する場合があります。送信先は Gateway とエージェントの設定によって決まり、エージェントソフトウェア自体が最終提供者とは限りません。個人情報や機密情報を共有する前に各サービスのプライバシー・保持条件を確認してください。HTTPS または Tailscale など信頼できる暗号化ネットワークを使ってください。HTTP 単体では通信を暗号化しません。",
          "ペアリングでは端末名と端末内で生成したインストール識別子を Gateway に送信します。Gateway の通信暗号化が有効な場合、端末ごとの鍵で対応するアプリ・Gateway 間の要求と応答を保護しますが、Gateway は内容を読めます。管理者は暗号化を無効にでき、古いペアリングでは未対応の場合もあります。AI・音声サービスへの以後の接続は保護しません。アドレス手入力のペアリングでは、送信するコード自体はそのコードに基づく暗号化では保護されないため、HTTPS、SSH、Tailscale など信頼できる暗号化接続を使ってください。",
          "対応する環境では、エージェントのアカウント詳細を開くか制限情報を更新すると、Gateway に対してコンピューターで設定済みのアカウントの使用状況を要求します。アプリには使用量、上限、リセット時刻、プラン、クレジットなどの報告値を表示し、この機能のために提供者のログイン認証情報を求めません。これはアカウント全体のスナップショットで、Gateway が一時的にキャッシュする場合があり、完全な請求明細ではありません。",
        ],
      },
      {
        title: "カメラ、写真、ファイル",
        paragraphs: [
          "ペアリング用 QR コードのスキャン画像は端末内で処理され、保存・アップロードされません。Gateway アドレスの手入力も可能です。",
          "添付用の写真撮影や写真・ファイルの選択は異なります。選択後、メッセージを送る前に、牧群は選択した Gateway へのアップロードを開始します。ファイル内容、名前、種類などが含まれます。下書きから添付を外しても、届いたアップロードは取り消せません。メッセージ送信後、エージェントは添付を利用し、設定された提供者に渡す場合があります。",
          "会話の画像表示では Gateway からサムネイル、プレビュー、原画像を取得する場合があります。画像を開く・保存する際は Gateway の対応状況に応じて原画像をダウンロードします。アップロード用の選択画像は縮小される場合もあります。表示・復号した画像はメモリ、画像キャッシュ、一時ファイルに残る場合があるため、通信暗号化は端末内コピーがないことを意味しません。写真、ファイル、共有先への保存はアプリのキャッシュ外に別のコピーを作るため、その場所で管理してください。",
        ],
      },
      {
        title: "任意の音声文字起こし",
        paragraphs: [
          "音声が送信されるのは、設定画面で文字起こしサービスを設定し、マイクを許可して音声入力を自ら利用するときだけです。標準プリセットは OpenAI を指定し、互換性のある独自サービスにも変更できます。ファイルモードでは録音終了時に一時録音を直接送信し、リアルタイムモードでは録音中に音声を直接ストリーミングします。設定に応じてモデル、言語、API キーも送信します。この接続は Gateway や Osuki の中継を経由しません。",
          "返された文字は編集用の下書きに入り、送信は利用者が行います。その時点で音声はすでにサービスに共有されています。キャンセルは以後の録音・リクエストを止めますが、送信済み音声は取り消せません。牧群は完了・キャンセル時に一時録音の削除を試みますが、処理中断でコピーが残る場合があります。音声の利用停止、設定の削除、OS 設定でのマイク許可の撤回が可能です。提供者による保持・削除は各社の条件に従います。",
        ],
      },
      {
        title: "アプリロック",
        paragraphs: [
          "アプリロックの生体認証・パスコード認証は OS が行います。牧群が受け取るのは結果のみで、生体情報やパスコードは受け取りません。",
        ],
      },
      {
        title: "任意の通知",
        paragraphs: [
          "通知を有効にすると、牧群は Expo プッシュトークンを登録し、端末名、プラットフォーム、言語とともに Gateway に送信します。配信には Expo と Apple または Google のプッシュサービスが使われ、トークン、通知内容、配信メタデータを処理します。内容は Gateway が生成し、ワークスペースやタスクの情報を含む場合があります。通知を無効にすると、Gateway からのトークン登録解除を試み、アプリのプッシュ登録を解除します。Gateway に接続できない場合は記録が残ることがあります。OS 設定でも通知を無効にできます。",
        ],
      },
      {
        title: "更新、テーマ、ウェブへの接続",
        paragraphs: [
          "オンライン更新が有効なビルドは updates.muqun.dev に接続し、更新とリリースノートを確認・ダウンロードします。リクエストにはプラットフォーム、更新チャネル、ビルド互換性・リリース識別子などが含まれ、リリースノートには選択した言語も含まれます。互換性識別子はアプリビルドを示すもので、生体指紋ではありません。Cloudflare がこの基盤とウェブサイトをホストし、配信に必要な IP アドレスとリクエストメタデータを処理する場合があります。",
          "オンラインテーマや外部素材の閲覧・読み込みでは、muqun.dev、GitHub、または選択した配信元に接続します。配信元は要求されたアドレスと通常の接続メタデータを受け取ります。素材は端末に保存されます。ウェブサイトは表示設定をブラウザのローカルストレージに保存し、サイトデータの消去で削除できます。これらの接続はターミナル・エージェント接続とは別です。",
        ],
      },
      {
        title: "牧群 Desktop",
        paragraphs: [
          "牧群 Desktop は、お使いのコンピューター上の Gateway と、ペアリングした他のコンピューターの Gateway を通じて動作します。自分のネットワークまたは Tailscale などのプライベートネットワークを介し、Osuki の中継を経由せずに直接接続します。ペアリングでは端末名 “Muqun Desktop” とコンピューター上で生成したリクエスト識別子を送信し、Gateway はアクセストークンと、通信暗号化が有効な場合は端末鍵を返します。Desktop はこれらを、データフォルダー内の、利用者のユーザーアカウントだけが読み取れるファイルに保存します。セッション、プロンプト、添付ファイル、ターミナルの入出力、エージェント設定、ツールの結果は、アプリと同じ方法で Desktop とそれらの Gateway の間でやり取りされ、エージェントは前述のとおり内容を提供者に送信する場合があります。",
          "Desktop はコンピューター上に次のものを保存します。設定、ウィンドウのレイアウト、メッセージの下書き、最近使ったモデルとフォルダー、ピン留めしたセッション、Desktop が開いたターミナルタブの一覧（各タブの識別子、コンピューター、フォルダー、タイトル）、「設定 → 診断」用の直近 200 件のアプリイベントの記録（操作、その結果、バージョン、タイミング）、そして表示した画像とファイル（他のコンピューターから取得したものを含む）およびテーマプレビューのキャッシュです。これらは「設定 → ストレージ」で消去するか、Desktop のフォルダーを削除するまで残ります。ターミナル自体とその出力は Desktop ではなく Gateway が保持します。",
          "ペアリングした別のコンピューター上にあるファイルや画像は、セッションがそれを参照した場合にのみ、25 MiB を上限としてそのコンピューターの Gateway から取得されます。Desktop が問い合わせるのはそのセッションが作業したコンピューターだけです。ただし、他のコンピューターも探すことを選んだ場合は除きます。",
          "Desktop 自体は muqun.dev に接続します。起動時、実行中は 6 時間ごと、および「設定 → アプリについて」を開いたときにリリースチャネルを確認するため、利用者が選択した後に Desktop または Gateway の更新を、あるいは初回起動時に Gateway をダウンロードし、各ダウンロードを公開された SHA-256 チェックサムと照合するため、そしてテーマギャラリーからテーマを一覧表示、プレビュー、ダウンロードするためです。これらのリクエストには要求したリリースチャネルまたはテーマが示され、テーマのリクエストには Desktop のバージョンが含まれます。Cloudflare がこれらを配信し、IP アドレスとリクエストメタデータを処理します。リンクからテーマを読み込むと、そのリンクのホストに接続します。プラグイン用の Bun ランタイムをインストールすると GitHub からダウンロードし、プラグインをインストールすると指定した配信元から取得します。",
          "Desktop にはテレメトリー、分析、クラッシュレポートの機能はなく、診断情報をアップロードしません。「診断情報をコピー」はクリップボードに入れるだけです。通知は同じコンピューター上でシステムが表示し、プッシュサービスは使用しません。",
          "Desktop の音声入力は、口述している間だけマイクから録音し、音声をそのサービスの API キーとともに、設定した文字起こしサービスに直接送信します。Desktop はこのキーを、Linux ではシステムのシークレットサービスに、それ以外（macOS を含む）では利用者のユーザーアカウントだけが読み取れるファイルに保存します。",
          "プラグインは利用者がインストールを選んだプログラムです。ユーザーアカウントの権限で実行され、プラグインパネルは言語、OS、Desktop のバージョン、テーマ、現在のプロジェクトフォルダーを受け取る場合があります。ブラウザーパネルは、そこで開いたサイトをプライベートブラウジングセッションで読み込みます。",
          "macOS では、Desktop がマイクを要求するのは音声入力のためだけです。Gateway のターミナルは “Muqun Terminal” として表示されます。コマンドが「書類」「デスクトップ」「ダウンロード」フォルダーや外部ディスクを開く前に、macOS は場所ごとに一度確認します。Desktop の「設定 → コンピュータ」で回答するか、後から「システム設定 → プライバシーとセキュリティ」で回答できます。",
        ],
      },
      {
        title: "保持、削除、選択肢",
        paragraphs: [
          "保存した Gateway・SSH ホストの削除や音声設定の消去により、該当する接続記録を削除できます。「設定 → ストレージ」は対象の画像キャッシュと一時コピーを消去しますが、すべてのアプリデータ、エージェント記録、認証情報、インストール済みテーマは削除しません。テーマはライブラリで管理できます。設定と記録は対応機能やアプリデータ管理で変更・削除するまで残ります。iOS の安全な認証情報の削除をアンインストールだけに頼らないでください。",
          "ローカル記録やキャッシュの削除、アンインストールでは Gateway、エージェント、AI・文字起こし・通知提供者のデータは削除されません。対応するセッション削除要求は Gateway に送信されますが、提供者やバックアップからの消去は保証しません。遠隔ファイル、履歴、端末権限は Gateway 管理者と管理し、提供者の方針に沿って削除を依頼してください。トークンや API キーは発行元で失効させてください。牧群は各サービスの保持期間を定めたり保証したりしません。",
        ],
      },
      {
        title: "サポート、改定、連絡先",
        paragraphs: [
          "Osuki にサポートを求める際の情報は回答に使用します。トークン、非公開コード、機密情報を除去していないログは送らないでください。機能やサービスの変更に伴い本ポリシーを改定する場合があります。改定日は上部に表示します。プライバシーに関するお問い合わせ：",
        ],
      },
    ],
  },
  ko: {
    intro:
      "이 정책은 목군 모바일 앱, Muqun Desktop 및 웹사이트에 적용됩니다. 목군은 사용자가 관리하는 Gateway에 연결됩니다. 목군 계정, 광고, 광고 목적 추적은 없습니다. 선택 사항인 AI 및 음성 서비스는 아래와 같이 데이터를 처리합니다.",
    sections: [
      {
        title: "기기에 저장되는 데이터",
        paragraphs: [
          "목군은 Gateway 이름, 주소, 페어링 정보와 자격 증명, 설정된 SSH 연결 정보와 자격 증명, 환경 설정과 빠른 명령, 에이전트·프로젝트 정보, 세션 목록과 작업 기록, 테마, 글꼴 및 다운로드한 리소스를 저장합니다. 사용 중 대화와 터미널 내용은 메모리에도 보관됩니다. 선택한 파일, 이미지 및 녹음의 임시 로컬 사본이 만들어질 수 있습니다.",
          "Gateway와 SSH 자격 증명은 암호화되어 운영체제의 보안 자격 증명 저장소에 저장됩니다. API 키를 포함한 음성 설정도 보안 저장소를 사용하며, iOS에서는 이 기기 전용 접근 속성을 사용합니다. 다른 설정, 기록 및 파일은 일반 앱 저장소를 사용하며 백업 동작은 운영체제에 따라 다릅니다. 모든 데이터의 보호·삭제 방식이 자격 증명과 같지는 않습니다.",
        ],
      },
      {
        title: "Gateway, 에이전트 및 AI 제공업체",
        paragraphs: [
          "터미널과 에이전트는 Osuki 중계 없이 페어링한 Gateway에 연결됩니다. Gateway는 작업에 필요한 자격 증명, 작업 공간·세션 식별자, 명령, 프롬프트, 첨부 파일 등을 받고 터미널 출력, 대화 및 도구 결과를 반환합니다. SSH를 사용하면 설정한 SSH 호스트도 연결을 처리합니다.",
          "컴퓨터의 에이전트는 프롬프트, 파일, 코드, 대화 맥락 및 도구 결과를 설정된 AI 모델 제공업체나 연결된 서비스에 보낼 수 있습니다. 수신자는 Gateway 및 에이전트 설정에 따라 달라지며, 에이전트 소프트웨어가 최종 제공업체와 같지는 않을 수 있습니다. 개인·기밀 정보를 공유하기 전에 해당 서비스의 개인정보 및 보관 조건을 확인하세요. HTTPS 또는 Tailscale 같은 신뢰할 수 있는 암호화 사설망을 사용하세요. HTTP 자체는 통신을 암호화하지 않습니다.",
          "페어링은 기기 이름과 로컬에서 생성한 설치 식별자를 Gateway에 보냅니다. Gateway 통신 암호화를 켜면 기기별 키로 지원되는 앱·Gateway 요청과 응답을 보호하지만 Gateway는 내용을 읽을 수 있습니다. 관리자가 암호화를 끌 수 있고 이전 페어링에는 없을 수 있습니다. 이후 AI·음성 서비스 연결까지 보호하지는 않습니다. 주소 직접 입력 페어링에서 제출하는 코드 자체는 그 코드 기반 암호화로 보호되지 않으므로 HTTPS 또는 SSH, Tailscale 같은 신뢰할 수 있는 암호화 연결을 사용하세요.",
          "지원되는 환경에서 에이전트 계정 세부 정보를 열거나 계정 한도를 새로 고치면 Gateway에 컴퓨터에 구성된 에이전트 계정의 사용량 조회를 요청합니다. 앱은 사용량, 한도, 초기화 시각, 요금제 또는 크레딧 보고값을 표시하며 이 기능을 위해 제공업체 로그인 자격 증명을 요구하지 않습니다. 계정 전체의 스냅샷으로 Gateway가 잠시 캐시할 수 있으며 완전한 청구 내역은 아닙니다.",
        ],
      },
      {
        title: "카메라, 사진 및 파일",
        paragraphs: [
          "페어링 QR 코드를 스캔하는 카메라 화면은 기기에서 처리되며 저장하거나 업로드하지 않습니다. Gateway 주소를 직접 입력할 수도 있습니다.",
          "첨부 사진 촬영이나 사진·파일 선택은 다릅니다. 선택 후 메시지를 보내기 전에 선택한 Gateway로 업로드가 시작됩니다. 파일 내용과 이름·유형 같은 정보가 포함됩니다. 초안에서 첨부 파일을 제거해도 Gateway에 도착한 업로드는 회수되지 않습니다. 메시지를 보내면 에이전트가 첨부 파일을 사용하며 설정된 제공업체에 전달할 수 있습니다.",
          "대화 이미지를 볼 때 Gateway에서 썸네일, 미리보기 또는 원본을 가져올 수 있습니다. 이미지를 열거나 저장하면 Gateway 지원에 따라 원본을 다운로드할 수 있으며 업로드 이미지도 크기가 조정될 수 있습니다. 표시·복호화한 이미지는 메모리, 이미지 캐시 또는 임시 파일에 저장될 수 있어 통신 암호화가 로컬 사본 부재를 의미하지 않습니다. 사진, 파일 또는 공유 대상으로 저장하면 앱 캐시 밖에 별도 사본이 생기므로 해당 위치에서 관리해야 합니다.",
        ],
      },
      {
        title: "선택 사항인 음성 변환",
        paragraphs: [
          "음성은 설정에서 변환 서비스를 구성하고 마이크 권한을 허용한 뒤 직접 음성 입력을 사용할 때만 전송됩니다. 기본 프리셋은 OpenAI를 가리키며 호환되는 사용자 지정 서비스를 선택할 수 있습니다. 파일 모드에서는 녹음이 끝나면 임시 녹음 파일을 서비스에 직접 전송합니다. 실시간 모드에서는 녹음 중 음성을 직접 스트리밍합니다. 설정에 따라 모델, 언어 및 API 키도 전송합니다. 이 연결은 Gateway나 Osuki 중계를 거치지 않습니다.",
          "반환된 텍스트는 편집할 수 있도록 초안에 들어가며 사용자가 전송합니다. 이때 음성은 이미 서비스에 공유되었습니다. 취소하면 추가 녹음과 요청은 중단되지만 전송된 음성은 회수할 수 없습니다. 목군은 완료·취소 시 임시 녹음 삭제를 시도하며, 정리 중단 시 사본이 남을 수 있습니다. 음성 사용을 중단하거나 설정을 지우거나 시스템 설정에서 마이크 권한을 철회할 수 있습니다. 제공업체의 보관·삭제에는 해당 서비스 약관이 적용됩니다.",
        ],
      },
      {
        title: "앱 잠금",
        paragraphs: [
          "앱 잠금 사용 시 운영체제가 생체 인증이나 암호 인증을 수행합니다. 목군은 인증 결과만 받으며 생체 정보나 암호는 받지 않습니다.",
        ],
      },
      {
        title: "선택 사항인 알림",
        paragraphs: [
          "알림을 켜면 Expo 푸시 토큰을 등록하고 기기 이름, 플랫폼 및 언어와 함께 Gateway에 보냅니다. Expo 및 Apple 또는 Google 푸시 서비스가 토큰, 알림 내용 및 전달 메타데이터를 처리하여 알림을 전달합니다. Gateway가 생성한 알림에는 작업 공간이나 작업 정보가 포함될 수 있습니다. 알림을 끄면 Gateway의 토큰 등록 해제를 시도하고 앱의 푸시 등록을 해제합니다. 연결할 수 없는 Gateway에는 기록이 남을 수 있습니다. 시스템 설정에서도 알림을 끌 수 있습니다.",
        ],
      },
      {
        title: "업데이트, 테마 및 웹 요청",
        paragraphs: [
          "온라인 업데이트를 지원하는 빌드는 updates.muqun.dev에서 업데이트와 릴리스 노트를 확인하고 다운로드합니다. 요청에는 플랫폼, 업데이트 채널, 빌드 호환성 및 릴리스 식별자 같은 기술 정보가 포함되며 릴리스 노트 요청에는 선택한 언어도 포함됩니다. 호환성 식별자는 앱 빌드를 설명하며 생체 지문이 아닙니다. Cloudflare가 이 인프라와 웹사이트를 호스팅하고 서비스 제공에 필요한 IP 주소 및 요청 메타데이터를 처리할 수 있습니다.",
          "온라인 테마나 원격 리소스를 탐색·가져오면 muqun.dev, GitHub 또는 선택한 출처에 연결됩니다. 해당 호스트는 요청한 주소와 일반 연결 메타데이터를 받습니다. 다운로드한 리소스는 로컬에 저장됩니다. 웹사이트는 브라우저 로컬 저장소에 화면 설정을 저장하며 사이트 데이터 삭제로 지울 수 있습니다. 이 요청은 터미널·에이전트 연결과 별개입니다.",
        ],
      },
      {
        title: "Muqun Desktop",
        paragraphs: [
          "Muqun Desktop은 사용자 컴퓨터의 Gateway와 이와 페어링한 컴퓨터들의 Gateway를 통해 작동합니다. 사용자 자신의 네트워크나 Tailscale 같은 사설망을 통해 Osuki 중계 없이 이들에 직접 연결합니다. 페어링 시 기기 이름 “Muqun Desktop”과 컴퓨터에서 생성한 요청 식별자를 보내며, Gateway는 접근 토큰과 통신 암호화 사용 시 기기 키를 반환합니다. Desktop은 이를 데이터 폴더 안에 있는, 본인 사용자 계정만 읽을 수 있는 파일에 보관합니다. 세션, 프롬프트, 첨부 파일, 터미널 입력과 출력, 에이전트 설정 및 도구 결과는 앱과 같은 방식으로 Desktop과 해당 Gateway 사이를 오가며, 에이전트는 위에서 설명한 대로 내용을 제공업체에 보낼 수 있습니다.",
          "Desktop은 컴퓨터에 다음을 보관합니다: 환경 설정; 창 배치, 메시지 초안, 최근 모델과 폴더, 고정한 세션 및 Desktop이 연 터미널 탭 목록(각 탭의 식별자, 컴퓨터, 폴더, 제목); 설정 → 진단에 쓰이는 최근 200개 앱 이벤트 기록(작업, 그 결과, 버전 및 시점); 그리고 표시한 이미지와 파일(다른 컴퓨터에서 가져온 것 포함) 및 테마 미리보기의 캐시. 이 데이터는 설정 → 저장 공간에서 지우거나 Desktop 폴더를 제거할 때까지 남습니다. 터미널 자체와 그 출력은 Desktop이 아니라 Gateway가 보관합니다.",
          "페어링한 다른 컴퓨터에 있는 파일이나 이미지는 세션이 이를 참조할 때만 해당 컴퓨터의 Gateway에서 최대 25 MiB까지 가져옵니다. Desktop은 다른 컴퓨터에서도 찾도록 선택하지 않는 한 해당 세션이 작업한 컴퓨터에만 요청합니다.",
          "Desktop 자체는 시작할 때, 실행 중 6시간마다, 설정 → 정보를 열 때 릴리스 채널을 확인하고, 사용자가 선택한 후 Desktop 또는 Gateway 업데이트를, 또는 첫 실행 시 Gateway를 다운로드하며 각 다운로드를 공개된 SHA-256 체크섬과 대조하고, 테마 갤러리에서 테마를 나열·미리 보기·다운로드하기 위해 muqun.dev에 연결합니다. 이러한 요청에는 요청한 릴리스 채널이나 테마가 명시되며, 테마 요청에는 Desktop 버전이 포함됩니다. Cloudflare가 이 요청을 제공하며 IP 주소와 요청 메타데이터를 처리합니다. 링크에서 테마를 가져오면 그 링크의 호스트에 연결됩니다. 플러그인용 Bun 런타임을 설치하면 GitHub에서 다운로드하고, 플러그인을 설치하면 사용자가 지정한 출처에서 가져옵니다.",
          "Desktop에는 원격 측정, 분석 또는 충돌 보고 기능이 없으며 진단 정보를 업로드하지 않습니다. 진단 정보 복사는 클립보드에 넣기만 합니다. 알림은 같은 컴퓨터에서 시스템이 표시하며 푸시 서비스는 사용하지 않습니다.",
          "Desktop의 음성 입력은 받아쓰는 동안에만 마이크로 녹음하며, 음성을 해당 서비스의 API 키와 함께 사용자가 구성한 변환 서비스로 직접 보냅니다. Desktop은 이 키를 Linux에서는 시스템의 비밀 서비스에, 그 밖의 환경(macOS 포함)에서는 본인 사용자 계정만 읽을 수 있는 파일에 보관합니다.",
          "플러그인은 사용자가 설치하기로 선택한 프로그램입니다. 플러그인은 사용자 계정의 권한으로 실행되며, 플러그인 패널은 언어, 운영체제, Desktop 버전, 테마 및 현재 프로젝트 폴더를 받을 수 있습니다. 브라우저 패널은 그 안에서 연 사이트를 비공개 브라우징 세션으로 불러옵니다.",
          "macOS에서 Desktop은 음성 입력을 위해서만 마이크 사용을 요청합니다. Gateway의 터미널은 “Muqun Terminal”로 표시됩니다. 명령이 문서, 데스크탑, 다운로드 폴더나 외장 디스크를 열기 전에 macOS가 위치마다 한 번씩 묻고, Desktop의 설정 → 컴퓨터에서 답하거나 나중에 시스템 설정 → 개인정보 보호 및 보안에서 답할 수 있습니다.",
        ],
      },
      {
        title: "보관, 삭제 및 선택",
        paragraphs: [
          "앱에서 저장된 Gateway와 SSH 호스트를 제거하고 음성 설정을 지우면 해당 연결 기록이 삭제됩니다. 설정 → 저장 공간에서는 지원되는 이미지 캐시와 임시 사본을 지울 수 있지만 모든 앱 데이터, 에이전트 기록, 자격 증명 또는 설치된 테마를 삭제하지는 않습니다. 테마는 테마 라이브러리에서 관리할 수 있습니다. 로컬 설정과 기록은 해당 기능이나 앱 데이터 관리로 변경·삭제할 때까지 남습니다. iOS 보안 자격 증명 삭제를 앱 제거에만 의존하지 마세요.",
          "로컬 기록이나 캐시 삭제, 앱 제거는 Gateway, 에이전트, AI·음성 변환·알림 제공업체의 데이터를 삭제하지 않습니다. 지원되는 세션 삭제 요청은 Gateway에 전달되지만 제공업체나 백업의 삭제를 보장하지 않습니다. 원격 파일, 기록 및 기기 접근 권한은 Gateway 운영자와 관리하고 제공업체 정책에 따라 삭제를 요청하세요. 토큰이나 API 키는 발급처에서 취소해야 무효화됩니다. 목군은 해당 서비스의 보관 기간을 정하거나 보장하지 않습니다.",
        ],
      },
      {
        title: "지원, 변경 및 연락처",
        paragraphs: [
          "Osuki에 지원을 요청하면 제공한 정보를 답변에 사용합니다. 접근 토큰, 비공개 코드 또는 민감 정보를 가리지 않은 로그를 보내지 마세요. 기능이나 서비스 변경에 따라 정책을 수정할 수 있으며 수정일은 위에 표시됩니다. 개인정보 관련 문의:",
        ],
      },
    ],
  },
  de: {
    intro:
      "Diese Richtlinie gilt für die mobile Muqun-App, Muqun Desktop und die Website. Muqun verbindet sich mit einem Gateway, das du verwaltest. Es gibt kein Muqun-Konto, keine Werbung und kein Werbetracking. Optionale KI- und Sprachdienste verarbeiten Daten wie unten beschrieben.",
    sections: [
      {
        title: "Daten auf deinem Gerät",
        paragraphs: [
          "Muqun speichert Gateway-Namen, Adressen, Kopplungsdaten und Zugangsdaten; eingerichtete SSH-Verbindungen samt Zugangsdaten; Einstellungen und Kurzbefehle; Agenten- und Projektinformationen, Sitzungslisten und Aufgabeneinträge; Themes, Schriften und heruntergeladene Dateien. Gesprächs- und Terminalinhalte werden während der Nutzung auch im Arbeitsspeicher gehalten. Für ausgewählte Dateien, Bilder und Aufnahmen können temporäre lokale Kopien entstehen.",
          "Gateway- und SSH-Zugangsdaten werden verschlüsselt im sicheren Anmeldedatenspeicher des Betriebssystems abgelegt. Spracheinstellungen einschließlich API-Schlüssel nutzen ebenfalls diesen Speicher. Unter iOS sind diese Einträge als gerätegebunden konfiguriert. Andere Einstellungen, Einträge und Dateien liegen im gewöhnlichen App-Speicher; ihr Sicherungsverhalten hängt vom Betriebssystem ab. Sie werden nicht alle wie Zugangsdaten geschützt oder gelöscht.",
        ],
      },
      {
        title: "Dein Gateway, Agenten und KI-Anbieter",
        paragraphs: [
          "Terminal- und Agentenverbindungen gehen ohne Osuki-Relay an dein gekoppeltes Gateway. Es erhält die für deine Aktionen nötigen Zugangsdaten, Arbeitsbereichs- und Sitzungskennungen, Befehle, Prompts, Anhänge und weitere Inhalte und liefert Terminalausgaben, Gespräche und Werkzeugergebnisse zurück. Bei SSH verarbeitet auch der eingerichtete SSH-Host die Verbindung.",
          "Ein Agent auf deinem Rechner kann Prompts, Dateien, Code, Gesprächskontext und Werkzeugergebnisse an seinen konfigurierten KI-Modellanbieter oder andere verbundene Dienste senden. Die Empfänger hängen von deiner Gateway- und Agentenkonfiguration ab; die Agentensoftware ist nicht unbedingt der endgültige Anbieter. Prüfe Datenschutz- und Aufbewahrungsbedingungen, bevor du persönliche oder vertrauliche Informationen teilst. Nutze HTTPS oder ein vertrauenswürdiges verschlüsseltes Netz wie Tailscale. HTTP allein verschlüsselt den Datenverkehr nicht.",
          "Bei der Kopplung gehen Gerätename und eine lokal erzeugte Installationskennung an das Gateway. Bei aktivierter Gateway-Transportverschlüsselung schützen gerätespezifische Schlüssel unterstützte Anfragen und Antworten zwischen App und Gateway; das Gateway kann die Inhalte weiterhin lesen. Betreiber können die Verschlüsselung abschalten, ältere Kopplungen können sie nicht besitzen. Sie schützt nicht die Weiterverbindungen zu KI- oder Sprachdiensten. Bei manueller Adresskopplung schützt die codebasierte Verschlüsselung den übermittelten Code selbst nicht. Nutze deshalb HTTPS oder eine vertrauenswürdige verschlüsselte Verbindung wie SSH oder Tailscale.",
          "Wo unterstützt, fragt das Öffnen der Agentenkontodetails oder Aktualisieren der Kontolimits beim Gateway einen Nutzungsschnappschuss des auf deinem Rechner eingerichteten Agentenkontos ab. Die App zeigt gemeldete Nutzung, Limits, Rücksetzzeiten, Tarif- oder Guthabenangaben; sie verlangt dafür keine Anmeldedaten des Anbieters. Es sind kontoweite Momentaufnahmen, die das Gateway kurz zwischenspeichern kann, keine vollständige Abrechnung.",
        ],
      },
      {
        title: "Kamera, Fotos und Dateien",
        paragraphs: [
          "Beim Scannen eines Kopplungs-QR-Codes werden Kamerabilder auf dem Gerät verarbeitet und weder gespeichert noch hochgeladen. Du kannst die Gateway-Adresse auch manuell eingeben.",
          "Das Aufnehmen eines Anhangfotos oder Auswählen von Fotos und Dateien funktioniert anders: Nach der Auswahl beginnt Muqun den Upload zum gewählten Gateway, bevor du die Nachricht sendest. Übertragen werden Dateiinhalte und Angaben wie Name und Typ. Entfernen aus dem Entwurf ruft einen bereits angekommenen Upload nicht zurück. Mit dem Senden erhält der Agent Zugriff auf den Anhang und kann ihn an seine konfigurierten Anbieter weitergeben.",
          "Beim Anzeigen von Gesprächsbildern können Vorschaubilder oder Originale vom Gateway geladen werden. Öffnen oder Speichern kann je nach Gateway-Unterstützung das Original herunterladen; ausgewählte Upload-Bilder können vorher verkleinert werden. Angezeigte oder entschlüsselte Bilder können im Arbeitsspeicher, Bildcache oder temporären Dateien liegen. Transportverschlüsselung bedeutet daher nicht, dass es keine lokale Kopie gibt. Speichern in Fotos, Dateien oder einem Freigabeziel erzeugt eine separate Kopie außerhalb des App-Caches, die du dort verwalten musst.",
        ],
      },
      {
        title: "Optionale Sprachtranskription",
        paragraphs: [
          "Audio wird nur gesendet, wenn du einen Transkriptionsdienst in den Einstellungen einrichtest und die Spracheingabe mit Mikrofonberechtigung aktiv nutzt. Die Vorgaben verweisen auf OpenAI; du kannst einen kompatiblen eigenen Dienst wählen. Im Dateimodus wird die temporäre Aufnahme nach Aufnahmeende direkt an diesen Dienst gesendet. Im Echtzeitmodus wird Audio während der Aufnahme direkt gestreamt. Modell, Sprache und API-Schlüssel werden je nach Konfiguration mitgesendet. Diese Verbindung läuft weder über dein Gateway noch über ein Osuki-Relay.",
          "Der zurückgelieferte Text wird vor dem Senden zur Bearbeitung in den Entwurf eingefügt. Das Audio wurde zu diesem Zeitpunkt bereits geteilt. Abbrechen beendet weitere Aufnahmen und Anfragen, ruft aber gesendetes Audio nicht zurück. Muqun versucht, temporäre Aufnahmen nach Abschluss oder Abbruch zu löschen; unterbrochene Bereinigung kann Kopien hinterlassen. Du kannst die Spracheingabe nicht mehr nutzen, ihre Konfiguration löschen oder die Mikrofonberechtigung im System entziehen. Aufbewahrung und Löschung beim Anbieter richten sich nach dessen Bedingungen.",
        ],
      },
      {
        title: "App-Sperre",
        paragraphs: [
          "Bei aktivierter App-Sperre übernimmt das Betriebssystem die biometrische oder Code-Authentifizierung. Muqun erhält das Ergebnis, nicht deine biometrischen Daten oder deinen Code.",
        ],
      },
      {
        title: "Optionale Mitteilungen",
        paragraphs: [
          "Bei aktivierten Mitteilungen registriert Muqun ein Expo-Push-Token und sendet es mit Gerätename, Plattform und Sprache an dein Gateway. Die Zustellung nutzt Expo und die Push-Dienste von Apple oder Google, die Token, Mitteilungsinhalte und Zustellmetadaten verarbeiten. Vom Gateway erzeugte Inhalte können Arbeitsbereichs- oder Aufgabeninformationen enthalten. Beim Ausschalten versucht Muqun, das Token beim Gateway abzumelden, und hebt die Push-Registrierung der App auf. Ein unerreichbares Gateway kann seinen Eintrag behalten. Du kannst Mitteilungen auch im System ausschalten.",
        ],
      },
      {
        title: "Updates, Themes und Website-Anfragen",
        paragraphs: [
          "App-Builds mit aktivierten Online-Updates kontaktieren updates.muqun.dev zum Prüfen und Laden von Updates und Versionshinweisen. Anfragen enthalten technische Angaben wie Plattform, Update-Kanal, Build-Kompatibilität und Release-Kennungen; für Versionshinweise auch die gewählte Sprache. Die Kompatibilitätskennung beschreibt den App-Build und ist kein biometrischer Fingerabdruck. Cloudflare hostet diese Infrastruktur und die Website und kann IP-Adressen sowie erforderliche Anfragemetadaten verarbeiten.",
          "Beim Durchsuchen oder Importieren von Online-Themes und anderen externen Dateien werden muqun.dev, GitHub oder deine gewählte Quelle kontaktiert. Diese Hosts erhalten die angefragte Adresse und übliche Verbindungsmetadaten. Downloads werden lokal gespeichert. Die Website speichert deine Darstellungseinstellung im lokalen Browserspeicher; du kannst sie mit den Website-Daten löschen. Diese Anfragen sind von Terminal- und Agentenverbindungen getrennt.",
        ],
      },
      {
        title: "Muqun Desktop",
        paragraphs: [
          "Muqun Desktop arbeitet über das Gateway auf deinem Rechner und die Gateways der Rechner, die du damit koppelst. Es verbindet sich direkt mit ihnen, über dein eigenes Netz oder ein privates Netz wie Tailscale, ohne Osuki-Relay. Bei der Kopplung gehen der Gerätename “Muqun Desktop” und eine auf deinem Rechner erzeugte Anfragekennung an das Gateway; es liefert ein Zugangstoken und bei Transportverschlüsselung einen Geräteschlüssel zurück. Desktop speichert diese in einer Datei in seinem Datenordner, die nur dein Benutzerkonto lesen kann. Sitzungen, Prompts, Anhänge, Terminalein- und -ausgaben, Agenteneinstellungen und Werkzeugergebnisse laufen zwischen Desktop und diesen Gateways auf dieselbe Weise wie bei der App, und Agenten können Inhalte wie oben beschrieben an ihre Anbieter senden.",
          "Auf deinem Rechner speichert Desktop: deine Einstellungen; das Fensterlayout, Nachrichtenentwürfe, zuletzt genutzte Modelle und Ordner, angeheftete Sitzungen und die Liste der von ihm geöffneten Terminal-Tabs (Kennung, Rechner, Ordner und Titel jedes Tabs); eine Aufzeichnung seiner letzten 200 App-Ereignisse (die Aktion, ihr Ergebnis, Versionen und Zeitangaben) für Einstellungen → Diagnose; und einen Cache der angezeigten Bilder und Dateien, auch solcher von deinen anderen Rechnern, sowie von Theme-Vorschauen. Diese Daten bleiben, bis du sie unter Einstellungen → Speicher leerst oder die Ordner von Desktop entfernst. Die Terminals selbst und ihre Ausgaben speichert das Gateway, nicht Desktop.",
          "Eine Datei oder ein Bild auf einem anderen gekoppelten Rechner wird nur dann vom Gateway dieses Rechners geladen, wenn eine Sitzung darauf verweist, und nur bis 25 MiB. Desktop fragt nur die Rechner an, auf denen die Sitzung gearbeitet hat, es sei denn, du entscheidest dich, auch auf den anderen zu suchen.",
          "Desktop selbst kontaktiert muqun.dev: um beim Start, alle sechs Stunden während der Ausführung und beim Öffnen von Einstellungen → Über seinen Release-Kanal zu prüfen; um nach deiner Entscheidung ein Desktop- oder Gateway-Update oder beim ersten Start das Gateway herunterzuladen, wobei jeder Download mit seiner veröffentlichten SHA-256-Prüfsumme abgeglichen wird; und um Themes aus der Theme-Galerie aufzulisten, in der Vorschau zu zeigen und herunterzuladen. Diese Anfragen nennen den angefragten Release-Kanal oder das Theme; Theme-Anfragen enthalten zudem die Desktop-Version. Cloudflare liefert sie aus und verarbeitet IP-Adressen und Anfragemetadaten. Das Importieren eines Themes über einen Link kontaktiert den Host dieses Links. Die Installation der Bun-Laufzeit für Plugins lädt sie von GitHub herunter, und die Installation eines Plugins lädt es aus der von dir angegebenen Quelle.",
          "Desktop hat keine Telemetrie, Analyse oder Absturzberichte und lädt seine Diagnosedaten nicht hoch; “Diagnosedaten kopieren” legt sie nur in deine Zwischenablage. Mitteilungen zeigt dein System auf demselben Rechner an; es wird kein Push-Dienst genutzt.",
          "Die Spracheingabe in Desktop nimmt über dein Mikrofon nur auf, während du diktierst, und sendet das Audio mit dem API-Schlüssel des Dienstes direkt an den von dir eingerichteten Transkriptionsdienst. Desktop speichert diesen Schlüssel unter Linux im Secret Service des Systems und sonst, auch unter macOS, in einer Datei, die nur dein Benutzerkonto lesen kann.",
          "Plugins sind Programme, für deren Installation du dich entscheidest. Sie laufen mit den Rechten deines Benutzerkontos, und ein Plugin-Panel kann deine Sprache, dein Betriebssystem, die Desktop-Version, das Theme und den aktuellen Projektordner erhalten. Das Browser-Panel lädt die Websites, die du darin öffnest, in einer privaten Browsersitzung.",
          "Unter macOS fragt Desktop nur für die Spracheingabe nach dem Mikrofon. Das Terminal des Gateways erscheint als “Muqun Terminal”: macOS fragt für jeden Ort einmal, bevor ein Befehl deinen Ordner Dokumente, Schreibtisch oder Downloads oder ein externes Laufwerk öffnen kann, und du kannst in Desktop unter Einstellungen → Computer antworten oder später unter Systemeinstellungen → Datenschutz & Sicherheit.",
        ],
      },
      {
        title: "Aufbewahrung, Löschung und deine Möglichkeiten",
        paragraphs: [
          "Entferne gespeicherte Gateways und SSH-Hosts in der App und lösche die Sprachkonfiguration, um die jeweiligen Verbindungsdatensätze zu entfernen. Einstellungen → Speicher leert unterstützte Bildcaches und temporäre Kopien, aber nicht sämtliche App-Daten, Agenteneinträge, Zugangsdaten oder installierte Themes. Themes verwaltest du in der Bibliothek. Lokale Einstellungen und Einträge bleiben bis zur Änderung oder Löschung über die jeweilige Funktion oder App-Datenverwaltung bestehen. Verlasse dich zum Löschen sicherer iOS-Zugangsdaten nicht allein auf die Deinstallation.",
          "Lokales Löschen, Cache-Leeren und Deinstallieren löschen keine Daten beim Gateway, Agenten, KI-, Transkriptions- oder Mitteilungsanbieter. Unterstützte Anfragen zum Löschen von Sitzungen gehen an das Gateway; dies garantiert keine Löschung bei Anbietern oder in Sicherungen. Verwalte entfernte Dateien, Verläufe und Gerätezugriff mit dem Gateway-Betreiber und beantrage Anbieter-Löschungen nach deren Richtlinien. Widerrufe Tokens und API-Schlüssel beim Aussteller, um sie ungültig zu machen. Muqun bestimmt oder garantiert keine Aufbewahrungsfristen dieser Dienste.",
        ],
      },
      {
        title: "Support, Änderungen und Kontakt",
        paragraphs: [
          "Wenn du Osuki um Unterstützung bittest, nutzen wir deine Angaben zur Antwort. Sende keine Zugangstokens, privaten Code oder unbereinigten Protokolle. Bei Änderungen an Funktionen oder Diensten können wir diese Richtlinie überarbeiten; das Datum steht oben. Fragen zum Datenschutz an:",
        ],
      },
    ],
  },
  fr: {
    intro:
      "Cette politique couvre l’application mobile Muqun, Muqun Desktop et le site web. Muqun se connecte à un Gateway que vous contrôlez. Il n’y a ni compte Muqun, ni publicité, ni suivi publicitaire. Les services facultatifs d’IA et de transcription traitent les données comme indiqué ci-dessous.",
    sections: [
      {
        title: "Données sur votre appareil",
        paragraphs: [
          "Muqun conserve les noms, adresses, informations de jumelage et identifiants des Gateway ; les connexions SSH configurées et leurs identifiants ; les préférences et commandes rapides ; les informations d’agents et de projets, listes de sessions et enregistrements de tâches ; les thèmes, polices et ressources téléchargées. Les conversations et contenus du terminal sont aussi gardés en mémoire pendant leur utilisation. Les fichiers, images et enregistrements peuvent produire des copies locales temporaires.",
          "Les identifiants Gateway et SSH sont chiffrés dans le stockage sécurisé du système. Les paramètres vocaux, dont la clé API, utilisent aussi ce stockage, avec un accès limité à cet appareil sous iOS. Les autres préférences, enregistrements et fichiers utilisent le stockage ordinaire de l’application ; leur sauvegarde dépend du système. Leur protection et leur suppression ne sont pas toutes identiques à celles des identifiants.",
        ],
      },
      {
        title: "Votre Gateway, vos agents et les fournisseurs d’IA",
        paragraphs: [
          "Les connexions au terminal et aux agents passent par votre Gateway jumelé, sans relais Osuki. Le Gateway reçoit les identifiants, références d’espace de travail et de session, commandes, prompts, pièces jointes et autres contenus nécessaires à vos actions, puis renvoie les sorties du terminal, conversations et résultats d’outils. Si vous utilisez SSH, l’hôte SSH configuré traite aussi la connexion.",
          "Un agent sur votre ordinateur peut envoyer les prompts, fichiers, code, contexte des conversations et résultats d’outils à son fournisseur de modèle d’IA ou à d’autres services connectés. Les destinataires dépendent de la configuration du Gateway et de l’agent ; le logiciel agent n’est pas nécessairement le fournisseur final. Consultez leurs conditions de confidentialité et de conservation avant de partager des données personnelles ou confidentielles. Utilisez HTTPS ou un réseau privé chiffré de confiance tel que Tailscale. HTTP seul ne chiffre pas le trafic.",
          "Le jumelage transmet au Gateway le nom de l’appareil et un identifiant d’installation généré localement. Si le chiffrement du transport Gateway est actif, des clés propres à l’appareil protègent les requêtes et réponses prises en charge entre l’application et le Gateway ; celui-ci peut toujours lire le contenu. L’opérateur peut désactiver ce chiffrement, absent de certains anciens jumelages. Il ne protège pas les connexions suivantes aux services d’IA ou de voix. En jumelage par adresse manuelle, le code envoyé n’est pas lui-même protégé par le chiffrement fondé sur ce code ; utilisez HTTPS ou une connexion chiffrée de confiance comme SSH ou Tailscale.",
          "Si la fonction est disponible, ouvrir les détails du compte agent ou actualiser ses limites demande au Gateway un aperçu de l’utilisation du compte configuré sur votre ordinateur. L’application affiche utilisation, limites, réinitialisations, formule ou crédits rapportés, sans demander les identifiants du fournisseur pour cette fonction. Ces aperçus concernent tout le compte et peuvent être brièvement mis en cache par le Gateway ; ce ne sont pas des relevés de facturation complets.",
        ],
      },
      {
        title: "Appareil photo, photos et fichiers",
        paragraphs: [
          "Les images du lecteur de QR de jumelage sont traitées sur l’appareil, sans être enregistrées ni envoyées. Vous pouvez saisir l’adresse du Gateway manuellement.",
          "Prendre une photo en pièce jointe ou choisir des photos ou fichiers fonctionne autrement : dès la sélection, Muqun commence leur envoi au Gateway choisi, avant l’envoi du message. Le contenu, le nom et le type du fichier sont inclus. Retirer une pièce jointe du brouillon ne rappelle pas un envoi déjà reçu. Envoyer le message rend la pièce jointe accessible à l’agent, qui peut la transmettre à ses fournisseurs configurés.",
          "Afficher des images de conversation peut charger miniatures, aperçus ou originaux depuis le Gateway. Ouvrir ou enregistrer une image peut télécharger l’original selon les capacités du Gateway ; les images choisies pour envoi peuvent être redimensionnées. Les images affichées ou déchiffrées peuvent rester en mémoire, dans les caches ou des fichiers temporaires : le chiffrement du transport n’exclut pas les copies locales. Enregistrer dans Photos, Fichiers ou une destination de partage crée une copie hors du cache de l’application, à gérer dans cette destination.",
        ],
      },
      {
        title: "Transcription vocale facultative",
        paragraphs: [
          "L’audio n’est envoyé que si vous configurez un service de transcription dans les réglages et utilisez activement la saisie vocale avec l’autorisation du microphone. Les préréglages utilisent OpenAI ; vous pouvez choisir un service personnalisé compatible. En mode fichier, l’enregistrement temporaire est envoyé directement au service à la fin de l’enregistrement. En temps réel, l’audio est diffusé directement pendant l’enregistrement. Le modèle, la langue et la clé API sont aussi transmis selon la configuration. Cette connexion ne passe ni par votre Gateway ni par un relais Osuki.",
          "La transcription est insérée dans votre brouillon pour modification avant l’envoi. L’audio a déjà été partagé à ce stade. Annuler arrête la suite de l’enregistrement et des requêtes, mais ne rappelle pas l’audio transmis. Muqun tente de supprimer le fichier temporaire à la fin ou à l’annulation ; une interruption du nettoyage peut laisser une copie locale. Vous pouvez cesser d’utiliser la voix, supprimer sa configuration ou retirer l’autorisation du microphone dans le système. La conservation et la suppression chez le fournisseur suivent ses conditions.",
        ],
      },
      {
        title: "Verrouillage de l’application",
        paragraphs: [
          "Le système effectue l’authentification biométrique ou par code lorsque le verrouillage est activé. Muqun reçoit le résultat, pas vos données biométriques ni votre code.",
        ],
      },
      {
        title: "Notifications facultatives",
        paragraphs: [
          "Si les notifications sont activées, Muqun enregistre un jeton push Expo et l’envoie au Gateway avec le nom de l’appareil, la plateforme et la langue. Expo et les services push Apple ou Google traitent le jeton, le contenu et les métadonnées de livraison. Le contenu généré par le Gateway peut inclure des informations d’espace de travail ou de tâche. La désactivation tente de désinscrire le jeton du Gateway et désinscrit l’application du push ; un Gateway inaccessible peut conserver son enregistrement. Vous pouvez aussi désactiver les notifications dans le système.",
        ],
      },
      {
        title: "Mises à jour, thèmes et requêtes web",
        paragraphs: [
          "Les versions avec mises à jour en ligne contactent updates.muqun.dev pour vérifier et télécharger les mises à jour et leurs notes. Les requêtes contiennent notamment la plateforme, le canal, la compatibilité de compilation et les identifiants de version ; les notes incluent aussi la langue choisie. L’identifiant de compatibilité décrit la compilation de l’application, pas une empreinte biométrique. Cloudflare héberge cette infrastructure et le site, et peut traiter les adresses IP et métadonnées nécessaires aux requêtes.",
          "Parcourir ou importer des thèmes et ressources en ligne contacte muqun.dev, GitHub ou la source choisie. Ces hôtes reçoivent l’adresse demandée et les métadonnées habituelles de connexion. Les ressources téléchargées sont stockées localement. Le site conserve votre préférence d’apparence dans le stockage local du navigateur ; vous pouvez l’effacer avec les données du site. Ces requêtes sont distinctes des connexions au terminal et aux agents.",
        ],
      },
      {
        title: "Muqun Desktop",
        paragraphs: [
          "Muqun Desktop fonctionne par l’intermédiaire du Gateway de votre ordinateur et des Gateway des ordinateurs que vous jumelez avec lui. Il s’y connecte directement, via votre propre réseau ou un réseau privé tel que Tailscale, sans relais Osuki. Le jumelage transmet le nom d’appareil “Muqun Desktop” et un identifiant de requête généré sur votre ordinateur ; le Gateway renvoie un jeton d’accès et, avec le chiffrement du transport, une clé d’appareil. Desktop les conserve dans un fichier de son dossier de données que seul votre compte utilisateur peut lire. Les sessions, prompts, pièces jointes, entrées et sorties du terminal, réglages des agents et résultats d’outils circulent entre Desktop et ces Gateway de la même manière que pour l’application, et les agents peuvent envoyer du contenu à leurs fournisseurs comme indiqué ci-dessus.",
          "Sur votre ordinateur, Desktop conserve : vos préférences ; la disposition des fenêtres, les brouillons de messages, les modèles et dossiers récents, les sessions épinglées et la liste des onglets de terminal qu’il a ouverts (identifiant, ordinateur, dossier et titre de chaque onglet) ; un historique de ses 200 derniers événements d’application (l’action, son résultat, les versions et l’horodatage) pour Réglages → Diagnostic ; et un cache des images et fichiers qu’il a affichés, y compris ceux récupérés depuis vos autres ordinateurs, ainsi que des aperçus de thèmes. Ces données restent jusqu’à ce que vous les effaciez dans Réglages → Stockage ou supprimiez les dossiers de Desktop. Les terminaux eux-mêmes et leurs sorties sont conservés par le Gateway, pas par Desktop.",
          "Un fichier ou une image situé sur un autre ordinateur jumelé n’est récupéré auprès du Gateway de cet ordinateur que lorsqu’une session y fait référence, dans la limite de 25 MiB. Desktop n’interroge que les ordinateurs sur lesquels la session a travaillé, sauf si vous choisissez de chercher sur les autres.",
          "Desktop contacte lui-même muqun.dev : pour vérifier son canal de publication au démarrage, toutes les six heures pendant son exécution et lorsque vous ouvrez Réglages → À propos ; pour télécharger une mise à jour de Desktop ou du Gateway, ou le Gateway au premier lancement, après que vous l’avez choisi, en vérifiant chaque téléchargement avec sa somme de contrôle SHA-256 publiée ; et pour lister, prévisualiser et télécharger des thèmes depuis la galerie de thèmes. Ces requêtes indiquent le canal de publication ou le thème demandé, et les requêtes de thèmes incluent la version de Desktop. Cloudflare les sert et traite les adresses IP et les métadonnées des requêtes. Importer un thème depuis un lien contacte l’hôte de ce lien. Installer l’environnement d’exécution Bun pour les extensions le télécharge depuis GitHub, et installer une extension la récupère depuis la source que vous indiquez.",
          "Desktop ne comporte ni télémétrie, ni analyse d’usage, ni rapport de plantage et n’envoie pas ses diagnostics ; “Copier le diagnostic” ne fait que les placer dans votre presse-papiers. Les notifications sont affichées par votre système sur le même ordinateur ; aucun service push n’est utilisé.",
          "La saisie vocale de Desktop n’enregistre depuis votre microphone que pendant que vous dictez et envoie l’audio directement au service de transcription que vous configurez, avec sa clé API. Desktop conserve cette clé dans le service de secrets du système sous Linux et, ailleurs, y compris sous macOS, dans un fichier que seul votre compte utilisateur peut lire.",
          "Les extensions sont des programmes que vous choisissez d’installer. Elles s’exécutent avec les autorisations de votre compte utilisateur, et un panneau d’extension peut recevoir votre langue, votre système d’exploitation, la version de Desktop, le thème et le dossier du projet en cours. Le panneau Navigateur charge les sites que vous y ouvrez, dans une session de navigation privée.",
          "Sous macOS, Desktop ne demande le microphone que pour la saisie vocale. Le terminal du Gateway apparaît sous le nom “Muqun Terminal” : macOS demande une fois pour chaque emplacement avant qu’une commande puisse ouvrir votre dossier Documents, Bureau ou Téléchargements ou un disque externe, et vous pouvez répondre dans Réglages → Ordinateurs de Desktop, ou plus tard dans Réglages Système → Confidentialité et sécurité.",
        ],
      },
      {
        title: "Conservation, suppression et vos choix",
        paragraphs: [
          "Retirez les Gateway et hôtes SSH enregistrés et effacez la configuration vocale pour supprimer leurs fiches de connexion. Réglages → Stockage permet de vider les caches d’images et copies temporaires pris en charge, mais pas toutes les données, fiches d’agents, identifiants ou thèmes installés. Gérez les thèmes dans la bibliothèque. Préférences et enregistrements locaux restent jusqu’à leur modification ou suppression via la fonction concernée ou la gestion des données de l’application. Ne comptez pas uniquement sur la désinstallation pour effacer les identifiants sécurisés iOS.",
          "Effacer un enregistrement local ou un cache, ou désinstaller Muqun, ne supprime pas les données du Gateway, de l’agent ou des fournisseurs d’IA, de transcription ou de notifications. Les demandes de suppression de session prises en charge sont envoyées au Gateway sans garantir l’effacement chez les fournisseurs ou dans les sauvegardes. Gérez fichiers distants, historiques et accès avec l’opérateur du Gateway et demandez la suppression aux fournisseurs selon leurs politiques. Révoquez jetons et clés API à la source pour les invalider. Muqun ne fixe ni ne garantit leurs durées de conservation.",
        ],
      },
      {
        title: "Assistance, modifications et contact",
        paragraphs: [
          "Si vous contactez Osuki, les informations fournies servent à vous répondre. N’envoyez pas de jetons d’accès, de code privé ni de journaux non expurgés. Cette politique peut évoluer avec les fonctions ou services ; sa date figure ci-dessus. Pour toute question de confidentialité, écrivez à :",
        ],
      },
    ],
  },
  es: {
    intro:
      "Esta política cubre la aplicación móvil Muqun, Muqun Desktop y el sitio web. Muqun se conecta a un Gateway que tú controlas. No hay cuenta de Muqun, publicidad ni seguimiento publicitario. Los servicios opcionales de IA y voz procesan los datos como se explica a continuación.",
    sections: [
      {
        title: "Datos en tu dispositivo",
        paragraphs: [
          "Muqun guarda nombres, direcciones, datos de vinculación y credenciales de Gateway; conexiones SSH configuradas y sus credenciales; preferencias y comandos rápidos; información de agentes y proyectos, listas de sesiones y registros de tareas; temas, fuentes y recursos descargados. Las conversaciones y el contenido del terminal también permanecen en memoria durante su uso. Los archivos, imágenes y grabaciones pueden generar copias locales temporales.",
          "Las credenciales de Gateway y SSH se cifran en el almacén seguro del sistema operativo. La configuración de voz, incluida la clave API, también usa ese almacén con acceso limitado al dispositivo en iOS. Las demás preferencias, registros y archivos usan almacenamiento normal de la aplicación; las copias de seguridad dependen del sistema. No todos se protegen ni eliminan del mismo modo que las credenciales.",
        ],
      },
      {
        title: "Tu Gateway, agentes y proveedores de IA",
        paragraphs: [
          "Las conexiones del terminal y los agentes van al Gateway vinculado, sin un intermediario de Osuki. El Gateway recibe credenciales, identificadores de espacio y sesión, comandos, instrucciones, adjuntos y otros contenidos necesarios para tus acciones, y devuelve salidas del terminal, conversaciones y resultados de herramientas. Si usas SSH, el servidor SSH configurado también procesa la conexión.",
          "Un agente en tu ordenador puede enviar instrucciones, archivos, código, contexto de conversación y resultados de herramientas al proveedor de modelos de IA configurado o a otros servicios conectados. Los destinatarios dependen de tu configuración; el software del agente no es necesariamente el proveedor final. Revisa sus condiciones de privacidad y conservación antes de compartir información personal o confidencial. Usa HTTPS o una red privada cifrada de confianza como Tailscale. HTTP por sí solo no cifra el tráfico.",
          "La vinculación envía al Gateway el nombre del dispositivo y un identificador de instalación generado localmente. Con el cifrado de transporte Gateway activado, claves propias del dispositivo protegen las solicitudes y respuestas compatibles entre aplicación y Gateway; este puede leer el contenido. El operador puede desactivarlo y las vinculaciones antiguas pueden carecer de él. No protege las conexiones posteriores a servicios de IA o voz. En la vinculación por dirección manual, el código enviado no está protegido por el cifrado basado en ese mismo código; usa HTTPS o una conexión cifrada de confianza como SSH o Tailscale.",
          "Cuando se admite, abrir detalles de la cuenta del agente o actualizar los límites solicita al Gateway una instantánea de uso de la cuenta configurada en tu ordenador. La aplicación muestra uso, límites, reinicios, plan o créditos comunicados, sin pedir credenciales de acceso del proveedor para esta función. Son instantáneas de toda la cuenta que el Gateway puede guardar temporalmente en caché, no registros completos de facturación.",
        ],
      },
      {
        title: "Cámara, fotos y archivos",
        paragraphs: [
          "Al escanear el QR de vinculación, las imágenes se procesan en el dispositivo y no se guardan ni suben. También puedes introducir manualmente la dirección del Gateway.",
          "Hacer una foto adjunta o elegir fotos y archivos es distinto: tras seleccionarlos, Muqun comienza a subirlos al Gateway elegido antes de enviar el mensaje. Se incluyen el contenido, nombre y tipo del archivo. Quitar un adjunto del borrador no retira una subida ya recibida. Al enviar el mensaje, el agente puede usar el adjunto y pasarlo a sus proveedores configurados.",
          "Ver imágenes de conversaciones puede cargar miniaturas, vistas previas u originales del Gateway. Abrir o guardar una imagen puede descargar el original según las capacidades del Gateway; las imágenes elegidas para subir también pueden redimensionarse. Las imágenes mostradas o descifradas pueden quedar en memoria, cachés o archivos temporales: cifrar el transporte no evita las copias locales. Guardar en Fotos, Archivos o un destino compartido crea una copia fuera de la caché de la aplicación que debes gestionar allí.",
        ],
      },
      {
        title: "Transcripción de voz opcional",
        paragraphs: [
          "La voz solo se envía cuando configuras un servicio de transcripción en Ajustes y usas activamente la entrada de voz con permiso de micrófono. Los ajustes predefinidos apuntan a OpenAI; puedes elegir un servicio compatible propio. El modo archivo envía la grabación temporal directamente al servicio al terminar de grabar. El modo en tiempo real transmite audio directamente durante la grabación. Según la configuración, se incluyen modelo, idioma y clave API. La conexión no pasa por el Gateway ni por un intermediario de Osuki.",
          "La transcripción vuelve al borrador para editarla antes de enviarla. Para entonces el audio ya se ha compartido. Cancelar detiene nuevas grabaciones y solicitudes, pero no recupera el audio transmitido. Muqun intenta eliminar la grabación temporal al finalizar o cancelar; una limpieza interrumpida puede dejar una copia local. Puedes dejar de usar la voz, borrar su configuración o revocar el permiso del micrófono en el sistema. La conservación y eliminación por el proveedor siguen sus condiciones.",
        ],
      },
      {
        title: "Bloqueo de la aplicación",
        paragraphs: [
          "El sistema operativo realiza la autenticación biométrica o por código cuando activas el bloqueo. Muqun recibe el resultado, no tus datos biométricos ni tu código.",
        ],
      },
      {
        title: "Notificaciones opcionales",
        paragraphs: [
          "Al activar notificaciones, Muqun registra un token push de Expo y lo envía al Gateway con el nombre del dispositivo, plataforma e idioma. Expo y los servicios push de Apple o Google procesan el token, contenido y metadatos de entrega. El contenido generado por el Gateway puede incluir información de espacios o tareas. Al desactivarlas, Muqun intenta dar de baja el token en el Gateway y cancela el registro push de la aplicación; un Gateway inaccesible puede conservar su registro. También puedes desactivar notificaciones en el sistema.",
        ],
      },
      {
        title: "Actualizaciones, temas y solicitudes web",
        paragraphs: [
          "Las versiones con actualizaciones en línea contactan con updates.muqun.dev para comprobar y descargar actualizaciones y notas. Las solicitudes incluyen información técnica como plataforma, canal, compatibilidad de compilación e identificadores de versión; las notas también incluyen el idioma elegido. El identificador de compatibilidad describe la compilación, no una huella biométrica. Cloudflare aloja esta infraestructura y el sitio, y puede procesar direcciones IP y metadatos necesarios para atender solicitudes.",
          "Explorar o importar temas y recursos remotos contacta con muqun.dev, GitHub o la fuente elegida. Estos servidores reciben la dirección solicitada y metadatos normales de conexión. Las descargas se guardan localmente. El sitio guarda tu preferencia de apariencia en el almacenamiento local del navegador; puedes borrarla con los datos del sitio. Estas solicitudes son independientes de las conexiones del terminal y los agentes.",
        ],
      },
      {
        title: "Muqun Desktop",
        paragraphs: [
          "Muqun Desktop funciona a través del Gateway de tu ordenador y de los Gateway de los ordenadores que vinculas con él. Se conecta a ellos directamente, por tu propia red o una red privada como Tailscale, sin un intermediario de Osuki. La vinculación envía el nombre de dispositivo “Muqun Desktop” y un identificador de solicitud generado en tu ordenador; el Gateway devuelve un token de acceso y, con cifrado de transporte, una clave de dispositivo. Desktop los guarda en un archivo de su carpeta de datos que solo tu cuenta de usuario puede leer. Las sesiones, instrucciones, adjuntos, entradas y salidas del terminal, ajustes de agentes y resultados de herramientas circulan entre Desktop y esos Gateway del mismo modo que con la aplicación, y los agentes pueden enviar contenido a sus proveedores como se explica arriba.",
          "En tu ordenador, Desktop guarda: tus preferencias; la disposición de las ventanas, los borradores de mensajes, los modelos y carpetas recientes, las sesiones fijadas y la lista de pestañas de terminal que abrió (identificador, ordenador, carpeta y título de cada pestaña); un registro de sus últimos 200 eventos de la aplicación (la acción, su resultado, versiones y tiempos) para Ajustes → Diagnóstico; y una caché de las imágenes y archivos que ha mostrado, incluidos los obtenidos de tus otros ordenadores, y de las vistas previas de temas. Permanecen hasta que los borres en Ajustes → Almacenamiento o elimines las carpetas de Desktop. Los terminales en sí y su salida los conserva el Gateway, no Desktop.",
          "Un archivo o imagen que está en otro ordenador vinculado solo se obtiene del Gateway de ese ordenador cuando una sesión hace referencia a él, hasta 25 MiB. Desktop consulta solo los ordenadores en los que trabajó la sesión, salvo que elijas buscar en los demás.",
          "Desktop contacta por sí mismo con muqun.dev: para comprobar su canal de versiones al iniciarse, cada seis horas mientras se ejecuta y cuando abres Ajustes → Acerca de; para descargar una actualización de Desktop o del Gateway, o el Gateway en el primer inicio, después de que lo elijas, comprobando cada descarga con su suma de verificación SHA-256 publicada; y para listar, previsualizar y descargar temas de la galería de temas. Estas solicitudes indican el canal de versiones o el tema solicitado, y las de temas incluyen la versión de Desktop. Cloudflare las atiende y procesa direcciones IP y metadatos de solicitud. Importar un tema desde un enlace contacta con el servidor de ese enlace. Instalar el entorno de ejecución Bun para complementos lo descarga de GitHub, e instalar un complemento lo obtiene de la fuente que indiques.",
          "Desktop no tiene telemetría, analíticas ni informes de fallos y no sube sus diagnósticos; “Copiar diagnóstico” solo los pone en tu portapapeles. Las notificaciones las muestra tu sistema en el mismo ordenador; no se usa ningún servicio push.",
          "La entrada de voz de Desktop graba con tu micrófono solo mientras dictas y envía el audio directamente al servicio de transcripción que configures, con su clave API. Desktop guarda esa clave en el servicio de secretos del sistema en Linux y, en los demás sistemas, incluido macOS, en un archivo que solo tu cuenta de usuario puede leer.",
          "Los complementos son programas que eliges instalar. Se ejecutan con los permisos de tu cuenta de usuario, y un panel de complemento puede recibir tu idioma, sistema operativo, versión de Desktop, tema y la carpeta del proyecto actual. El panel Navegador carga los sitios que abras en él, en una sesión de navegación privada.",
          "En macOS, Desktop solo pide el micrófono para la entrada de voz. El terminal del Gateway aparece como “Muqun Terminal”: macOS pregunta una vez por cada lugar antes de que un comando pueda abrir tu carpeta Documentos, Escritorio o Descargas o un disco externo, y puedes responder en Ajustes → Ordenadores de Desktop o más tarde en Ajustes del Sistema → Privacidad y seguridad.",
        ],
      },
      {
        title: "Conservación, eliminación y tus opciones",
        paragraphs: [
          "Elimina los Gateway y servidores SSH guardados y borra la configuración de voz para quitar sus registros de conexión. Ajustes → Almacenamiento borra las cachés de imágenes y copias temporales admitidas, pero no todos los datos, registros de agentes, credenciales o temas instalados. Gestiona los temas en la biblioteca. Las preferencias y registros locales permanecen hasta cambiarlos o borrarlos mediante la función correspondiente o los controles de datos de la aplicación. No dependas solo de desinstalar para borrar credenciales seguras de iOS.",
          "Borrar registros o cachés locales o desinstalar Muqun no elimina datos del Gateway, agente o proveedores de IA, transcripción o notificaciones. Las solicitudes admitidas de eliminación de sesiones se envían al Gateway sin garantizar el borrado en proveedores o copias de seguridad. Gestiona archivos remotos, historiales y acceso con el operador del Gateway y solicita borrados según las políticas del proveedor. Revoca tokens y claves API en su origen para invalidarlos. Muqun no establece ni garantiza los plazos de conservación de esos servicios.",
        ],
      },
      {
        title: "Soporte, cambios y contacto",
        paragraphs: [
          "Si contactas con Osuki, usamos la información proporcionada para responder. No envíes tokens, código privado ni registros sin ocultar datos sensibles. Podemos revisar esta política cuando cambien funciones o servicios; la fecha figura arriba. Para consultas de privacidad, escribe a:",
        ],
      },
    ],
  },
  pt: {
    intro:
      "Esta política abrange o aplicativo móvel Muqun, o Muqun Desktop e o site. O Muqun se conecta a um Gateway que você controla. Não há conta Muqun, publicidade nem rastreamento publicitário. Os serviços opcionais de IA e voz tratam dados conforme descrito abaixo.",
    sections: [
      {
        title: "Dados no seu dispositivo",
        paragraphs: [
          "O Muqun guarda nomes, endereços, dados de pareamento e credenciais dos Gateways; conexões SSH configuradas e credenciais; preferências e comandos rápidos; informações de agentes e projetos, listas de sessões e registros de tarefas; temas, fontes e recursos baixados. Durante o uso, conversas e conteúdo do terminal também ficam na memória. Arquivos, imagens e gravações podem gerar cópias locais temporárias.",
          "As credenciais de Gateway e SSH são criptografadas no armazenamento seguro do sistema operacional. As configurações de voz, incluindo a chave de API, também usam esse armazenamento, com acesso limitado ao dispositivo no iOS. Outras preferências, registros e arquivos usam o armazenamento comum do aplicativo; os backups dependem do sistema. Nem todos são protegidos ou excluídos da mesma forma que as credenciais.",
        ],
      },
      {
        title: "Seu Gateway, agentes e provedores de IA",
        paragraphs: [
          "As conexões do terminal e dos agentes vão para o Gateway pareado, sem retransmissão da Osuki. O Gateway recebe credenciais, identificadores de espaço e sessão, comandos, instruções, anexos e outros conteúdos necessários às suas ações, e devolve saídas do terminal, conversas e resultados de ferramentas. Se você usar SSH, o servidor SSH configurado também trata a conexão.",
          "Um agente no computador pode enviar instruções, arquivos, código, contexto de conversa e resultados de ferramentas ao provedor de modelos de IA configurado ou a outros serviços conectados. Os destinatários dependem da configuração do Gateway e do agente; o software do agente não é necessariamente o provedor final. Consulte as condições de privacidade e retenção antes de compartilhar informações pessoais ou confidenciais. Use HTTPS ou uma rede privada criptografada de confiança, como Tailscale. HTTP por si só não criptografa o tráfego.",
          "O pareamento envia ao Gateway o nome do dispositivo e um identificador de instalação gerado localmente. Com a criptografia de transporte do Gateway ativada, chaves por dispositivo protegem solicitações e respostas compatíveis entre o aplicativo e o Gateway; este continua podendo ler o conteúdo. O operador pode desativá-la, e pareamentos antigos podem não tê-la. Ela não protege as conexões seguintes a serviços de IA ou voz. No pareamento por endereço manual, o código enviado não é protegido pela criptografia baseada nesse código; use HTTPS ou uma conexão criptografada de confiança, como SSH ou Tailscale.",
          "Quando houver suporte, abrir os detalhes da conta do agente ou atualizar limites pede ao Gateway um instantâneo do uso da conta configurada no computador. O aplicativo mostra uso, limites, redefinições, plano ou créditos informados, sem pedir credenciais de login do provedor para esta função. São instantâneos de toda a conta que o Gateway pode manter brevemente em cache, não registros completos de faturamento.",
        ],
      },
      {
        title: "Câmera, fotos e arquivos",
        paragraphs: [
          "Ao ler o QR de pareamento, as imagens são processadas no dispositivo e não são salvas nem enviadas. Você também pode inserir o endereço do Gateway manualmente.",
          "Tirar uma foto para anexar ou escolher fotos e arquivos funciona de outra forma: após a seleção, o Muqun começa a enviá-los ao Gateway escolhido antes de você enviar a mensagem. São incluídos conteúdo, nome e tipo do arquivo. Remover um anexo do rascunho não recupera um envio já recebido. Ao enviar a mensagem, o agente pode usar o anexo e transmiti-lo aos provedores configurados.",
          "Ver imagens de conversas pode carregar miniaturas, pré-visualizações ou originais do Gateway. Abrir ou salvar uma imagem pode baixar o original conforme o suporte do Gateway; imagens escolhidas para envio também podem ser redimensionadas. Imagens exibidas ou descriptografadas podem ficar na memória, em caches ou em arquivos temporários: criptografar o transporte não exclui cópias locais. Salvar em Fotos, Arquivos ou em um destino de compartilhamento cria uma cópia fora do cache do aplicativo, que você deve gerenciar nesse local.",
        ],
      },
      {
        title: "Transcrição de voz opcional",
        paragraphs: [
          "O áudio só é enviado quando você configura um serviço de transcrição nas Configurações e usa ativamente a entrada de voz com permissão de microfone. As predefinições apontam para a OpenAI; você pode escolher um serviço próprio compatível. No modo arquivo, a gravação temporária é enviada diretamente ao serviço quando você termina de gravar. No modo em tempo real, o áudio é transmitido diretamente durante a gravação. Modelo, idioma e chave de API são incluídos conforme a configuração. A conexão não passa pelo Gateway nem por retransmissão da Osuki.",
          "A transcrição é colocada no rascunho para edição antes do envio. O áudio já foi compartilhado nesse momento. Cancelar interrompe novas gravações e solicitações, mas não recupera áudio transmitido. O Muqun tenta apagar a gravação temporária ao concluir ou cancelar; uma limpeza interrompida pode deixar uma cópia local. Você pode deixar de usar a voz, apagar a configuração ou revogar a permissão do microfone no sistema. A retenção e a exclusão pelo provedor seguem as condições dele.",
        ],
      },
      {
        title: "Bloqueio do aplicativo",
        paragraphs: [
          "Quando o bloqueio está ativado, o sistema operacional faz a autenticação biométrica ou por código. O Muqun recebe o resultado, não os dados biométricos nem o código.",
        ],
      },
      {
        title: "Notificações opcionais",
        paragraphs: [
          "Ao ativar notificações, o Muqun registra um token push Expo e o envia ao Gateway com o nome do dispositivo, plataforma e idioma. A Expo e os serviços push da Apple ou do Google tratam o token, o conteúdo e os metadados de entrega. O conteúdo gerado pelo Gateway pode incluir informações de espaços ou tarefas. Desativar tenta remover o token do Gateway e cancela o registro push do aplicativo; um Gateway inacessível pode manter o registro. Você também pode desativar notificações no sistema.",
        ],
      },
      {
        title: "Atualizações, temas e solicitações web",
        paragraphs: [
          "As versões com atualizações online se conectam a updates.muqun.dev para verificar e baixar atualizações e notas. As solicitações incluem informações técnicas como plataforma, canal, compatibilidade da compilação e identificadores de versão; as solicitações de notas incluem o idioma escolhido. A identificação de compatibilidade descreve a compilação, não uma impressão digital biométrica. A Cloudflare hospeda esta infraestrutura e o site e pode tratar endereços IP e metadados necessários às solicitações.",
          "Explorar ou importar temas e recursos remotos se conecta a muqun.dev, GitHub ou à fonte escolhida. Esses servidores recebem o endereço solicitado e metadados comuns de conexão. Os recursos são salvos localmente. O site guarda a preferência de aparência no armazenamento local do navegador; você pode apagá-la com os dados do site. Essas solicitações são separadas das conexões do terminal e dos agentes.",
        ],
      },
      {
        title: "Muqun Desktop",
        paragraphs: [
          "O Muqun Desktop funciona por meio do Gateway do seu computador e dos Gateways dos computadores que você parear com ele. Ele se conecta a eles diretamente, pela sua própria rede ou por uma rede privada como Tailscale, sem retransmissão da Osuki. O pareamento envia o nome de dispositivo “Muqun Desktop” e um identificador de solicitação gerado no seu computador; o Gateway devolve um token de acesso e, com a criptografia de transporte, uma chave de dispositivo. O Desktop guarda esses dados em um arquivo na pasta de dados dele que só a sua conta de usuário pode ler. Sessões, instruções, anexos, entrada e saída do terminal, configurações de agentes e resultados de ferramentas trafegam entre o Desktop e esses Gateways da mesma forma que no aplicativo, e os agentes podem enviar conteúdo aos provedores deles conforme descrito acima.",
          "No seu computador, o Desktop guarda: suas preferências; o layout das janelas, rascunhos de mensagens, modelos e pastas recentes, sessões fixadas e a lista de abas de terminal que ele abriu (identificador, computador, pasta e título de cada aba); um registro dos últimos 200 eventos do aplicativo (a ação, o resultado, versões e horários) para Configurações → Diagnóstico; e um cache das imagens e arquivos que ele exibiu, incluindo os obtidos dos seus outros computadores, e das pré-visualizações de temas. Esses dados permanecem até você limpá-los em Configurações → Armazenamento ou remover as pastas do Desktop. Os terminais em si e a saída deles ficam no Gateway, não no Desktop.",
          "Um arquivo ou imagem que está em outro computador pareado só é obtido do Gateway desse computador quando uma sessão faz referência a ele, até 25 MiB. O Desktop consulta apenas os computadores em que a sessão trabalhou, a menos que você opte por procurar nos outros.",
          "O próprio Desktop se conecta a muqun.dev: para verificar seu canal de versões ao iniciar, a cada seis horas enquanto está em execução e quando você abre Configurações → Sobre; para baixar uma atualização do Desktop ou do Gateway, ou o Gateway na primeira execução, depois que você optar por isso, conferindo cada download com a soma de verificação SHA-256 publicada; e para listar, pré-visualizar e baixar temas da galeria de temas. Essas solicitações indicam o canal de versões ou o tema solicitado, e as solicitações de temas levam a versão do Desktop. A Cloudflare atende essas solicitações e trata endereços IP e metadados de solicitação. Importar um tema de um link se conecta ao host desse link. Instalar o runtime Bun para plugins o baixa do GitHub, e instalar um plugin o obtém da fonte que você indicar.",
          "O Desktop não tem telemetria, análises nem relatórios de falhas e não envia seus diagnósticos; “Copiar diagnóstico” apenas os coloca na sua área de transferência. As notificações são exibidas pelo seu sistema no mesmo computador; nenhum serviço push é usado.",
          "A entrada de voz do Desktop grava do seu microfone apenas enquanto você dita e envia o áudio diretamente ao serviço de transcrição que você configurar, com a chave de API dele. O Desktop guarda essa chave no serviço de segredos do sistema no Linux e, nos demais sistemas, incluindo o macOS, em um arquivo que só a sua conta de usuário pode ler.",
          "Plugins são programas que você escolhe instalar. Eles são executados com as permissões da sua conta de usuário, e um painel de plugin pode receber seu idioma, sistema operacional, versão do Desktop, tema e a pasta do projeto atual. O painel Navegador carrega os sites que você abre nele, em uma sessão de navegação privada.",
          "No macOS, o Desktop pede o microfone apenas para a entrada de voz. O terminal do Gateway aparece como “Muqun Terminal”: o macOS pergunta uma vez para cada local antes que um comando possa abrir sua pasta Documentos, Mesa ou Downloads ou um disco externo, e você pode responder em Configurações → Computadores do Desktop ou depois em Ajustes do Sistema → Privacidade e Segurança.",
        ],
      },
      {
        title: "Retenção, exclusão e escolhas",
        paragraphs: [
          "Remova os Gateways e servidores SSH salvos e apague a configuração de voz para excluir os respectivos registros de conexão. Configurações → Armazenamento limpa caches de imagens e cópias temporárias compatíveis, mas não todos os dados, registros de agentes, credenciais ou temas instalados. Gerencie os temas na biblioteca. Preferências e registros locais permanecem até serem alterados ou apagados pela função correspondente ou pelos controles de dados do aplicativo. Não dependa apenas da desinstalação para remover credenciais seguras do iOS.",
          "Apagar registros ou caches locais ou desinstalar não exclui dados do Gateway, do agente ou dos provedores de IA, transcrição ou notificações. Solicitações compatíveis de exclusão de sessões são enviadas ao Gateway, sem garantir a exclusão nos provedores ou nos backups. Gerencie arquivos remotos, históricos e acesso com o operador do Gateway e solicite a exclusão conforme as políticas dos provedores. Revogue tokens e chaves de API na origem para invalidá-los. O Muqun não define nem garante os prazos de retenção desses serviços.",
        ],
      },
      {
        title: "Suporte, alterações e contato",
        paragraphs: [
          "Se você entrar em contato com a Osuki, usamos as informações fornecidas para responder. Não envie tokens, código privado ou registros sem ocultar dados sensíveis. Podemos revisar esta política quando funcionalidades ou serviços mudarem; a data está acima. Para questões de privacidade, entre em contato:",
        ],
      },
    ],
  },
  ru: {
    intro:
      "Эта политика распространяется на мобильное приложение Muqun, Muqun Desktop и сайт. Muqun подключается к Gateway под вашим управлением. В приложении нет аккаунта Muqun, рекламы и рекламного отслеживания. Необязательные сервисы ИИ и распознавания речи обрабатывают данные, как описано ниже.",
    sections: [
      {
        title: "Данные на устройстве",
        paragraphs: [
          "Muqun сохраняет названия и адреса Gateway, сведения о сопряжении и учётные данные; настроенные SSH-подключения и их учётные данные; настройки и быстрые команды; информацию об агентах и проектах, списки сессий и записи задач; темы, шрифты и загруженные ресурсы. Во время использования содержимое диалогов и терминала также находится в оперативной памяти. Для выбранных файлов, изображений и записей могут создаваться временные локальные копии.",
          "Учётные данные Gateway и SSH хранятся в зашифрованном виде в защищённом хранилище ОС. Настройки голоса, включая API-ключ, тоже используют это хранилище с доступностью только на этом устройстве в iOS. Другие настройки, записи и файлы используют обычное хранилище приложения; резервное копирование зависит от ОС. Они не все защищаются и удаляются так же, как учётные данные.",
        ],
      },
      {
        title: "Ваш Gateway, агенты и поставщики ИИ",
        paragraphs: [
          "Соединения терминала и агентов идут к сопряжённому Gateway без ретрансляции Osuki. Gateway получает необходимые для ваших действий учётные данные, идентификаторы рабочих пространств и сессий, команды, запросы, вложения и другой контент и возвращает вывод терминала, диалоги и результаты инструментов. При использовании SSH настроенный SSH-сервер также обрабатывает соединение.",
          "Агент на компьютере может передавать запросы, файлы, код, контекст диалога и результаты инструментов настроенному поставщику модели ИИ или другим подключённым сервисам. Получатели зависят от настроек Gateway и агента; программа агента не обязательно является конечным поставщиком. До передачи личных или конфиденциальных данных изучите условия приватности и хранения этих сервисов. Используйте HTTPS или доверенную зашифрованную сеть, например Tailscale. Сам по себе HTTP не шифрует трафик.",
          "При сопряжении в Gateway передаются имя устройства и локально созданный идентификатор установки. При включённом шифровании транспорта Gateway ключи устройства защищают поддерживаемые запросы и ответы между приложением и Gateway; сам Gateway видит содержимое. Оператор может отключить шифрование, а старые сопряжения могут его не иметь. Оно не защищает последующие соединения с сервисами ИИ или речи. При ручном вводе адреса отправляемый код не защищён шифрованием на основе этого кода; используйте HTTPS или доверенное зашифрованное соединение, например SSH или Tailscale.",
          "Если функция поддерживается, открытие сведений об аккаунте агента или обновление лимитов запрашивает у Gateway снимок использования аккаунта, настроенного на компьютере. Приложение показывает расход, лимиты, время сброса, тариф или кредиты, не запрашивая для этой функции учётные данные поставщика. Это снимки всего аккаунта, которые Gateway может ненадолго кешировать, а не полная история платежей.",
        ],
      },
      {
        title: "Камера, фотографии и файлы",
        paragraphs: [
          "Кадры при сканировании QR-кода сопряжения обрабатываются на устройстве, не сохраняются и не загружаются. Адрес Gateway можно ввести вручную.",
          "Съёмка фото для вложения или выбор фото и файлов работает иначе: после выбора Muqun начинает загрузку в выбранный Gateway ещё до отправки сообщения. Передаются содержимое, имена и типы файлов. Удаление вложения из черновика не отзывает уже полученную загрузку. После отправки сообщения агент может использовать вложение и передать его своим настроенным поставщикам.",
          "Просмотр изображений в диалогах может загружать миниатюры, предпросмотры или оригиналы с Gateway. Открытие или сохранение может загружать оригинал в зависимости от поддержки Gateway; выбранные для отправки изображения также могут уменьшаться. Показанные или расшифрованные изображения могут находиться в памяти, кеше или временных файлах: шифрование транспорта не исключает локальные копии. Сохранение в Фото, Файлы или место общего доступа создаёт отдельную копию вне кеша приложения, управлять которой нужно там.",
        ],
      },
      {
        title: "Необязательное распознавание речи",
        paragraphs: [
          "Аудио передаётся только после настройки сервиса распознавания в настройках и при активном использовании голосового ввода с разрешением микрофона. Встроенные шаблоны указывают на OpenAI; можно выбрать совместимый собственный сервис. В файловом режиме временная запись отправляется напрямую сервису после завершения записи. В режиме реального времени аудио передаётся напрямую во время записи. В зависимости от настроек передаются модель, язык и API-ключ. Соединение не проходит через Gateway или ретранслятор Osuki.",
          "Текст помещается в черновик для редактирования до отправки. К этому моменту аудио уже передано сервису. Отмена останавливает дальнейшую запись и запросы, но не отзывает переданное аудио. Muqun пытается удалить временную запись после завершения или отмены; при прерывании очистки может остаться локальная копия. Можно прекратить голосовой ввод, удалить его настройки или отозвать разрешение микрофона в ОС. Хранение и удаление у поставщика регулируются его условиями.",
        ],
      },
      {
        title: "Блокировка приложения",
        paragraphs: [
          "При включённой блокировке биометрическую проверку или проверку кодом выполняет ОС. Muqun получает результат, а не биометрические данные или код.",
        ],
      },
      {
        title: "Необязательные уведомления",
        paragraphs: [
          "При включении уведомлений Muqun регистрирует push-токен Expo и отправляет его в Gateway вместе с именем устройства, платформой и языком. Expo и push-сервисы Apple или Google обрабатывают токен, содержимое и метаданные доставки. Уведомления Gateway могут включать сведения о рабочих пространствах и задачах. При отключении Muqun пытается отменить регистрацию токена в Gateway и снимает push-регистрацию приложения; недоступный Gateway может сохранить запись. Уведомления можно отключить и в настройках ОС.",
        ],
      },
      {
        title: "Обновления, темы и веб-запросы",
        paragraphs: [
          "Сборки с онлайн-обновлениями обращаются к updates.muqun.dev для проверки и загрузки обновлений и описаний версий. Запросы содержат технические сведения: платформу, канал, совместимость сборки и идентификаторы выпусков; для описаний также передаётся выбранный язык. Идентификатор совместимости описывает сборку приложения, а не биометрический отпечаток. Cloudflare размещает эту инфраструктуру и сайт и может обрабатывать IP-адреса и метаданные, необходимые для запросов.",
          "Просмотр и импорт онлайн-тем и внешних ресурсов обращаются к muqun.dev, GitHub или выбранному источнику. Эти серверы получают запрошенный адрес и обычные метаданные соединения. Загрузки хранятся локально. Сайт сохраняет предпочтение оформления в локальном хранилище браузера; его можно удалить вместе с данными сайта. Эти запросы отделены от соединений терминала и агентов.",
        ],
      },
      {
        title: "Muqun Desktop",
        paragraphs: [
          "Muqun Desktop работает через Gateway на вашем компьютере и Gateway компьютеров, сопряжённых с ним. Он подключается к ним напрямую — через вашу собственную сеть или частную сеть, например Tailscale, — без ретрансляции Osuki. При сопряжении передаются имя устройства “Muqun Desktop” и идентификатор запроса, созданный на вашем компьютере; Gateway возвращает токен доступа и, при шифровании транспорта, ключ устройства. Desktop хранит их в файле в своей папке данных, который может читать только ваша учётная запись. Сессии, запросы, вложения, ввод и вывод терминала, настройки агентов и результаты инструментов передаются между Desktop и этими Gateway так же, как для приложения, а агенты могут отправлять содержимое своим поставщикам, как описано выше.",
          "На вашем компьютере Desktop хранит: ваши настройки; расположение окон, черновики сообщений, недавние модели и папки, закреплённые сессии и список открытых им вкладок терминала (идентификатор, компьютер, папка и заголовок каждой вкладки); журнал последних 200 событий приложения (действие, его результат, версии и время) для раздела Настройки → Диагностика; а также кеш показанных им изображений и файлов, включая полученные с других ваших компьютеров, и превью тем. Эти данные хранятся, пока вы не очистите их в разделе Настройки → Хранилище или не удалите папки Desktop. Сами терминалы и их вывод хранит Gateway, а не Desktop.",
          "Файл или изображение, находящиеся на другом сопряжённом компьютере, загружаются с Gateway этого компьютера только тогда, когда на них ссылается сессия, и размером не более 25 MiB. Desktop обращается только к компьютерам, на которых работала сессия, если вы не решите искать и на остальных.",
          "Desktop сам обращается к muqun.dev: чтобы проверить свой канал выпусков при запуске, каждые шесть часов во время работы и при открытии раздела Настройки → О приложении; чтобы после вашего выбора загрузить обновление Desktop или Gateway либо Gateway при первом запуске, сверяя каждую загрузку с опубликованной контрольной суммой SHA-256; а также чтобы получать список тем из галереи тем, их предпросмотр и загружать их. В этих запросах указывается запрошенный канал выпусков или тема, а запросы тем содержат версию Desktop. Их обслуживает Cloudflare, обрабатывая IP-адреса и метаданные запросов. Импорт темы по ссылке обращается к хосту из этой ссылки. Установка среды выполнения Bun для плагинов загружает её с GitHub, а установка плагина получает его из указанного вами источника.",
          "В Desktop нет телеметрии, аналитики и отчётов о сбоях, и он не выгружает свою диагностику; «Копировать диагностику» лишь помещает её в ваш буфер обмена. Уведомления показывает ваша система на том же компьютере; push-сервисы не используются.",
          "Голосовой ввод в Desktop записывает с микрофона только во время диктовки и отправляет аудио напрямую настроенному вами сервису распознавания вместе с его API-ключом. Desktop хранит этот ключ в системной службе секретов в Linux, а в остальных системах, включая macOS, — в файле, который может читать только ваша учётная запись.",
          "Плагины — это программы, которые вы сами решаете установить. Они работают с правами вашей учётной записи, а панель плагина может получать ваш язык, операционную систему, версию Desktop, тему и текущую папку проекта. Панель «Браузер» загружает сайты, которые вы в ней открываете, в приватном сеансе просмотра.",
          "В macOS Desktop запрашивает доступ к микрофону только для голосового ввода. Терминал Gateway отображается как “Muqun Terminal”: macOS спрашивает один раз для каждого места, прежде чем команда сможет открыть вашу папку «Документы», «Рабочий стол» или «Загрузки» либо внешний диск, и вы можете ответить в разделе Настройки → Компьютеры в Desktop или позже в разделе Системные настройки → Конфиденциальность и безопасность.",
        ],
      },
      {
        title: "Хранение, удаление и ваш выбор",
        paragraphs: [
          "Удалите сохранённые Gateway и SSH-серверы в приложении и очистите настройки голоса, чтобы удалить соответствующие записи соединений. Настройки → Хранилище очищает поддерживаемые кеши изображений и временные копии, но не все данные, записи агентов, учётные данные или установленные темы. Темами можно управлять в библиотеке. Локальные настройки и записи остаются до изменения или удаления соответствующей функцией либо средствами управления данными приложения. Не полагайтесь только на удаление приложения для очистки защищённых учётных данных iOS.",
          "Удаление локальных записей, кеша или приложения не удаляет данные Gateway, агента и поставщиков ИИ, распознавания речи или уведомлений. Поддерживаемые запросы удаления сессий отправляются в Gateway, но не гарантируют удаления у поставщиков или из резервных копий. Управляйте удалёнными файлами, историей и доступом совместно с оператором Gateway и запрашивайте удаление у поставщиков по их политикам. Для аннулирования токенов и API-ключей отзывайте их у источника. Muqun не устанавливает и не гарантирует сроки хранения этих сервисов.",
        ],
      },
      {
        title: "Поддержка, изменения и контакты",
        paragraphs: [
          "Если вы обращаетесь в Osuki, мы используем предоставленные сведения для ответа. Не отправляйте токены, закрытый код и журналы без удаления секретов. Политика может меняться вместе с функциями и сервисами; дата указана выше. Вопросы о приватности направляйте по адресу:",
        ],
      },
    ],
  },
  vi: {
    intro:
      "Chính sách này áp dụng cho ứng dụng di động Muqun, Muqun Desktop và trang web. Muqun kết nối với Gateway do bạn quản lý. Không có tài khoản Muqun, quảng cáo hay theo dõi quảng cáo. Các dịch vụ AI và giọng nói tùy chọn xử lý dữ liệu như mô tả dưới đây.",
    sections: [
      {
        title: "Dữ liệu trên thiết bị",
        paragraphs: [
          "Muqun lưu tên, địa chỉ, thông tin ghép nối và thông tin xác thực Gateway; kết nối SSH đã cấu hình và thông tin xác thực; tùy chọn và lệnh nhanh; thông tin tác nhân và dự án, danh sách phiên và bản ghi tác vụ; giao diện, phông chữ và tài nguyên tải xuống. Nội dung hội thoại và terminal cũng được giữ trong bộ nhớ khi sử dụng. Tệp, ảnh và bản ghi âm có thể tạo bản sao cục bộ tạm thời.",
          "Thông tin xác thực Gateway và SSH được mã hóa trong kho thông tin xác thực an toàn của hệ điều hành. Cấu hình giọng nói, bao gồm khóa API, cũng dùng kho này với quyền truy cập chỉ dành cho thiết bị hiện tại trên iOS. Tùy chọn, bản ghi và tệp khác dùng vùng lưu trữ ứng dụng thông thường; việc sao lưu tùy thuộc hệ điều hành. Không phải tất cả đều được bảo vệ hoặc xóa giống thông tin xác thực.",
        ],
      },
      {
        title: "Gateway, tác nhân và nhà cung cấp AI",
        paragraphs: [
          "Kết nối terminal và tác nhân đi tới Gateway đã ghép nối, không qua máy chủ chuyển tiếp Osuki. Gateway nhận thông tin xác thực, mã không gian làm việc và phiên, lệnh, lời nhắc, tệp đính kèm và nội dung cần cho thao tác, rồi trả về đầu ra terminal, hội thoại và kết quả công cụ. Nếu dùng SSH, máy chủ SSH đã cấu hình cũng xử lý kết nối.",
          "Tác nhân trên máy tính có thể gửi lời nhắc, tệp, mã nguồn, ngữ cảnh hội thoại và kết quả công cụ tới nhà cung cấp mô hình AI hoặc dịch vụ kết nối đã cấu hình. Bên nhận tùy thuộc cấu hình Gateway và tác nhân; phần mềm tác nhân không nhất thiết là nhà cung cấp cuối cùng. Hãy xem điều khoản riêng tư và lưu giữ trước khi chia sẻ dữ liệu cá nhân hoặc bí mật. Dùng HTTPS hoặc mạng riêng mã hóa đáng tin cậy như Tailscale. HTTP tự nó không mã hóa lưu lượng.",
          "Ghép nối gửi tên thiết bị và mã cài đặt tạo cục bộ tới Gateway. Khi bật mã hóa truyền tải Gateway, khóa riêng của thiết bị bảo vệ yêu cầu và phản hồi được hỗ trợ giữa ứng dụng và Gateway; Gateway vẫn đọc được nội dung. Người vận hành có thể tắt mã hóa, và ghép nối cũ có thể không có. Nó không bảo vệ kết nối tiếp theo tới dịch vụ AI hoặc giọng nói. Khi ghép nối bằng địa chỉ nhập tay, mã gửi đi không được bảo vệ bởi mã hóa dựa trên chính mã đó; hãy dùng HTTPS hoặc kết nối mã hóa tin cậy như SSH hay Tailscale.",
          "Nếu được hỗ trợ, mở chi tiết tài khoản tác nhân hoặc làm mới giới hạn sẽ yêu cầu Gateway lấy ảnh chụp mức sử dụng của tài khoản đã cấu hình trên máy tính. Ứng dụng hiển thị mức dùng, giới hạn, thời điểm đặt lại, gói hoặc tín dụng được báo cáo, không yêu cầu thông tin đăng nhập nhà cung cấp cho tính năng này. Đây là ảnh chụp toàn tài khoản có thể được Gateway lưu đệm ngắn hạn, không phải hồ sơ thanh toán đầy đủ.",
        ],
      },
      {
        title: "Camera, ảnh và tệp",
        paragraphs: [
          "Khi quét mã QR ghép nối, hình ảnh được xử lý trên thiết bị, không lưu hoặc tải lên. Bạn cũng có thể nhập địa chỉ Gateway thủ công.",
          "Chụp ảnh đính kèm hoặc chọn ảnh và tệp thì khác: sau khi chọn, Muqun bắt đầu tải lên Gateway đã chọn trước khi bạn gửi tin nhắn. Nội dung, tên và loại tệp được gửi kèm. Bỏ tệp khỏi bản nháp không thu hồi bản tải lên đã tới Gateway. Khi gửi tin nhắn, tác nhân có thể dùng tệp và chuyển tới các nhà cung cấp đã cấu hình.",
          "Xem ảnh hội thoại có thể tải ảnh thu nhỏ, xem trước hoặc ảnh gốc từ Gateway. Mở hoặc lưu ảnh có thể tải bản gốc tùy khả năng Gateway; ảnh chọn để tải lên cũng có thể được đổi kích thước. Ảnh hiển thị hoặc giải mã có thể nằm trong bộ nhớ, bộ đệm hoặc tệp tạm: mã hóa truyền tải không có nghĩa là không có bản sao cục bộ. Lưu vào Ảnh, Tệp hoặc nơi chia sẻ tạo bản sao ngoài bộ đệm ứng dụng mà bạn cần quản lý tại đó.",
        ],
      },
      {
        title: "Chuyển giọng nói thành văn bản tùy chọn",
        paragraphs: [
          "Âm thanh chỉ được gửi khi bạn cấu hình dịch vụ chuyển giọng nói trong Cài đặt và chủ động dùng nhập giọng nói với quyền micro. Cấu hình mẫu trỏ tới OpenAI; bạn có thể chọn dịch vụ tương thích riêng. Chế độ tệp gửi bản ghi tạm trực tiếp tới dịch vụ sau khi kết thúc ghi âm. Chế độ thời gian thực truyền âm thanh trực tiếp trong lúc ghi. Mô hình, ngôn ngữ và khóa API cũng được gửi theo cấu hình. Kết nối không đi qua Gateway hay máy chủ chuyển tiếp Osuki.",
          "Văn bản trả về được đưa vào bản nháp để sửa trước khi gửi. Lúc đó âm thanh đã được chia sẻ với dịch vụ. Hủy sẽ dừng ghi và yêu cầu tiếp theo nhưng không thu hồi âm thanh đã gửi. Muqun cố xóa bản ghi tạm khi hoàn tất hoặc hủy; dọn dẹp bị gián đoạn có thể để lại bản sao cục bộ. Bạn có thể ngừng dùng giọng nói, xóa cấu hình hoặc thu hồi quyền micro trong hệ thống. Việc lưu giữ và xóa của nhà cung cấp tuân theo điều khoản của họ.",
        ],
      },
      {
        title: "Khóa ứng dụng",
        paragraphs: [
          "Khi bật khóa ứng dụng, hệ điều hành thực hiện xác thực sinh trắc học hoặc mật mã. Muqun chỉ nhận kết quả, không nhận dữ liệu sinh trắc học hay mật mã.",
        ],
      },
      {
        title: "Thông báo tùy chọn",
        paragraphs: [
          "Khi bật thông báo, Muqun đăng ký token đẩy Expo rồi gửi tới Gateway cùng tên thiết bị, nền tảng và ngôn ngữ. Expo và dịch vụ đẩy Apple hoặc Google xử lý token, nội dung và siêu dữ liệu phân phối. Nội dung do Gateway tạo có thể chứa thông tin không gian làm việc hoặc tác vụ. Tắt thông báo sẽ thử hủy token tại Gateway và hủy đăng ký đẩy của ứng dụng; Gateway không truy cập được có thể giữ bản ghi. Bạn cũng có thể tắt thông báo trong hệ thống.",
        ],
      },
      {
        title: "Cập nhật, giao diện và yêu cầu web",
        paragraphs: [
          "Bản ứng dụng bật cập nhật trực tuyến kết nối updates.muqun.dev để kiểm tra và tải cập nhật cùng ghi chú phát hành. Yêu cầu chứa thông tin kỹ thuật như nền tảng, kênh cập nhật, tính tương thích bản dựng và mã phát hành; ghi chú còn dùng ngôn ngữ đã chọn. Mã tương thích mô tả bản dựng ứng dụng, không phải dấu vân tay sinh trắc học. Cloudflare lưu trữ hạ tầng và trang web, có thể xử lý địa chỉ IP và siêu dữ liệu cần cho yêu cầu.",
          "Duyệt hoặc nhập giao diện trực tuyến và tài nguyên từ xa sẽ kết nối muqun.dev, GitHub hoặc nguồn bạn chọn. Các máy chủ nhận địa chỉ được yêu cầu và siêu dữ liệu kết nối thông thường. Tài nguyên tải về được lưu cục bộ. Trang web lưu tùy chọn hiển thị trong bộ nhớ cục bộ của trình duyệt; có thể xóa cùng dữ liệu trang web. Những yêu cầu này tách biệt với kết nối terminal và tác nhân.",
        ],
      },
      {
        title: "Muqun Desktop",
        paragraphs: [
          "Muqun Desktop hoạt động thông qua Gateway trên máy tính của bạn và Gateway của các máy tính bạn ghép nối với nó. Desktop kết nối trực tiếp tới các Gateway này, qua mạng của chính bạn hoặc mạng riêng như Tailscale, không qua máy chủ chuyển tiếp Osuki. Ghép nối gửi tên thiết bị “Muqun Desktop” và mã yêu cầu được tạo trên máy tính của bạn; Gateway trả về token truy cập và, khi có mã hóa truyền tải, một khóa thiết bị. Desktop lưu các thông tin này trong một tệp thuộc thư mục dữ liệu của nó mà chỉ tài khoản người dùng của bạn đọc được. Phiên, lời nhắc, tệp đính kèm, đầu vào và đầu ra terminal, cài đặt tác nhân và kết quả công cụ được truyền giữa Desktop và các Gateway đó giống như với ứng dụng, và tác nhân có thể gửi nội dung tới nhà cung cấp của chúng như mô tả ở trên.",
          "Trên máy tính của bạn, Desktop lưu: tùy chọn của bạn; bố cục cửa sổ, bản nháp tin nhắn, mô hình và thư mục gần đây, phiên đã ghim và danh sách thẻ terminal mà nó đã mở (mã, máy tính, thư mục và tiêu đề của từng thẻ); bản ghi 200 sự kiện ứng dụng gần nhất (thao tác, kết quả, phiên bản và thời gian) cho Cài đặt → Chẩn đoán; và bộ đệm của các ảnh và tệp đã hiển thị, kể cả những tệp lấy từ các máy tính khác của bạn, cùng bản xem trước giao diện. Chúng được giữ tới khi bạn xóa trong Cài đặt → Bộ nhớ hoặc xóa các thư mục của Desktop. Bản thân các terminal và đầu ra của chúng do Gateway lưu giữ, không phải Desktop.",
          "Tệp hoặc ảnh nằm trên một máy tính khác đã ghép nối chỉ được lấy từ Gateway của máy đó khi một phiên tham chiếu tới nó, tối đa 25 MiB. Desktop chỉ hỏi các máy tính mà phiên đã làm việc trên đó, trừ khi bạn chọn tìm trên các máy khác.",
          "Bản thân Desktop kết nối muqun.dev: để kiểm tra kênh phát hành khi khởi động, sáu giờ một lần trong lúc chạy và khi bạn mở Cài đặt → Giới thiệu; để tải xuống bản cập nhật Desktop hoặc Gateway, hoặc tải Gateway khi khởi chạy lần đầu, sau khi bạn chọn làm vậy, đối chiếu từng bản tải với tổng kiểm tra SHA-256 đã công bố; và để liệt kê, xem trước và tải giao diện từ bộ sưu tập giao diện. Các yêu cầu này nêu kênh phát hành hoặc giao diện được yêu cầu, và yêu cầu giao diện kèm phiên bản Desktop. Cloudflare phục vụ các yêu cầu này và xử lý địa chỉ IP cùng siêu dữ liệu yêu cầu. Nhập giao diện từ một liên kết sẽ kết nối tới máy chủ trong liên kết đó. Việc cài môi trường chạy Bun cho plugin sẽ tải nó từ GitHub, và việc cài một plugin sẽ lấy nó từ nguồn bạn chỉ định.",
          "Desktop không có đo từ xa, phân tích hay báo cáo sự cố và không tải lên thông tin chẩn đoán; “Sao chép thông tin chẩn đoán” chỉ đưa chúng vào bộ nhớ tạm của bạn. Thông báo do hệ thống của bạn hiển thị trên cùng máy tính; không dùng dịch vụ đẩy nào.",
          "Nhập giọng nói trong Desktop chỉ ghi âm từ micro khi bạn đọc chính tả và gửi âm thanh trực tiếp tới dịch vụ chuyển giọng nói bạn cấu hình, cùng khóa API của dịch vụ đó. Desktop lưu khóa này trong dịch vụ bí mật của hệ thống trên Linux, còn trên các hệ thống khác, kể cả macOS, thì trong một tệp chỉ tài khoản người dùng của bạn đọc được.",
          "Plugin là chương trình bạn chọn cài. Chúng chạy với quyền của tài khoản người dùng của bạn, và bảng plugin có thể nhận ngôn ngữ, hệ điều hành, phiên bản Desktop, giao diện và thư mục dự án hiện tại của bạn. Bảng Trình duyệt tải các trang bạn mở trong đó, trong một phiên duyệt web riêng tư.",
          "Trên macOS, Desktop chỉ xin dùng micro cho nhập giọng nói. Terminal của Gateway hiển thị là “Muqun Terminal”: macOS hỏi một lần cho mỗi vị trí trước khi một lệnh có thể mở thư mục Tài liệu, Màn hình nền hoặc Tải về của bạn hay một ổ đĩa ngoài, và bạn có thể trả lời trong Cài đặt → Máy tính của Desktop hoặc sau này trong Cài đặt hệ thống → Quyền riêng tư & Bảo mật.",
        ],
      },
      {
        title: "Lưu giữ, xóa và lựa chọn của bạn",
        paragraphs: [
          "Xóa Gateway và máy chủ SSH đã lưu trong ứng dụng, đồng thời xóa cấu hình giọng nói để bỏ các bản ghi kết nối tương ứng. Cài đặt → Bộ nhớ có thể xóa bộ đệm ảnh và bản sao tạm được hỗ trợ, nhưng không xóa mọi dữ liệu, bản ghi tác nhân, thông tin xác thực hay giao diện đã cài. Quản lý giao diện trong thư viện. Tùy chọn và bản ghi cục bộ còn tới khi được đổi hoặc xóa bằng chức năng tương ứng hoặc công cụ quản lý dữ liệu ứng dụng. Không chỉ dựa vào gỡ cài đặt để xóa thông tin xác thực an toàn trên iOS.",
          "Xóa bản ghi, bộ đệm cục bộ hay gỡ Muqun không xóa dữ liệu trên Gateway, tác nhân hoặc nhà cung cấp AI, giọng nói, thông báo. Yêu cầu xóa phiên được hỗ trợ gửi tới Gateway nhưng không bảo đảm xóa dữ liệu tại nhà cung cấp hoặc bản sao lưu. Quản lý tệp từ xa, lịch sử và quyền thiết bị với người vận hành Gateway, yêu cầu nhà cung cấp xóa theo chính sách của họ. Thu hồi token hoặc khóa API tại nơi cấp để vô hiệu hóa. Muqun không ấn định hay bảo đảm thời hạn lưu giữ của các dịch vụ đó.",
        ],
      },
      {
        title: "Hỗ trợ, thay đổi và liên hệ",
        paragraphs: [
          "Khi bạn liên hệ Osuki, chúng tôi dùng thông tin bạn cung cấp để trả lời. Không gửi token, mã nguồn riêng tư hoặc nhật ký chưa che dữ liệu nhạy cảm. Chính sách có thể đổi khi tính năng hoặc dịch vụ thay đổi; ngày sửa nằm ở trên. Về quyền riêng tư, liên hệ:",
        ],
      },
    ],
  },
  th: {
    intro:
      "นโยบายนี้ครอบคลุมแอปมือถือ Muqun, Muqun Desktop และเว็บไซต์ Muqun เชื่อมต่อกับ Gateway ที่คุณดูแลเอง ไม่มีบัญชี Muqun โฆษณา หรือการติดตามเพื่อโฆษณา บริการ AI และเสียงที่เลือกใช้จะประมวลผลข้อมูลตามที่อธิบายด้านล่าง",
    sections: [
      {
        title: "ข้อมูลบนอุปกรณ์",
        paragraphs: [
          "Muqun เก็บชื่อและที่อยู่ Gateway ข้อมูลการจับคู่และข้อมูลรับรอง การเชื่อมต่อ SSH และข้อมูลรับรองที่ตั้งค่าไว้ การตั้งค่าและคำสั่งลัด ข้อมูลเอเจนต์และโครงการ รายการเซสชันและบันทึกงาน ธีม แบบอักษร และไฟล์ที่ดาวน์โหลด เนื้อหาการสนทนาและเทอร์มินัลยังอยู่ในหน่วยความจำระหว่างใช้งาน ไฟล์ รูปภาพ และเสียงที่เลือกอาจมีสำเนาชั่วคราวในอุปกรณ์",
          "ข้อมูลรับรอง Gateway และ SSH เข้ารหัสในที่เก็บข้อมูลรับรองที่ปลอดภัยของระบบปฏิบัติการ การตั้งค่าเสียงรวมถึงคีย์ API ใช้ที่เก็บนี้เช่นกัน โดยบน iOS ใช้ระดับการเข้าถึงเฉพาะอุปกรณ์นี้ การตั้งค่า บันทึก และไฟล์อื่นใช้พื้นที่แอปทั่วไป การสำรองขึ้นอยู่กับระบบปฏิบัติการ จึงไม่ได้รับการป้องกันหรือลบแบบเดียวกับข้อมูลรับรองทั้งหมด",
        ],
      },
      {
        title: "Gateway เอเจนต์ และผู้ให้บริการ AI ของคุณ",
        paragraphs: [
          "การเชื่อมต่อเทอร์มินัลและเอเจนต์ไปยัง Gateway ที่จับคู่ โดยไม่ผ่านเซิร์ฟเวอร์ตัวกลางของ Osuki Gateway รับข้อมูลรับรอง ตัวระบุพื้นที่ทำงานและเซสชัน คำสั่ง พรอมป์ต์ ไฟล์แนบ และเนื้อหาที่จำเป็นต่อการกระทำของคุณ แล้วส่งผลลัพธ์เทอร์มินัล การสนทนา และผลเครื่องมือกลับมา หากใช้ SSH โฮสต์ SSH ที่ตั้งค่าไว้จะจัดการการเชื่อมต่อด้วย",
          "เอเจนต์บนคอมพิวเตอร์อาจส่งพรอมป์ต์ ไฟล์ โค้ด บริบทการสนทนา และผลเครื่องมือไปยังผู้ให้บริการโมเดล AI หรือบริการอื่นที่ตั้งค่าเชื่อมต่อไว้ ผู้รับขึ้นกับการตั้งค่า Gateway และเอเจนต์ ซอฟต์แวร์เอเจนต์ไม่จำเป็นต้องเป็นผู้ให้บริการปลายทาง โปรดอ่านเงื่อนไขความเป็นส่วนตัวและการเก็บข้อมูลก่อนแบ่งปันข้อมูลส่วนตัวหรือความลับ ใช้ HTTPS หรือเครือข่ายส่วนตัวเข้ารหัสที่เชื่อถือได้ เช่น Tailscale เพราะ HTTP เพียงอย่างเดียวไม่เข้ารหัสการรับส่ง",
          "การจับคู่ส่งชื่ออุปกรณ์และตัวระบุการติดตั้งที่สร้างในเครื่องไปยัง Gateway เมื่อเปิดการเข้ารหัสการรับส่ง Gateway คีย์เฉพาะอุปกรณ์จะป้องกันคำขอและคำตอบที่รองรับระหว่างแอปกับ Gateway แต่ Gateway ยังอ่านเนื้อหาได้ ผู้ดูแลปิดการเข้ารหัสได้ และการจับคู่เก่าอาจไม่มี การเข้ารหัสนี้ไม่ครอบคลุมการเชื่อมต่อถัดไปยังบริการ AI หรือเสียง เมื่อจับคู่ด้วยการพิมพ์ที่อยู่ รหัสที่ส่งไม่ได้รับการป้องกันด้วยการเข้ารหัสที่อาศัยรหัสนั้นเอง จึงควรใช้ HTTPS หรือการเชื่อมต่อเข้ารหัสที่เชื่อถือได้ เช่น SSH หรือ Tailscale",
          "หากรองรับ การเปิดรายละเอียดบัญชีเอเจนต์หรือรีเฟรชขีดจำกัดจะขอให้ Gateway อ่านภาพรวมการใช้งานของบัญชีที่ตั้งค่าในคอมพิวเตอร์ แอปแสดงการใช้งาน ขีดจำกัด เวลารีเซ็ต แผนหรือเครดิตที่รายงาน โดยไม่ขอข้อมูลเข้าสู่ระบบผู้ให้บริการสำหรับฟีเจอร์นี้ ข้อมูลเป็นภาพรวมทั้งบัญชีที่ Gateway อาจแคชช่วงสั้น ๆ ไม่ใช่ประวัติเรียกเก็บเงินทั้งหมด",
        ],
      },
      {
        title: "กล้อง รูปภาพ และไฟล์",
        paragraphs: [
          "เมื่อสแกน QR เพื่อจับคู่ ภาพจากกล้องประมวลผลบนอุปกรณ์ ไม่บันทึกหรืออัปโหลด คุณสามารถป้อนที่อยู่ Gateway เองได้",
          "การถ่ายรูปแนบหรือเลือกรูปภาพและไฟล์แตกต่างกัน หลังเลือก Muqun จะเริ่มอัปโหลดไปยัง Gateway ที่เลือกก่อนส่งข้อความ โดยรวมเนื้อหา ชื่อ และประเภทไฟล์ การนำไฟล์แนบออกจากร่างไม่เรียกคืนการอัปโหลดที่ถึง Gateway แล้ว เมื่อส่งข้อความ เอเจนต์จะใช้ไฟล์แนบได้และอาจส่งต่อไปยังผู้ให้บริการที่ตั้งค่าไว้",
          "การดูภาพในบทสนทนาอาจโหลดภาพย่อ ภาพตัวอย่าง หรือภาพต้นฉบับจาก Gateway การเปิดหรือบันทึกอาจดาวน์โหลดต้นฉบับตามที่ Gateway รองรับ และภาพที่เลือกอัปโหลดอาจถูกย่อขนาด ภาพที่แสดงหรือถอดรหัสอาจอยู่ในหน่วยความจำ แคช หรือไฟล์ชั่วคราว การเข้ารหัสการรับส่งจึงไม่ได้แปลว่าไม่มีสำเนาในเครื่อง การบันทึกไปยังรูปภาพ ไฟล์ หรือปลายทางแบ่งปันสร้างสำเนานอกแคชแอป ซึ่งต้องจัดการในปลายทางนั้น",
        ],
      },
      {
        title: "การถอดเสียงที่เลือกใช้",
        paragraphs: [
          "เสียงจะถูกส่งเมื่อคุณตั้งค่าบริการถอดเสียงในการตั้งค่า และเริ่มใช้การป้อนเสียงพร้อมสิทธิ์ไมโครโฟนเท่านั้น ค่าตัวอย่างที่มีให้ชี้ไปยัง OpenAI คุณเลือกบริการอื่นที่เข้ากันได้ได้ โหมดไฟล์ส่งเสียงชั่วคราวตรงไปยังบริการเมื่อบันทึกเสร็จ โหมดเรียลไทม์ส่งเสียงตรงระหว่างบันทึก คำขอรวมโมเดล ภาษา และคีย์ API ตามการตั้งค่า การเชื่อมต่อนี้ไม่ผ่าน Gateway หรือเซิร์ฟเวอร์ตัวกลางของ Osuki",
          "ข้อความที่ได้จะใส่ในร่างให้แก้ไขก่อนคุณส่ง แต่เสียงถูกแบ่งปันกับบริการแล้ว การยกเลิกหยุดการบันทึกและคำขอต่อไป แต่เรียกคืนเสียงที่ส่งไปไม่ได้ Muqun พยายามลบเสียงชั่วคราวเมื่อเสร็จหรือยกเลิก หากการล้างถูกขัดจังหวะอาจเหลือสำเนาในอุปกรณ์ คุณหยุดใช้เสียง ลบการตั้งค่าเสียง หรือถอนสิทธิ์ไมโครโฟนในระบบได้ การเก็บและลบโดยผู้ให้บริการเป็นไปตามเงื่อนไขของบริการนั้น",
        ],
      },
      {
        title: "การล็อกแอป",
        paragraphs: [
          "เมื่อเปิดการล็อกแอป ระบบปฏิบัติการทำการยืนยันด้วยชีวมิติหรือรหัสผ่าน Muqun รับเพียงผลการยืนยัน ไม่รับข้อมูลชีวมิติหรือรหัสผ่าน",
        ],
      },
      {
        title: "การแจ้งเตือนที่เลือกใช้",
        paragraphs: [
          "เมื่อเปิดการแจ้งเตือน Muqun ลงทะเบียนโทเค็น push ของ Expo และส่งไปยัง Gateway พร้อมชื่ออุปกรณ์ แพลตฟอร์ม และภาษา การส่งใช้ Expo และบริการ push ของ Apple หรือ Google ซึ่งประมวลผลโทเค็น เนื้อหา และข้อมูลกำกับการส่ง เนื้อหาที่ Gateway สร้างอาจมีข้อมูลพื้นที่ทำงานหรืองาน การปิดจะพยายามยกเลิกโทเค็นจาก Gateway และยกเลิกการลงทะเบียน push ของแอป หากเข้า Gateway ไม่ได้อาจยังมีบันทึกอยู่ คุณปิดการแจ้งเตือนในการตั้งค่าระบบได้ด้วย",
        ],
      },
      {
        title: "อัปเดต ธีม และคำขอเว็บไซต์",
        paragraphs: [
          "แอปรุ่นที่เปิดการอัปเดตออนไลน์ติดต่อ updates.muqun.dev เพื่อตรวจสอบและดาวน์โหลดอัปเดตกับบันทึกรุ่น คำขอมีข้อมูลทางเทคนิค เช่น แพลตฟอร์ม ช่องทางอัปเดต ความเข้ากันได้ของบิลด์ และตัวระบุรุ่น คำขอบันทึกรุ่นมีภาษาที่เลือกด้วย ตัวระบุความเข้ากันได้อธิบายบิลด์แอป ไม่ใช่ลายนิ้วมือชีวมิติ Cloudflare ให้บริการโครงสร้างพื้นฐานนี้และเว็บไซต์ และอาจประมวลผลที่อยู่ IP และข้อมูลกำกับคำขอที่จำเป็น",
          "การดูหรือนำเข้าธีมออนไลน์และทรัพยากรภายนอกติดต่อ muqun.dev, GitHub หรือแหล่งที่คุณเลือก โฮสต์เหล่านี้ได้รับที่อยู่ที่ขอและข้อมูลกำกับการเชื่อมต่อทั่วไป ไฟล์ดาวน์โหลดเก็บในอุปกรณ์ เว็บไซต์เก็บการตั้งค่ารูปลักษณ์ในพื้นที่เก็บข้อมูลของเบราว์เซอร์ คุณลบได้ด้วยการล้างข้อมูลเว็บไซต์ คำขอเหล่านี้แยกจากการเชื่อมต่อเทอร์มินัลและเอเจนต์",
        ],
      },
      {
        title: "Muqun Desktop",
        paragraphs: [
          "Muqun Desktop ทำงานผ่าน Gateway บนคอมพิวเตอร์ของคุณและ Gateway ของคอมพิวเตอร์ที่คุณจับคู่ไว้กับ Desktop โดยเชื่อมต่อกับ Gateway เหล่านั้นโดยตรงผ่านเครือข่ายของคุณเองหรือเครือข่ายส่วนตัว เช่น Tailscale โดยไม่ผ่านเซิร์ฟเวอร์ตัวกลางของ Osuki การจับคู่ส่งชื่ออุปกรณ์ “Muqun Desktop” และตัวระบุคำขอที่สร้างบนคอมพิวเตอร์ของคุณ Gateway จะส่งโทเค็นการเข้าถึงกลับมา และเมื่อใช้การเข้ารหัสการรับส่งจะส่งคีย์อุปกรณ์มาด้วย Desktop เก็บข้อมูลเหล่านี้ในไฟล์ภายในโฟลเดอร์ข้อมูลของตน ซึ่งมีเพียงบัญชีผู้ใช้ของคุณที่อ่านได้ เซสชัน พรอมป์ต์ ไฟล์แนบ อินพุตและเอาต์พุตของเทอร์มินัล การตั้งค่าเอเจนต์ และผลเครื่องมือส่งผ่านระหว่าง Desktop กับ Gateway เหล่านั้นแบบเดียวกับแอป และเอเจนต์อาจส่งเนื้อหาไปยังผู้ให้บริการของตนตามที่อธิบายข้างต้น",
          "บนคอมพิวเตอร์ของคุณ Desktop เก็บสิ่งต่อไปนี้ ได้แก่ การตั้งค่าของคุณ เลย์เอาต์หน้าต่าง ร่างข้อความ โมเดลและโฟลเดอร์ล่าสุด เซสชันที่ปักหมุด และรายการแท็บเทอร์มินัลที่ Desktop เปิด (ตัวระบุ คอมพิวเตอร์ โฟลเดอร์ และชื่อของแต่ละแท็บ) บันทึกเหตุการณ์แอป 200 รายการล่าสุด (การกระทำ ผลลัพธ์ เวอร์ชัน และเวลา) สำหรับ การตั้งค่า → การวินิจฉัย และแคชของรูปภาพและไฟล์ที่เคยแสดง รวมถึงที่ดึงมาจากคอมพิวเตอร์เครื่องอื่นของคุณ และของภาพตัวอย่างธีม ข้อมูลเหล่านี้คงอยู่จนกว่าคุณจะล้างใน การตั้งค่า → พื้นที่เก็บข้อมูล หรือลบโฟลเดอร์ของ Desktop ตัวเทอร์มินัลเองและเอาต์พุตเก็บโดย Gateway ไม่ใช่ Desktop",
          "ไฟล์หรือรูปภาพที่อยู่บนคอมพิวเตอร์อีกเครื่องที่จับคู่ไว้จะดึงจาก Gateway ของเครื่องนั้นเฉพาะเมื่อเซสชันอ้างถึง โดยมีขนาดไม่เกิน 25 MiB Desktop จะถามเฉพาะคอมพิวเตอร์ที่เซสชันเคยทำงานด้วย เว้นแต่คุณเลือกค้นหาในเครื่องอื่น",
          "Desktop เองติดต่อ muqun.dev เพื่อตรวจสอบช่องทางการเผยแพร่เมื่อเริ่มทำงาน ทุกหกชั่วโมงระหว่างทำงาน และเมื่อคุณเปิด การตั้งค่า → เกี่ยวกับ เพื่อดาวน์โหลดอัปเดต Desktop หรือ Gateway หรือดาวน์โหลด Gateway เมื่อเปิดครั้งแรก หลังจากคุณเลือกให้ทำ โดยตรวจสอบการดาวน์โหลดแต่ละรายการกับ checksum SHA-256 ที่เผยแพร่ไว้ และเพื่อแสดงรายการ ดูตัวอย่าง และดาวน์โหลดธีมจากแกลเลอรีธีม คำขอเหล่านี้ระบุช่องทางการเผยแพร่หรือธีมที่ขอ และคำขอธีมมีเวอร์ชัน Desktop ด้วย Cloudflare ให้บริการคำขอเหล่านี้และประมวลผลที่อยู่ IP และข้อมูลกำกับคำขอ การนำเข้าธีมจากลิงก์จะติดต่อโฮสต์ในลิงก์นั้น การติดตั้งรันไทม์ Bun สำหรับปลั๊กอินจะดาวน์โหลดจาก GitHub และการติดตั้งปลั๊กอินจะดึงจากแหล่งที่คุณระบุ",
          "Desktop ไม่มีเทเลเมทรี การวิเคราะห์ หรือการรายงานข้อขัดข้อง และไม่อัปโหลดข้อมูลการวินิจฉัย “คัดลอกข้อมูลการวินิจฉัย” เพียงนำข้อมูลไปไว้ในคลิปบอร์ดของคุณ การแจ้งเตือนแสดงโดยระบบของคุณบนคอมพิวเตอร์เครื่องเดียวกัน ไม่มีการใช้บริการ push",
          "การป้อนเสียงใน Desktop บันทึกจากไมโครโฟนเฉพาะขณะที่คุณพูดป้อนข้อความ และส่งเสียงตรงไปยังบริการถอดเสียงที่คุณตั้งค่าไว้พร้อมคีย์ API ของบริการนั้น บน Linux Desktop เก็บคีย์นั้นในบริการเก็บความลับของระบบ ส่วนระบบอื่นรวมถึง macOS จะเก็บในไฟล์ที่มีเพียงบัญชีผู้ใช้ของคุณที่อ่านได้",
          "ปลั๊กอินคือโปรแกรมที่คุณเลือกติดตั้ง ปลั๊กอินทำงานด้วยสิทธิ์ของบัญชีผู้ใช้ของคุณ และแผงปลั๊กอินอาจได้รับภาษา ระบบปฏิบัติการ เวอร์ชัน Desktop ธีม และโฟลเดอร์โครงการปัจจุบันของคุณ แผงเบราว์เซอร์โหลดเว็บไซต์ที่คุณเปิดในแผงนั้นภายในเซสชันการท่องเว็บแบบส่วนตัว",
          "บน macOS Desktop ขอใช้ไมโครโฟนเฉพาะสำหรับการป้อนเสียง เทอร์มินัลของ Gateway จะปรากฏเป็น “Muqun Terminal” macOS จะถามหนึ่งครั้งสำหรับแต่ละตำแหน่งก่อนที่คำสั่งจะเปิดโฟลเดอร์เอกสาร เดสก์ท็อป หรือดาวน์โหลดของคุณ หรือดิสก์ภายนอกได้ และคุณตอบได้ที่ การตั้งค่า → คอมพิวเตอร์ ของ Desktop หรือภายหลังที่ การตั้งค่าระบบ → ความเป็นส่วนตัวและความปลอดภัย",
        ],
      },
      {
        title: "การเก็บ การลบ และทางเลือก",
        paragraphs: [
          "นำ Gateway และโฮสต์ SSH ที่บันทึกไว้ออกจากแอป และล้างการตั้งค่าเสียงเพื่อลบระเบียนการเชื่อมต่อที่เกี่ยวข้อง การตั้งค่า → พื้นที่เก็บข้อมูล ล้างแคชรูปภาพและสำเนาชั่วคราวที่รองรับ แต่ไม่ลบข้อมูลแอป บันทึกเอเจนต์ ข้อมูลรับรอง หรือธีมที่ติดตั้งทั้งหมด จัดการธีมได้ในคลังธีม การตั้งค่าและบันทึกในอุปกรณ์คงอยู่จนกว่าจะเปลี่ยนหรือลบด้วยฟีเจอร์นั้นหรือเครื่องมือจัดการข้อมูลแอป อย่าพึ่งการถอนการติดตั้งเพียงอย่างเดียวเพื่อลบข้อมูลรับรองที่ปลอดภัยของ iOS",
          "การลบบันทึกหรือแคชในอุปกรณ์ หรือถอน Muqun ไม่ลบข้อมูลจาก Gateway เอเจนต์ ผู้ให้บริการ AI ถอดเสียง หรือแจ้งเตือน คำขอลบเซสชันที่รองรับส่งไปยัง Gateway แต่ไม่รับประกันว่าข้อมูลที่ผู้ให้บริการหรือสำเนาสำรองถูกลบ จัดการไฟล์ระยะไกล ประวัติ และสิทธิ์อุปกรณ์กับผู้ดูแล Gateway และขอลบตามนโยบายผู้ให้บริการ เพิกถอนโทเค็นหรือคีย์ API ที่ผู้ออกเพื่อให้ใช้ไม่ได้ Muqun ไม่กำหนดหรือรับประกันระยะเก็บข้อมูลของบริการเหล่านั้น",
        ],
      },
      {
        title: "การสนับสนุน การเปลี่ยนแปลง และติดต่อ",
        paragraphs: [
          "หากติดต่อ Osuki เราใช้ข้อมูลที่คุณให้เพื่อตอบกลับ อย่าส่งโทเค็น โค้ดส่วนตัว หรือบันทึกที่ยังไม่ปกปิดความลับ เราอาจปรับนโยบายเมื่อฟีเจอร์หรือบริการเปลี่ยน โดยแสดงวันที่แก้ไขด้านบน หากมีคำถามเรื่องความเป็นส่วนตัว ติดต่อ:",
        ],
      },
    ],
  },
};
