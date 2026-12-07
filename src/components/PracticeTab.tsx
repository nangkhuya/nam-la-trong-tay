import {
  Award,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  KeyRound,
  Lock,
  Moon,
  NotebookPen,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sun,
  Trash2,
  Upload,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { SUTRA_LESSONS } from '../data/lessons';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import type { CapacityLevel, JournalEntry, TeacherTeaching, UserProgress } from '../types/dharma';

interface PracticeTabProps {
  progress: UserProgress;
  allTeacherTeachings: TeacherTeaching[];
  onAddJournal: (entry: Omit<JournalEntry, 'id' | 'dateISO'>) => void;
  onSaveQuizScore: (quizKey: string, score: number, total: number) => void;
  onToggleDarkMode: () => void;
  onSetFontSize: (size: 'sm' | 'md' | 'lg') => void;
  onSetGeminiApiKey: (key: string) => void;
  onAddTeacherTeaching: (item: Omit<TeacherTeaching, 'id'>) => void;
  onRemoveTeacherTeaching: (id: string) => void;
  onSetNotebookConfig: (cfg: NonNullable<UserProgress['notebookConfig']>) => void;
}

export function PracticeTab({
  progress,
  allTeacherTeachings,
  onAddJournal,
  onSaveQuizScore,
  onToggleDarkMode,
  onSetFontSize,
  onSetGeminiApiKey,
  onAddTeacherTeaching,
  onRemoveTeacherTeaching,
  onSetNotebookConfig,
}: PracticeTabProps) {
  const [subTab, setSubTab] = useState<'journal' | 'quiz' | 'settings'>('journal');

  // Owner Admin state (locked by PIN so regular users only read)
  const [pinInput, setPinInput] = useState('');
  const [isOwnerUnlocked, setIsOwnerUnlocked] = useState(false);
  const [pinError, setPinError] = useState(false);
  const [ttLessonId, setTtLessonId] = useState(SUTRA_LESSONS[0].id);
  const [ttTeacherName, setTtTeacherName] = useState('');
  const [ttTitle, setTtTitle] = useState('');
  const [ttLevel, setTtLevel] = useState<CapacityLevel | 'all'>('all');
  const [ttSummary, setTtSummary] = useState('');
  const [ttLinkUrl, setTtLinkUrl] = useState('');
  const [ttLinkLabel, setTtLinkLabel] = useState('');
  const [ttDocName, setTtDocName] = useState('');
  const [ttDocContent, setTtDocContent] = useState('');
  const [copiedExport, setCopiedExport] = useState(false);

  // Journal form state
  const [showForm, setShowForm] = useState(false);
  const [learnedNote, setLearnedNote] = useState('');
  const [appliedNote, setAppliedNote] = useState('');
  const [mood, setMood] = useState<JournalEntry['mood']>('An lạc');

  // Quiz state
  const [quizPeriod, setQuizPeriod] = useState<'weekly' | 'monthly' | null>(null);
  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const activeQuestions = quizPeriod ? QUIZ_QUESTIONS.filter((q) => q.period === quizPeriod) : [];
  const currentQ = activeQuestions[qIndex];

  const startQuiz = (period: 'weekly' | 'monthly') => {
    setQuizPeriod(period);
    setQIndex(0);
    setSelectedOption(null);
    setScore(0);
    setQuizFinished(false);
  };

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === currentQ.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNextQuestion = () => {
    if (qIndex + 1 < activeQuestions.length) {
      setQIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      setQuizFinished(true);
      if (quizPeriod) {
        onSaveQuizScore(quizPeriod, score, activeQuestions.length);
      }
    }
  };

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!learnedNote.trim() && !appliedNote.trim()) return;
    onAddJournal({
      learnedNote: learnedNote.trim() || 'Ghi chép thực hành trong ngày',
      appliedNote: appliedNote.trim() || 'Giữ chánh niệm trong sinh hoạt',
      mood,
    });
    setLearnedNote('');
    setAppliedNote('');
    setShowForm(false);
  };

  return (
    <div className="space-y-5 pb-8">
      <div>
        <h2 className="text-2xl font-bold font-serif-sutra">Nhật Ký Tu Học &amp; Trắc Nghiệm</h2>
        <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
          Lưu lại điều học &amp; vận dụng mỗi ngày, và ôn tập củng cố kiến thức qua bài trắc nghiệm Tuần / Tháng.
        </p>
      </div>

      {/* Sub-navigation */}
      <div
        className="grid grid-cols-3 p-1 rounded-2xl border"
        style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
      >
        <button
          onClick={() => setSubTab('journal')}
          className="py-2 px-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
          style={{
            backgroundColor: subTab === 'journal' ? 'var(--bg-card)' : 'transparent',
            color: subTab === 'journal' ? 'var(--accent-leaf)' : 'var(--text-muted)',
          }}
        >
          <NotebookPen className="w-4 h-4" />
          <span>Nhật Ký</span>
        </button>
        <button
          onClick={() => setSubTab('quiz')}
          className="py-2 px-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
          style={{
            backgroundColor: subTab === 'quiz' ? 'var(--bg-card)' : 'transparent',
            color: subTab === 'quiz' ? 'var(--accent-saffron)' : 'var(--text-muted)',
          }}
        >
          <ClipboardCheck className="w-4 h-4" />
          <span>Trắc Nghiệm</span>
        </button>
        <button
          onClick={() => setSubTab('settings')}
          className="py-2 px-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
          style={{
            backgroundColor: subTab === 'settings' ? 'var(--bg-card)' : 'transparent',
            color: subTab === 'settings' ? 'var(--text-primary)' : 'var(--text-muted)',
          }}
        >
          <Sun className="w-4 h-4" />
          <span>Cài Đặt</span>
        </button>
      </div>

      {/* JOURNAL TAB */}
      {subTab === 'journal' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>
              {progress.journalEntries.length} ghi chép thực hành
            </span>
            <button
              onClick={() => setShowForm((v) => !v)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white cursor-pointer"
              style={{ backgroundColor: 'var(--accent-leaf)' }}
            >
              <Plus className="w-4 h-4" />
              <span>Ghi nhật ký hôm nay</span>
            </button>
          </div>

          {showForm && (
            <form
              onSubmit={handleAddEntry}
              className="rounded-3xl p-5 border space-y-3"
              style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
            >
              <textarea
                rows={2}
                value={learnedNote}
                onChange={(e) => setLearnedNote(e.target.value)}
                placeholder="Hôm nay mình học được điều gì?"
                className="w-full rounded-2xl p-3 text-sm border outline-none resize-none"
                style={{ backgroundColor: 'var(--bg-card-muted)', borderColor: 'var(--border-subtle)' }}
              />
              <textarea
                rows={2}
                value={appliedNote}
                onChange={(e) => setAppliedNote(e.target.value)}
                placeholder="Mình đã vận dụng vào tình huống thực tế nào?"
                className="w-full rounded-2xl p-3 text-sm border outline-none resize-none"
                style={{ backgroundColor: 'var(--bg-card-muted)', borderColor: 'var(--border-subtle)' }}
              />
              <div className="flex flex-wrap gap-2">
                {(['An lạc', 'Bình tĩnh', 'Đang quán chiếu', 'Cần thực tập thêm'] as JournalEntry['mood'][]).map(
                  (m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMood(m)}
                      className="text-xs px-3 py-1.5 rounded-full border cursor-pointer"
                      style={{
                        backgroundColor: mood === m ? 'var(--accent-saffron)' : 'var(--bg-secondary)',
                        borderColor: 'var(--border-subtle)',
                        color: mood === m ? '#ffffff' : 'var(--text-secondary)',
                      }}
                    >
                      {m}
                    </button>
                  )
                )}
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold border cursor-pointer"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer"
                  style={{ backgroundColor: 'var(--accent-leaf)' }}
                >
                  Lưu lại
                </button>
              </div>
            </form>
          )}

          <div className="space-y-3">
            {progress.journalEntries.map((entry) => (
              <div
                key={entry.id}
                className="rounded-3xl p-5 border space-y-2"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                    <CalendarDays className="w-3.5 h-3.5" /> {entry.dateISO}
                  </span>
                  <span
                    className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                    style={{ backgroundColor: 'var(--accent-saffron-soft)', color: 'var(--accent-saffron)' }}
                  >
                    {entry.mood}
                  </span>
                </div>
                {entry.lessonTitle && (
                  <p className="text-xs font-semibold" style={{ color: 'var(--accent-leaf)' }}>
                    Bài kinh: {entry.lessonTitle}
                  </p>
                )}
                <p className="text-sm">
                  <strong>Điều học: </strong>
                  <span style={{ color: 'var(--text-secondary)' }}>{entry.learnedNote}</span>
                </p>
                <p className="text-sm">
                  <strong>Vận dụng: </strong>
                  <span style={{ color: 'var(--text-secondary)' }}>{entry.appliedNote}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* QUIZ TAB */}
      {subTab === 'quiz' && (
        <div className="space-y-4">
          {!quizPeriod ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className="rounded-3xl p-5 border space-y-3"
                style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-bold px-3 py-1 rounded-full"
                    style={{ backgroundColor: 'var(--accent-leaf-soft)', color: 'var(--accent-leaf)' }}
                  >
                    Ôn Tập Tuần
                  </span>
                  {progress.quizScores.weekly && (
                    <span className="text-xs font-semibold" style={{ color: 'var(--accent-leaf)' }}>
                      Điểm gần nhất: {progress.quizScores.weekly.score}/{progress.quizScores.weekly.total}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold font-serif-sutra">Trắc Nghiệm Củng Cố Tuần 1</h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  5 câu hỏi ôn lại Kinh Rừng Sīsapā (Siṃsapā), Tứ Diệu Đế, Quán Niệm Hơi Thở, Hai Mũi Tên và đối trị cơn giận.
                </p>
                <button
                  onClick={() => startQuiz('weekly')}
                  className="w-full py-3 rounded-2xl text-sm font-semibold text-white cursor-pointer"
                  style={{ backgroundColor: 'var(--accent-leaf)' }}
                >
                  Làm Bài Ôn Tập Tuần
                </button>
              </div>

              <div
                className="rounded-3xl p-5 border space-y-3"
                style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-bold px-3 py-1 rounded-full"
                    style={{ backgroundColor: 'var(--accent-saffron-soft)', color: 'var(--accent-saffron)' }}
                  >
                    Tổng Hợp Tháng
                  </span>
                  {progress.quizScores.monthly && (
                    <span className="text-xs font-semibold" style={{ color: 'var(--accent-saffron)' }}>
                      Điểm gần nhất: {progress.quizScores.monthly.score}/{progress.quizScores.monthly.total}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold font-serif-sutra">Trắc Nghiệm Ứng Dụng Tháng</h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  5 tình huống thực tế kiểm tra khả năng phân biệt Chánh kiến với hiểu lầm sai lệch (Duyên khởi, Vô ngã, Kinh Kim Cang).
                </p>
                <button
                  onClick={() => startQuiz('monthly')}
                  className="w-full py-3 rounded-2xl text-sm font-semibold text-white cursor-pointer"
                  style={{ backgroundColor: 'var(--accent-saffron)' }}
                >
                  Làm Bài Tổng Hợp Tháng
                </button>
              </div>
            </div>
          ) : quizFinished ? (
            <div
              className="rounded-3xl p-6 border text-center space-y-4"
              style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
            >
              <Award className="w-12 h-12 mx-auto" style={{ color: 'var(--accent-saffron)' }} />
              <h3 className="text-xl font-bold font-serif-sutra">
                Hoàn thành bài ôn tập! ({score}/{activeQuestions.length} câu đúng)
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                {score === activeQuestions.length
                  ? 'Tuyệt vời! Con đã nắm rất vững chánh kiến và cách ứng dụng vào đời sống.'
                  : 'Rất tốt! Mỗi lần ôn lại là một lần hạt giống Chánh Pháp sâu rễ hơn.'}
              </p>
              <div className="flex justify-center gap-3">
                <button
                  onClick={() => startQuiz(quizPeriod)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-sm font-semibold border cursor-pointer"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <RotateCcw className="w-4 h-4" /> Làm lại
                </button>
                <button
                  onClick={() => setQuizPeriod(null)}
                  className="px-5 py-2.5 rounded-2xl text-sm font-semibold text-white cursor-pointer"
                  style={{ backgroundColor: 'var(--accent-leaf)' }}
                >
                  Chọn bài khác
                </button>
              </div>
            </div>
          ) : (
            <div
              className="rounded-3xl p-5 sm:p-6 border space-y-4"
              style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex items-center justify-between text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                <span>
                  Câu {qIndex + 1} / {activeQuestions.length}
                </span>
                <button onClick={() => setQuizPeriod(null)} className="underline cursor-pointer">
                  Thoát
                </button>
              </div>

              <h3 className="text-base sm:text-lg font-bold font-serif-sutra">{currentQ.question}</h3>

              <div className="space-y-2.5">
                {currentQ.options.map((opt, idx) => {
                  const answered = selectedOption !== null;
                  const isCorrect = idx === currentQ.correctIndex;
                  const isSelected = idx === selectedOption;

                  let bg = 'var(--bg-card-muted)';
                  let border = 'var(--border-subtle)';
                  if (answered && isCorrect) {
                    bg = 'var(--accent-leaf-soft)';
                    border = 'var(--accent-leaf)';
                  } else if (answered && isSelected && !isCorrect) {
                    bg = 'var(--accent-warning-soft)';
                    border = 'var(--accent-warning)';
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={answered}
                      className="w-full text-left p-3.5 rounded-2xl border text-sm flex items-start justify-between gap-2 cursor-pointer transition"
                      style={{ backgroundColor: bg, borderColor: border }}
                    >
                      <span>{opt}</span>
                      {answered && isCorrect && <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-leaf)' }} />}
                      {answered && isSelected && !isCorrect && (
                        <XCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-warning)' }} />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="space-y-3 pt-2">
                  <div className="p-4 rounded-2xl text-sm" style={{ backgroundColor: 'var(--accent-saffron-soft)' }}>
                    <strong>Giải thích: </strong>
                    {currentQ.explanation}
                  </div>
                  <button
                    onClick={handleNextQuestion}
                    className="w-full py-3 rounded-2xl text-sm font-semibold text-white cursor-pointer"
                    style={{ backgroundColor: 'var(--accent-leaf)' }}
                  >
                    {qIndex + 1 < activeQuestions.length ? 'Câu tiếp theo →' : 'Xem kết quả'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* SETTINGS TAB */}
      {subTab === 'settings' && (
        <div
          className="rounded-3xl p-5 sm:p-6 border space-y-5"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm">Chế độ đọc ban đêm (Tối dịu mắt)</h3>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Phù hợp khi đọc kinh và ghi nhật ký buổi tối
              </p>
            </div>
            <button
              onClick={onToggleDarkMode}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--bg-card-muted)', borderColor: 'var(--border-subtle)' }}
            >
              {progress.darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span>{progress.darkMode ? 'Chế độ Sáng' : 'Chế độ Tối'}</span>
            </button>
          </div>

          <div className="pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
            <h3 className="font-bold text-sm mb-2">Cỡ chữ đọc kinh</h3>
            <div className="flex gap-2">
              {(['sm', 'md', 'lg'] as const).map((sz) => (
                <button
                  key={sz}
                  onClick={() => onSetFontSize(sz)}
                  className="px-4 py-2 rounded-xl border text-xs font-semibold cursor-pointer"
                  style={{
                    backgroundColor: progress.fontSize === sz ? 'var(--accent-leaf)' : 'var(--bg-card-muted)',
                    borderColor: 'var(--border-subtle)',
                    color: progress.fontSize === sz ? '#ffffff' : 'var(--text-primary)',
                  }}
                >
                  {sz === 'sm' ? 'Nhỏ' : sz === 'md' ? 'Vừa' : 'Lớn'}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t space-y-2" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex items-center gap-2">
              <KeyRound className="w-4 h-4" style={{ color: 'var(--accent-saffron)' }} />
              <h3 className="font-bold text-sm">Kết nối Gemini API (Tùy chọn cho mục Hỏi Thầy)</h3>
            </div>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Ứng dụng đã có sẵn kho tư vấn &amp; hỏi đáp ngoại tuyến. Nếu muốn AI trả lời linh hoạt hơn cho mọi câu hỏi riêng tư, bạn có thể nhập Gemini API Key (lưu cục bộ trên máy bạn).
            </p>
            <input
              type="password"
              value={progress.geminiApiKey || ''}
              onChange={(e) => onSetGeminiApiKey(e.target.value)}
              placeholder="AIza..."
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none"
              style={{ backgroundColor: 'var(--bg-card-muted)', borderColor: 'var(--border-subtle)' }}
            />
          </div>

          {/* App Owner Catalog Management */}
          <div className="pt-5 border-t space-y-4" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {isOwnerUnlocked ? (
                  <ShieldCheck className="w-5 h-5" style={{ color: 'var(--accent-leaf)' }} />
                ) : (
                  <Lock className="w-5 h-5" style={{ color: 'var(--accent-saffron)' }} />
                )}
                <div>
                  <h3 className="font-bold text-sm">Quản Lý Danh Mục Bài giảng Quý Thầy Cô*</h3>
                  <p className="text-[11px] italic mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    * Mục này do Chủ App và Quản trị viên đăng bài.
                  </p>
                </div>
              </div>
              {isOwnerUnlocked && (
                <button
                  onClick={() => setIsOwnerUnlocked(false)}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full border cursor-pointer"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  Khóa lại
                </button>
              )}
            </div>

            {!isOwnerUnlocked ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (pinInput.trim() === (progress.ownerPin || '2026')) {
                    setIsOwnerUnlocked(true);
                    setPinError(false);
                    setPinInput('');
                  } else {
                    setPinError(true);
                  }
                }}
                className="flex flex-wrap items-center gap-2"
              >
                <input
                  type="password"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Nhập mã PIN"
                  className="flex-1 min-w-48 px-3.5 py-2 rounded-xl border text-sm outline-none"
                  style={{ backgroundColor: 'var(--bg-card-muted)', borderColor: 'var(--border-subtle)' }}
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer"
                  style={{ backgroundColor: 'var(--accent-saffron)' }}
                >
                  Mở khóa quản trị
                </button>
                {pinError && (
                  <p className="w-full text-xs" style={{ color: 'var(--accent-warning)' }}>
                    Mã PIN chưa đúng.
                  </p>
                )}
              </form>
            ) : (
              <div className="space-y-4">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!ttTeacherName.trim() || !ttTitle.trim() || !ttSummary.trim()) return;
                    onAddTeacherTeaching({
                      lessonId: ttLessonId,
                      teacherName: ttTeacherName.trim(),
                      title: ttTitle.trim(),
                      level: ttLevel,
                      summary: ttSummary.trim(),
                      linkUrl: ttLinkUrl.trim() || undefined,
                      linkLabel: ttLinkLabel.trim() || undefined,
                      documentName: ttDocName.trim() || undefined,
                      documentContent: ttDocContent.trim() || undefined,
                    });
                    setTtTeacherName('');
                    setTtTitle('');
                    setTtSummary('');
                    setTtLinkUrl('');
                    setTtLinkLabel('');
                    setTtDocName('');
                    setTtDocContent('');
                  }}
                  className="p-4 rounded-2xl border space-y-3"
                  style={{ backgroundColor: 'var(--bg-card-muted)', borderColor: 'var(--border-subtle)' }}
                >
                  <p className="text-xs font-bold uppercase" style={{ color: 'var(--accent-leaf)' }}>
                    + Thêm bài giảng mới của Quý Thầy
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <select
                      value={ttLessonId}
                      onChange={(e) => setTtLessonId(e.target.value)}
                      className="px-3 py-2 rounded-xl border text-xs outline-none"
                      style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
                    >
                      {SUTRA_LESSONS.map((l) => (
                        <option key={l.id} value={l.id}>
                          Ngày {l.dayNumber}: {l.title}
                        </option>
                      ))}
                    </select>

                    <select
                      value={ttLevel}
                      onChange={(e) => setTtLevel(e.target.value as CapacityLevel | 'all')}
                      className="px-3 py-2 rounded-xl border text-xs outline-none"
                      style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
                    >
                      <option value="all">Mọi căn cơ</option>
                      <option value="so-co">Sơ cơ</option>
                      <option value="trung-cap">Trung cấp</option>
                      <option value="nang-cao">Nâng cao</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      required
                      value={ttTeacherName}
                      onChange={(e) => setTtTeacherName(e.target.value)}
                      placeholder="Tên vị Thầy (vd: TT. Thích Pháp Hòa)"
                      className="px-3 py-2 rounded-xl border text-xs outline-none"
                      style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
                    />
                    <input
                      type="text"
                      required
                      value={ttTitle}
                      onChange={(e) => setTtTitle(e.target.value)}
                      placeholder="Tiêu đề bài giảng giải"
                      className="px-3 py-2 rounded-xl border text-xs outline-none"
                      style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
                    />
                  </div>

                  <textarea
                    rows={3}
                    required
                    value={ttSummary}
                    onChange={(e) => setTtSummary(e.target.value)}
                    placeholder="Nội dung giảng giải tóm tắt của Thầy..."
                    className="w-full px-3 py-2 rounded-xl border text-xs outline-none resize-none"
                    style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="url"
                      value={ttLinkUrl}
                      onChange={(e) => setTtLinkUrl(e.target.value)}
                      placeholder="Gắn link bài giảng (https://...)"
                      className="px-3 py-2 rounded-xl border text-xs outline-none"
                      style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
                    />
                    <input
                      type="text"
                      value={ttLinkLabel}
                      onChange={(e) => setTtLinkLabel(e.target.value)}
                      placeholder="Nhãn link (vd: Nghe pháp thoại)"
                      className="px-3 py-2 rounded-xl border text-xs outline-none"
                      style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer" style={{ color: 'var(--accent-leaf)' }}>
                      <Upload className="w-3.5 h-3.5" />
                      <span>Đính kèm tài liệu (.txt, .md, .pdf) hoặc dán văn bản bên dưới:</span>
                      <input
                        type="file"
                        accept=".txt,.md,.pdf"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          setTtDocName(file.name);
                          const reader = new FileReader();
                          if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
                            reader.onload = () => setTtDocContent(String(reader.result || ''));
                            reader.readAsDataURL(file);
                          } else {
                            reader.onload = () => setTtDocContent(String(reader.result || ''));
                            reader.readAsText(file);
                          }
                        }}
                      />
                    </label>
                    {ttDocName && (
                      <p className="text-[11px]" style={{ color: 'var(--accent-saffron)' }}>
                        Đã chọn tệp: {ttDocName}
                      </p>
                    )}
                    <input
                      type="text"
                      value={ttDocName}
                      onChange={(e) => setTtDocName(e.target.value)}
                      placeholder="Tên tài liệu đính kèm (tùy chọn)"
                      className="w-full px-3 py-2 rounded-xl border text-xs outline-none"
                      style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
                    />
                    {!ttDocContent.startsWith('data:') && (
                      <textarea
                        rows={2}
                        value={ttDocContent}
                        onChange={(e) => setTtDocContent(e.target.value)}
                        placeholder="Hoặc dán trực tiếp nội dung tài liệu văn bản tại đây..."
                        className="w-full px-3 py-2 rounded-xl border text-xs outline-none resize-none"
                        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
                      />
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl text-xs font-semibold text-white cursor-pointer"
                    style={{ backgroundColor: 'var(--accent-leaf)' }}
                  >
                    Lưu vào Danh Mục Quý Thầy
                  </button>
                </form>

                {/* Existing teachings list */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold">Danh mục hiện có ({allTeacherTeachings.length})</p>
                    <button
                      type="button"
                      onClick={() => {
                        const code = `import type { TeacherTeaching } from '../types/dharma';\n\nexport const DEFAULT_TEACHER_TEACHINGS: TeacherTeaching[] = ${JSON.stringify(
                          allTeacherTeachings,
                          null,
                          2
                        )};\n`;
                        navigator.clipboard?.writeText(code);
                        setCopiedExport(true);
                        setTimeout(() => setCopiedExport(false), 2500);
                      }}
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1.5 rounded-full border cursor-pointer"
                      style={{ borderColor: 'var(--border-subtle)', color: 'var(--accent-saffron)' }}
                    >
                      <Copy className="w-3 h-3" />
                      <span>{copiedExport ? 'Đã chép mã TS!' : 'Xuất mã để Push Git'}</span>
                    </button>
                  </div>

                  {allTeacherTeachings.map((item) => {
                    const lessonTitle = SUTRA_LESSONS.find((l) => l.id === item.lessonId)?.title || item.lessonId;
                    return (
                      <div
                        key={item.id}
                        className="p-3 rounded-2xl border flex items-start justify-between gap-3 text-xs"
                        style={{ backgroundColor: 'var(--bg-card-muted)', borderColor: 'var(--border-subtle)' }}
                      >
                        <div className="min-w-0">
                          <p className="font-bold truncate">
                            {item.teacherName} — {item.title}
                          </p>
                          <p className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                            {lessonTitle}
                            {item.linkUrl ? ' · Có link' : ''}
                            {item.documentName ? ` · Tài liệu: ${item.documentName}` : ''}
                          </p>
                        </div>
                        <button
                          onClick={() => onRemoveTeacherTeaching(item.id)}
                          className="p-1.5 rounded-lg cursor-pointer shrink-0"
                          style={{ color: 'var(--accent-warning)' }}
                          aria-label="Xóa bài giảng"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Gemini Notebook Connection (Owner Only) */}
                <div
                  className="p-4 rounded-2xl border space-y-3"
                  style={{ backgroundColor: 'var(--bg-card-muted)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase" style={{ color: 'var(--accent-saffron)' }}>
                      Kết nối Gemini Notebook cho mục Tư Vấn Tình Huống
                    </p>
                    <label className="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(progress.notebookConfig?.enabled)}
                        onChange={(e) =>
                          onSetNotebookConfig({
                            notebookName: progress.notebookConfig?.notebookName || 'Notebook Phật Pháp Ứng Dụng',
                            notebookUrl: progress.notebookConfig?.notebookUrl || '',
                            webhookEndpoint: progress.notebookConfig?.webhookEndpoint || '',
                            groundedContext: progress.notebookConfig?.groundedContext || '',
                            enabled: e.target.checked,
                          })
                        }
                      />
                      <span>Bật kết nối</span>
                    </label>
                  </div>

                  <input
                    type="text"
                    value={progress.notebookConfig?.notebookName || ''}
                    onChange={(e) =>
                      onSetNotebookConfig({
                        enabled: Boolean(progress.notebookConfig?.enabled),
                        notebookName: e.target.value,
                        notebookUrl: progress.notebookConfig?.notebookUrl || '',
                        webhookEndpoint: progress.notebookConfig?.webhookEndpoint || '',
                        groundedContext: progress.notebookConfig?.groundedContext || '',
                      })
                    }
                    placeholder="Tên Notebook (vd: Kho Kinh & Pháp Thoại Ứng Dụng)"
                    className="w-full px-3 py-2 rounded-xl border text-xs outline-none"
                    style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
                  />

                  <input
                    type="url"
                    value={progress.notebookConfig?.notebookUrl || ''}
                    onChange={(e) =>
                      onSetNotebookConfig({
                        enabled: Boolean(progress.notebookConfig?.enabled),
                        notebookName: progress.notebookConfig?.notebookName || '',
                        notebookUrl: e.target.value,
                        webhookEndpoint: progress.notebookConfig?.webhookEndpoint || '',
                        groundedContext: progress.notebookConfig?.groundedContext || '',
                      })
                    }
                    placeholder="Link NotebookLM chia sẻ (https://notebooklm.google.com/notebook/...)"
                    className="w-full px-3 py-2 rounded-xl border text-xs outline-none"
                    style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
                  />

                  <input
                    type="url"
                    value={progress.notebookConfig?.webhookEndpoint || ''}
                    onChange={(e) =>
                      onSetNotebookConfig({
                        enabled: Boolean(progress.notebookConfig?.enabled),
                        notebookName: progress.notebookConfig?.notebookName || '',
                        notebookUrl: progress.notebookConfig?.notebookUrl || '',
                        webhookEndpoint: e.target.value,
                        groundedContext: progress.notebookConfig?.groundedContext || '',
                      })
                    }
                    placeholder="Endpoint cầu nối NotebookLM (POST { question } -> { answer })"
                    className="w-full px-3 py-2 rounded-xl border text-xs outline-none"
                    style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
                  />

                  <textarea
                    rows={3}
                    value={progress.notebookConfig?.groundedContext || ''}
                    onChange={(e) =>
                      onSetNotebookConfig({
                        enabled: Boolean(progress.notebookConfig?.enabled),
                        notebookName: progress.notebookConfig?.notebookName || '',
                        notebookUrl: progress.notebookConfig?.notebookUrl || '',
                        webhookEndpoint: progress.notebookConfig?.webhookEndpoint || '',
                        groundedContext: e.target.value,
                      })
                    }
                    placeholder="Hoặc dán tóm tắt / tri thức xuất từ Gemini Notebook tại đây để AI trả lời bám sát Notebook..."
                    className="w-full px-3 py-2 rounded-xl border text-xs outline-none resize-none"
                    style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
