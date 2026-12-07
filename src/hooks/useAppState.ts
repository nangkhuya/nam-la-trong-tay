import { useEffect, useState } from 'react';
import { DEFAULT_TEACHER_TEACHINGS } from '../data/teacherTeachings';
import type { CapacityLevel, JournalEntry, NotebookConfig, TeacherTeaching, UserProgress } from '../types/dharma';

const STORAGE_KEY = 'nam_la_trong_tay_v1';

const DEFAULT_PROGRESS: UserProgress = {
  capacityLevel: 'so-co',
  completedLessonIds: [],
  currentDay: 1,
  streakDays: 1,
  lastActiveDate: null,
  journalEntries: [
    {
      id: 'sample-1',
      dateISO: new Date().toISOString().slice(0, 10),
      lessonId: 'simsapa',
      lessonTitle: 'Kinh Rừng Sīsapā (Siṃsapā) — Nắm Lá Trong Tay',
      learnedNote: 'Học Pháp cốt để bớt khổ ngay hôm nay, không cần ôm đồm quá nhiều chữ nghĩa.',
      appliedNote: 'Khi sắp tranh luận với đồng nghiệp, mình đã dừng lại 3 giây và giữ hòa khí.',
      mood: 'An lạc',
    },
  ],
  completedQuizIds: [],
  quizScores: {},
  fontSize: 'md',
  darkMode: false,
  geminiApiKey: '',
  customTeacherTeachings: [],
  removedTeacherTeachingIds: [],
  ownerPin: '2026',
  notebookConfig: {
    enabled: true,
    activeNotebookId: 'nb-default-1',
    defaultResponseLength: 'vua',
    defaultInstruction:
      'Đóng vai vị Thầy từ bi, trí tuệ trong app Nắm Lá Trong Tay: giải thích rõ ràng, gần gũi, dễ ứng dụng vào đời sống hằng ngày và nhắc tránh hiểu lầm tu tập sai.',
    notebooks: [
      {
        id: 'nb-default-1',
        name: 'Nắm Lá Trong Tay — Gemini Notebook',
        notebookUrl: 'https://notebook.google.com/notebook/f1aa0418-6798-4057-8847-3cdd46cc004a?pli=1&authuser=2',
        webhookEndpoint: import.meta.env.VITE_NOTEBOOK_BRIDGE_URL || '',
        groundedContext: '',
      },
    ],
  },
};

export function useAppState() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const merged = { ...DEFAULT_PROGRESS, ...parsed };
        // Migrate legacy single-notebook shape to notebooks[] array
        if (parsed.notebookConfig && !Array.isArray(parsed.notebookConfig.notebooks)) {
          const legacy = parsed.notebookConfig;
          merged.notebookConfig = {
            ...DEFAULT_PROGRESS.notebookConfig!,
            enabled: Boolean(legacy.enabled),
            notebooks: [
              {
                id: 'nb-default-1',
                name: legacy.notebookName || DEFAULT_PROGRESS.notebookConfig!.notebooks[0].name,
                notebookUrl: legacy.notebookUrl || DEFAULT_PROGRESS.notebookConfig!.notebooks[0].notebookUrl,
                webhookEndpoint: legacy.webhookEndpoint || '',
                groundedContext: legacy.groundedContext || '',
              },
            ],
          };
        }
        return merged;
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PROGRESS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.darkMode]);

  const setCapacityLevel = (level: CapacityLevel) => {
    setProgress((prev) => ({ ...prev, capacityLevel: level }));
  };

  const toggleDarkMode = () => {
    setProgress((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const setFontSize = (fontSize: 'sm' | 'md' | 'lg') => {
    setProgress((prev) => ({ ...prev, fontSize }));
  };

  const setGeminiApiKey = (geminiApiKey: string) => {
    setProgress((prev) => ({ ...prev, geminiApiKey }));
  };

  const completeLessonAndLog = (
    lessonId: string,
    lessonTitle: string,
    learnedNote: string,
    appliedNote: string,
    mood: JournalEntry['mood']
  ) => {
    const today = new Date().toISOString().slice(0, 10);
    setProgress((prev) => {
      const completedSet = new Set(prev.completedLessonIds);
      completedSet.add(lessonId);

      let newStreak = prev.streakDays;
      if (prev.lastActiveDate && prev.lastActiveDate !== today) {
        const prevTime = new Date(prev.lastActiveDate).getTime();
        const todayTime = new Date(today).getTime();
        const diffDays = Math.round((todayTime - prevTime) / (1000 * 60 * 60 * 24));
        newStreak = diffDays === 1 ? prev.streakDays + 1 : 1;
      }

      const newEntry: JournalEntry = {
        id: `j-${Date.now()}`,
        dateISO: today,
        lessonId,
        lessonTitle,
        learnedNote: learnedNote.trim() || `Đã hoàn thành bài: ${lessonTitle}`,
        appliedNote: appliedNote.trim() || 'Đã thực tập bài tập chánh niệm cuối bài.',
        mood,
      };

      return {
        ...prev,
        completedLessonIds: Array.from(completedSet),
        currentDay: Math.min(12, completedSet.size + 1),
        streakDays: newStreak,
        lastActiveDate: today,
        journalEntries: [newEntry, ...prev.journalEntries],
      };
    });
  };

  const addJournalEntry = (entry: Omit<JournalEntry, 'id' | 'dateISO'>) => {
    const today = new Date().toISOString().slice(0, 10);
    setProgress((prev) => ({
      ...prev,
      journalEntries: [
        {
          ...entry,
          id: `j-${Date.now()}`,
          dateISO: today,
        },
        ...prev.journalEntries,
      ],
    }));
  };

  const saveQuizScore = (quizKey: string, score: number, total: number) => {
    const today = new Date().toISOString().slice(0, 10);
    setProgress((prev) => ({
      ...prev,
      quizScores: {
        ...prev.quizScores,
        [quizKey]: { score, total, dateISO: today },
      },
    }));
  };

  const allTeacherTeachings: TeacherTeaching[] = [
    ...DEFAULT_TEACHER_TEACHINGS.filter(
      (t) => !(progress.removedTeacherTeachingIds || []).includes(t.id)
    ),
    ...(progress.customTeacherTeachings || []),
  ];

  const addTeacherTeaching = (item: Omit<TeacherTeaching, 'id'>) => {
    const newItem: TeacherTeaching = {
      ...item,
      id: `tt-custom-${Date.now()}`,
    };
    setProgress((prev) => ({
      ...prev,
      customTeacherTeachings: [newItem, ...(prev.customTeacherTeachings || [])],
    }));
  };

  const removeTeacherTeaching = (id: string) => {
    setProgress((prev) => {
      const isDefault = DEFAULT_TEACHER_TEACHINGS.some((d) => d.id === id);
      return {
        ...prev,
        customTeacherTeachings: (prev.customTeacherTeachings || []).filter((t) => t.id !== id),
        removedTeacherTeachingIds: isDefault
          ? Array.from(new Set([...(prev.removedTeacherTeachingIds || []), id]))
          : prev.removedTeacherTeachingIds || [],
      };
    });
  };

  const setOwnerPin = (ownerPin: string) => {
    setProgress((prev) => ({ ...prev, ownerPin }));
  };

  const setNotebookConfig = (notebookConfig: NotebookConfig) => {
    setProgress((prev) => ({ ...prev, notebookConfig }));
  };

  const setActiveNotebookId = (activeNotebookId: string) => {
    setProgress((prev) => ({
      ...prev,
      notebookConfig: prev.notebookConfig
        ? { ...prev.notebookConfig, activeNotebookId }
        : DEFAULT_PROGRESS.notebookConfig,
    }));
  };

  return {
    progress,
    allTeacherTeachings,
    setCapacityLevel,
    toggleDarkMode,
    setFontSize,
    setGeminiApiKey,
    completeLessonAndLog,
    addJournalEntry,
    saveQuizScore,
    addTeacherTeaching,
    removeTeacherTeaching,
    setOwnerPin,
    setNotebookConfig,
    setActiveNotebookId,
  };
}
