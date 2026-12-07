export type CapacityLevel = 'so-co' | 'trung-cap' | 'nang-cao';

export type SutraTopic =
  | 'tam-an'
  | 'chuyen-hoa'
  | 'quan-he'
  | 'vo-thuong'
  | 'tri-tue'
  | 'dao-duc';

export type LengthLabel = 'Ngắn' | 'Vừa' | 'Dài';

export interface Stage {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
}

export interface MisconceptionItem {
  wrongThought: string;
  wrongPractice: string;
  rightUnderstanding: string;
}

export interface PracticeTask {
  title: string;
  duration: string;
  steps: string[];
}

export interface SutraLesson {
  id: string;
  dayNumber: number;
  stageId: number;
  topic: SutraTopic;
  lengthLabel: LengthLabel;
  durationByLevel: Record<CapacityLevel, number>;
  title: string;
  source: string;
  originalExcerpt: string;
  conciseSummary: string[];
  teacherExplanation: Record<CapacityLevel, string>;
  dailyApplication: string[];
  misconceptions: MisconceptionItem[];
  practiceTask: PracticeTask;
  keyTermIds: string[];
}

export interface DictionaryTerm {
  id: string;
  term: string;
  paliOrSanskrit?: string;
  category: 'Nền tảng' | 'Tâm lý học' | 'Thiền tập' | 'Nhân quả & Duyên khởi';
  shortMeaning: string;
  detailedMeaning: string;
  lifeExample: string;
  commonMisconception: string;
}

export interface QuizQuestion {
  id: string;
  period: 'weekly' | 'monthly';
  relatedLessonId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface JournalEntry {
  id: string;
  dateISO: string;
  lessonId?: string;
  lessonTitle?: string;
  learnedNote: string;
  appliedNote: string;
  mood: 'An lạc' | 'Bình tĩnh' | 'Đang quán chiếu' | 'Cần thực tập thêm';
}

export interface SituationAdvice {
  id: string;
  title: string;
  keywords: string[];
  psychologicalRoot: string;
  coreConcepts: { termId: string; label: string; why: string }[];
  immediateSteps: string[];
  misconceptionWarning: string;
  relatedLessonId: string;
}

export interface TeacherTeaching {
  id: string;
  lessonId: string;
  teacherName: string;
  title: string;
  level: CapacityLevel | 'all';
  summary: string;
  linkUrl?: string;
  linkLabel?: string;
  documentName?: string;
  documentContent?: string;
}

export type NotebookResponseLength = 'ngan' | 'vua' | 'chi-tiet';

export interface NotebookItem {
  id: string;
  name: string;
  notebookUrl: string;
  webhookEndpoint?: string;
  groundedContext?: string;
  responseLength?: NotebookResponseLength;
  instruction?: string;
}

export interface NotebookConfig {
  enabled: boolean;
  activeNotebookId: string;
  notebooks: NotebookItem[];
  defaultResponseLength: NotebookResponseLength;
  defaultInstruction: string;
}

export interface UserProgress {
  capacityLevel: CapacityLevel;
  completedLessonIds: string[];
  currentDay: number;
  streakDays: number;
  lastActiveDate: string | null;
  journalEntries: JournalEntry[];
  completedQuizIds: string[];
  quizScores: Record<string, { score: number; total: number; dateISO: string }>;
  fontSize: 'sm' | 'md' | 'lg';
  darkMode: boolean;
  geminiApiKey?: string;
  customTeacherTeachings?: TeacherTeaching[];
  removedTeacherTeachingIds?: string[];
  ownerPin?: string;
  notebookConfig?: NotebookConfig;
}
