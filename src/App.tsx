import { BookMarked, BookOpen, Compass, Leaf, MessageCircleHeart, Moon, NotebookPen, Sun } from 'lucide-react';
import { useState } from 'react';
import { AdvisorTab } from './components/AdvisorTab';
import { DictionaryTab } from './components/DictionaryTab';
import { LessonDetailView } from './components/LessonDetailView';
import { PracticeTab } from './components/PracticeTab';
import { PwaUpdateToast } from './components/PwaUpdateToast';
import { SutrasTab } from './components/SutrasTab';
import { TermModal } from './components/TermModal';
import { TodayTab } from './components/TodayTab';
import { useAppState } from './hooks/useAppState';
import type { DictionaryTerm, SutraLesson } from './types/dharma';

type TabId = 'today' | 'sutras' | 'advisor' | 'dictionary' | 'practice';

const NAV_ITEMS: { id: TabId; label: string; icon: typeof Compass }[] = [
  { id: 'today', label: 'Hôm Nay', icon: Compass },
  { id: 'sutras', label: 'Kinh Điển', icon: BookOpen },
  { id: 'advisor', label: 'Hỏi Thầy', icon: MessageCircleHeart },
  { id: 'dictionary', label: 'Từ Điển', icon: BookMarked },
  { id: 'practice', label: 'Tu Học', icon: NotebookPen },
];

export function App() {
  const {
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
    setNotebookConfig,
    setActiveNotebookId,
  } = useAppState();

  const [activeTab, setActiveTab] = useState<TabId>('today');
  const [selectedLesson, setSelectedLesson] = useState<SutraLesson | null>(null);
  const [selectedTerm, setSelectedTerm] = useState<DictionaryTerm | null>(null);

  const handleOpenLesson = (lesson: SutraLesson) => {
    setSelectedLesson(lesson);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchTab = (tab: TabId) => {
    setSelectedLesson(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Desktop & iPad Landscape Sidebar */}
      <aside
        className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 border-r p-5 justify-between"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div>
          <div className="flex items-center gap-2.5 mb-8 px-2">
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center"
              style={{ backgroundColor: 'var(--accent-leaf)', color: '#ffffff' }}
            >
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-base font-serif-sutra leading-tight">Nắm Lá Trong Tay</h1>
              <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                Học &amp; Thực Hành Pháp
              </p>
            </div>
          </div>

          <nav className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id && !selectedLesson;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSwitchTab(item.id)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold cursor-pointer transition"
                  style={{
                    backgroundColor: active ? 'var(--accent-leaf-soft)' : 'transparent',
                    color: active ? 'var(--accent-leaf)' : 'var(--text-secondary)',
                  }}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <button
          onClick={toggleDarkMode}
          className="flex items-center justify-between px-4 py-3 rounded-2xl border text-xs font-semibold cursor-pointer"
          style={{
            backgroundColor: 'var(--bg-card-muted)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <span>{progress.darkMode ? 'Chế độ Sáng' : 'Chế độ Đêm'}</span>
          {progress.darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </aside>

      {/* Mobile & iPad Top Header */}
      <header
        className="lg:hidden sticky top-0 z-30 border-b px-4 py-3 flex items-center justify-between backdrop-blur-md"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--bg-primary) 88%, transparent)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: 'var(--accent-leaf)', color: '#ffffff' }}
          >
            <Leaf className="w-4 h-4" />
          </div>
          <span className="font-bold text-base font-serif-sutra">Nắm Lá Trong Tay</span>
        </div>

        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-full border cursor-pointer"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
          aria-label="Đổi giao diện sáng tối"
        >
          {progress.darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 lg:pl-64 pb-24 lg:pb-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-5">
          {selectedLesson ? (
            <LessonDetailView
              lesson={selectedLesson}
              capacityLevel={progress.capacityLevel}
              fontSize={progress.fontSize}
              isCompleted={progress.completedLessonIds.includes(selectedLesson.id)}
              teacherTeachings={allTeacherTeachings.filter((t) => t.lessonId === selectedLesson.id)}
              onBack={() => setSelectedLesson(null)}
              onSelectTerm={setSelectedTerm}
              onCompleteLesson={completeLessonAndLog}
            />
          ) : (
            <>
              {activeTab === 'today' && (
                <TodayTab
                  progress={progress}
                  onSelectCapacity={setCapacityLevel}
                  onOpenLesson={handleOpenLesson}
                  onGoToAdvisor={() => handleSwitchTab('advisor')}
                />
              )}
              {activeTab === 'sutras' && (
                <SutrasTab
                  capacityLevel={progress.capacityLevel}
                  completedIds={progress.completedLessonIds}
                  onOpenLesson={handleOpenLesson}
                />
              )}
              {activeTab === 'advisor' && (
                <AdvisorTab
                  geminiApiKey={progress.geminiApiKey}
                  notebookConfig={progress.notebookConfig}
                  onSelectActiveNotebook={setActiveNotebookId}
                  onSelectTerm={setSelectedTerm}
                  onOpenLesson={handleOpenLesson}
                />
              )}
              {activeTab === 'dictionary' && (
                <DictionaryTab
                  completedLessonIds={progress.completedLessonIds}
                  onSelectTerm={setSelectedTerm}
                  onOpenLesson={handleOpenLesson}
                />
              )}
              {activeTab === 'practice' && (
                <PracticeTab
                  progress={progress}
                  allTeacherTeachings={allTeacherTeachings}
                  onAddJournal={addJournalEntry}
                  onSaveQuizScore={saveQuizScore}
                  onToggleDarkMode={toggleDarkMode}
                  onSetFontSize={setFontSize}
                  onSetGeminiApiKey={setGeminiApiKey}
                  onAddTeacherTeaching={addTeacherTeaching}
                  onRemoveTeacherTeaching={removeTeacherTeaching}
                  onSetNotebookConfig={setNotebookConfig}
                />
              )}
            </>
          )}
        </div>
      </main>

      {/* Mobile & iPad Bottom Tab Bar */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t pb-safe backdrop-blur-md"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--bg-card) 92%, transparent)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="grid grid-cols-5 max-w-xl mx-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSwitchTab(item.id)}
                className="flex flex-col items-center justify-center py-2.5 gap-1 cursor-pointer"
                style={{
                  color: active ? 'var(--accent-leaf)' : 'var(--text-muted)',
                }}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-semibold">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Quick Term Lookup Modal */}
      <TermModal term={selectedTerm} onClose={() => setSelectedTerm(null)} />
      <PwaUpdateToast />
    </div>
  );
}

export default App;
