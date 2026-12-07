import { useEffect, useState } from 'react';
import type { CapacityLevel, JournalEntry, UserProgress } from '../types/dharma';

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
};

export function useAppState() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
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

  return {
    progress,
    setCapacityLevel,
    toggleDarkMode,
    setFontSize,
    setGeminiApiKey,
    completeLessonAndLog,
    addJournalEntry,
    saveQuizScore,
  };
}
