import type { SiteLocale } from "@/lib/locales";

/** Session-first copy; installation details belong in the guide. */
export const sessionHome: Record<
  SiteLocale,
  { intro: string; heading: string; eyebrow: string }
> = {
  en: {
    intro:
      "A place for your coding agents. Follow the conversation, review their work and make the next decision — from your desktop or your phone.",
    heading: "Every conversation. Every next step.",
    eyebrow: "YOUR AGENTS. WITH YOU.",
  },
  "zh-CN": {
    intro:
      "为你的编程助手，准备一个专属工作空间。跟进对话、查看改动、确认下一步。坐在电脑前，或拿起手机，都能继续。",
    heading: "每一段对话，都通向下一步。",
    eyebrow: "你的助手，随身同行。",
  },
  "zh-TW": {
    intro:
      "為你的程式助手，準備一個專屬工作空間。跟進對話、查看變更、確認下一步。坐在電腦前，或拿起手機，都能繼續。",
    heading: "每一段對話，都通向下一步。",
    eyebrow: "你的助手，隨身同行。",
  },
  ja: {
    intro:
      "コーディングエージェントのためのワークスペース。会話を追い、変更を確認し、次の判断へ。デスクトップでも、スマートフォンでも。",
    heading: "会話の続きも、その次の一歩も。",
    eyebrow: "エージェントと、いつでも。",
  },
  ko: {
    intro:
      "코딩 에이전트를 위한 작업 공간. 대화를 따라가고, 변경 사항을 검토하고, 다음 단계를 결정하세요. 데스크톱에서도 휴대폰에서도.",
    heading: "모든 대화, 그다음 단계까지.",
    eyebrow: "어디서나 에이전트와 함께.",
  },
  de: {
    intro:
      "Ein Arbeitsplatz für deine Coding-Agenten. Gespräche verfolgen, Änderungen prüfen und den nächsten Schritt entscheiden — am Desktop oder auf dem Smartphone.",
    heading: "Jedes Gespräch. Jeder nächste Schritt.",
    eyebrow: "DEINE AGENTEN. BEI DIR.",
  },
  fr: {
    intro:
      "Un espace pour vos agents de code. Suivez les échanges, examinez leur travail et décidez de la suite, sur ordinateur ou sur téléphone.",
    heading: "Chaque échange. Chaque étape.",
    eyebrow: "VOS AGENTS, AVEC VOUS.",
  },
  es: {
    intro:
      "Un espacio para tus agentes de programación. Sigue las conversaciones, revisa su trabajo y decide el siguiente paso, desde tu ordenador o tu móvil.",
    heading: "Cada conversación. Cada paso.",
    eyebrow: "TUS AGENTES, CONTIGO.",
  },
  pt: {
    intro:
      "Um espaço para os seus agentes de programação. Acompanhe as conversas, reveja o trabalho e decida o próximo passo, no computador ou no telemóvel.",
    heading: "Cada conversa. Cada próximo passo.",
    eyebrow: "OS SEUS AGENTES, CONSIGO.",
  },
  ru: {
    intro:
      "Рабочее пространство для ваших агентов программирования. Следите за диалогом, проверяйте изменения и решайте, что дальше — с компьютера или телефона.",
    heading: "Каждый диалог. Каждый следующий шаг.",
    eyebrow: "ВАШИ АГЕНТЫ РЯДОМ.",
  },
  th: {
    intro:
      "พื้นที่ทำงานสำหรับผู้ช่วยเขียนโค้ด ติดตามบทสนทนา ตรวจสอบงาน และตัดสินใจขั้นตอนต่อไป จากคอมพิวเตอร์หรือโทรศัพท์ของคุณ",
    heading: "ทุกบทสนทนา ทุกขั้นตอนต่อไป",
    eyebrow: "ผู้ช่วยของคุณ อยู่กับคุณ",
  },
  vi: {
    intro:
      "Không gian làm việc cho trợ lý lập trình của bạn. Theo dõi hội thoại, xem lại thay đổi và quyết định bước tiếp theo — trên máy tính hoặc điện thoại.",
    heading: "Mỗi cuộc trò chuyện. Mỗi bước tiếp theo.",
    eyebrow: "TRỢ LÝ LUÔN BÊN BẠN.",
  },
};
