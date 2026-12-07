import {
  Award,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  KeyRound,
  Moon,
  NotebookPen,
  Plus,
  RotateCcw,
  Sun,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import type { JournalEntry, UserProgress } from '../types/dharma';

interface PracticeTabProps {
  progress: UserProgress;
  onAddJournal: (entry: Omit<JournalEntry, 'id' | 'dateISO'>) => void;
  onSaveQuizScore: (quizKey: string, score: number, total: number) => void;
  onToggleDarkMode: () => void;
  onSetFontSize: (size: 'sm' | 'md' | 'lg') => void;
  onSetGeminiApiKey: (key: string) => void;
}

export function PracticeTab({
  progress,
  onAddJournal,
  onSaveQuizScore,
  onToggleDarkMode,
  onSetFontSize,
  onSetGeminiApiKey,
}: PracticeTabProps) {
  const [subTab, setSubTab] = useState<'journal' | 'quiz' | 'settings'>('journal');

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
        </div>
      )}
    </div>
  );
}
