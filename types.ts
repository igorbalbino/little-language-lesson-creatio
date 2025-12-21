
export type AppLanguage = 'pt-BR' | 'en-US' | 'ja-JP' | 'el-GR' | 'it-IT' | 'zh-CN' | 'es-PY';

export interface TranslationStrings {
  appName: string;
  shortLessons: string;
  shortConversations: string;
  selectTargetLanguage: string;
  selectTheme: string;
  generate: string;
  loading: string;
  footerText: string; // "Um oferecimento" or "Presented by"
  themePlaceholder: string;
  keyWords: string;
  examples: string;
  dialogue: string;
  back: string;
  homeTitle: string;
  homeSubtitle: string;
  error: string;
}

export interface LessonWord {
  word: string;
  meaning: string;
  examples: string[];
}

export interface LessonData {
  title: string;
  intro: string;
  words: LessonWord[];
}

export interface ConversationTurn {
  speaker: string;
  text: string;
}

export interface ConversationData {
  title: string;
  keywords: { word: string; meaning: string }[];
  dialogue: ConversationTurn[];
}
