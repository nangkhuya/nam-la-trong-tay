import { BookMarked, Layers, Search } from 'lucide-react';
import { useState } from 'react';
import { normalizeVietnamese } from '../data/advisor';
import { DICTIONARY_TERMS } from '../data/dictionary';
import { SUTRA_LESSONS } from '../data/lessons';
import type { DictionaryTerm, SutraLesson } from '../types/dharma';

interface DictionaryTabProps {
  completedLessonIds: string[];
  onSelectTerm: (term: DictionaryTerm) => void;
  onOpenLesson: (lesson: SutraLesson) => void;
}

const CATEGORIES = ['Tất cả', 'Nền tảng', 'Tâm lý học', 'Thiền tập', 'Nhân quả & Duyên khởi'] as const;

export function DictionaryTab({ completedLessonIds, onSelectTerm, onOpenLesson }: DictionaryTabProps) {
  const [view, setView] = useState<'dictionary' | 'summary'>('dictionary');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('Tất cả');

  const filteredTerms = DICTIONARY_TERMS.filter((t) => {
    if (category !== 'Tất cả' && t.category !== category) return false;
    if (search.trim()) {
      const q = normalizeVietnamese(search);
      const hay = normalizeVietnamese(`${t.term} ${t.paliOrSanskrit || ''} ${t.shortMeaning} ${t.detailedMeaning}`);
      return hay.includes(q);
    }
    return true;
  });

  const learnedLessons = SUTRA_LESSONS.filter((l) => completedLessonIds.includes(l.id));
  const learnedTermIds = Array.from(new Set(learnedLessons.flatMap((l) => l.keyTermIds)));
  const learnedTerms = DICTIONARY_TERMS.filter((t) => learnedTermIds.includes(t.id));

  return (
    <div className="space-y-5 pb-8">
      <div>
        <h2 className="text-2xl font-bold font-serif-sutra">Từ Điển &amp; Hệ Thống Kiến Thức</h2>
        <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
          Tra cứu nhanh từ ngữ khó hiểu và xem lại tóm tắt những gì đã học một cách có hệ thống.
        </p>
      </div>

      {/* View Switch */}
      <div
        className="grid grid-cols-2 p-1 rounded-2xl border"
        style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
      >
        <button
          onClick={() => setView('dictionary')}
          className="py-2.5 px-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
          style={{
            backgroundColor: view === 'dictionary' ? 'var(--bg-card)' : 'transparent',
            color: view === 'dictionary' ? 'var(--accent-leaf)' : 'var(--text-muted)',
          }}
        >
          <BookMarked className="w-4 h-4" />
          <span>Từ Điển Phật Học</span>
        </button>
        <button
          onClick={() => setView('summary')}
          className="py-2.5 px-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
          style={{
            backgroundColor: view === 'summary' ? 'var(--bg-card)' : 'transparent',
            color: view === 'summary' ? 'var(--accent-saffron)' : 'var(--text-muted)',
          }}
        >
          <Layers className="w-4 h-4" />
          <span>Kiến Thức Đã Học</span>
        </button>
      </div>

      {view === 'dictionary' ? (
        <>
          <div
            className="flex items-center gap-2.5 px-4 py-3 rounded-2xl border"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
          >
            <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Gõ từ cần tra (ví dụ: Vô thường, Nghiệp, Chánh niệm, Dukkha)..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 border cursor-pointer"
                style={{
                  backgroundColor: category === cat ? 'var(--accent-leaf)' : 'var(--bg-card)',
                  borderColor: 'var(--border-subtle)',
                  color: category === cat ? '#ffffff' : 'var(--text-secondary)',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredTerms.map((term) => (
              <button
                key={term.id}
                onClick={() => onSelectTerm(term)}
                className="text-left rounded-3xl p-4 sm:p-5 border cursor-pointer transition hover:opacity-95"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                    style={{ backgroundColor: 'var(--accent-leaf-soft)', color: 'var(--accent-leaf)' }}
                  >
                    {term.category}
                  </span>
                  {term.paliOrSanskrit && (
                    <span className="text-[11px] italic" style={{ color: 'var(--text-muted)' }}>
                      {term.paliOrSanskrit}
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-base font-serif-sutra mb-1">{term.term}</h3>
                <p className="text-xs leading-relaxed line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                  {term.shortMeaning}
                </p>
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="space-y-5">
          {learnedLessons.length === 0 ? (
            <div
              className="rounded-3xl p-8 border text-center space-y-2"
              style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
            >
              <p className="font-semibold">Bạn chưa hoàn thành bài học nào</p>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                Khi bạn học và đánh dấu hoàn thành các bài kinh ở mục Hôm Nay, hệ thống sẽ tự động tổng hợp các khái niệm và bài học cốt lõi tại đây để bạn tra cứu nhanh.
              </p>
            </div>
          ) : (
            <>
              <div
                className="rounded-3xl p-5 border space-y-3"
                style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
              >
                <h3 className="font-bold text-base">Thuật ngữ đã tiếp cận ({learnedTerms.length})</h3>
                <div className="flex flex-wrap gap-2">
                  {learnedTerms.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => onSelectTerm(t)}
                      className="text-xs font-medium px-3 py-1.5 rounded-full border cursor-pointer"
                      style={{
                        backgroundColor: 'var(--accent-saffron-soft)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--accent-saffron)',
                      }}
                    >
                      {t.term}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-bold text-base px-1">Tóm tắt các bài kinh đã học ({learnedLessons.length})</h3>
                {learnedLessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className="rounded-3xl p-5 border space-y-2"
                    style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-bold font-serif-sutra">{lesson.title}</h4>
                      <button
                        onClick={() => onOpenLesson(lesson)}
                        className="text-xs font-semibold shrink-0 cursor-pointer"
                        style={{ color: 'var(--accent-leaf)' }}
                      >
                        Xem lại →
                      </button>
                    </div>
                    <ul className="text-xs space-y-1" style={{ color: 'var(--text-secondary)' }}>
                      {lesson.conciseSummary.map((s, idx) => (
                        <li key={idx}>• {s}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
