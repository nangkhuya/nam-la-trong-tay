import { BookOpen, CheckCircle2, Clock, Search } from 'lucide-react';
import { useState } from 'react';
import { normalizeVietnamese } from '../data/advisor';
import { SUTRA_LESSONS, TOPIC_LABELS } from '../data/lessons';
import type { CapacityLevel, LengthLabel, SutraLesson, SutraTopic } from '../types/dharma';

interface SutrasTabProps {
  capacityLevel: CapacityLevel;
  completedIds: string[];
  onOpenLesson: (lesson: SutraLesson) => void;
}

export function SutrasTab({ capacityLevel, completedIds, onOpenLesson }: SutrasTabProps) {
  const [search, setSearch] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<SutraTopic | 'all'>('all');
  const [selectedLength, setSelectedLength] = useState<LengthLabel | 'all'>('all');

  const filtered = SUTRA_LESSONS.filter((lesson) => {
    if (selectedTopic !== 'all' && lesson.topic !== selectedTopic) return false;
    if (selectedLength !== 'all' && lesson.lengthLabel !== selectedLength) return false;
    if (search.trim()) {
      const q = normalizeVietnamese(search);
      const haystack = normalizeVietnamese(
        `${lesson.title} ${lesson.source} ${lesson.conciseSummary.join(' ')}`
      );
      return haystack.includes(q);
    }
    return true;
  });

  return (
    <div className="space-y-5 pb-8">
      <div>
        <h2 className="text-2xl font-bold font-serif-sutra">Thư Viện Kinh Điển Theo Chủ Đề</h2>
        <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
          Kinh được tóm tắt cô đọng, kèm bài giảng dễ hiểu, ví dụ tránh tu sai và bài tập thực hành.
        </p>
      </div>

      {/* Search */}
      <div
        className="flex items-center gap-2.5 px-4 py-3 rounded-2xl border"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Tìm tên kinh, chủ đề (ví dụ: Tứ Diệu Đế, giận, hơi thở)..."
          className="w-full bg-transparent text-sm outline-none"
        />
      </div>

      {/* Topic Filter Chips */}
      <div className="space-y-2">
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setSelectedTopic('all')}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 border cursor-pointer"
            style={{
              backgroundColor: selectedTopic === 'all' ? 'var(--accent-leaf)' : 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
              color: selectedTopic === 'all' ? '#ffffff' : 'var(--text-secondary)',
            }}
          >
            Tất cả chủ đề
          </button>
          {(Object.keys(TOPIC_LABELS) as SutraTopic[]).map((topic) => (
            <button
              key={topic}
              onClick={() => setSelectedTopic(topic)}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 border cursor-pointer"
              style={{
                backgroundColor: selectedTopic === topic ? 'var(--accent-leaf)' : 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                color: selectedTopic === topic ? '#ffffff' : 'var(--text-secondary)',
              }}
            >
              {TOPIC_LABELS[topic].label}
            </button>
          ))}
        </div>

        {/* Length Filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
            Độ dài:
          </span>
          {(['all', 'Ngắn', 'Vừa', 'Dài'] as const).map((len) => (
            <button
              key={len}
              onClick={() => setSelectedLength(len)}
              className="px-2.5 py-1 rounded-full text-xs font-medium border cursor-pointer"
              style={{
                backgroundColor: selectedLength === len ? 'var(--accent-saffron-soft)' : 'var(--bg-card)',
                borderColor: selectedLength === len ? 'var(--accent-saffron)' : 'var(--border-subtle)',
                color: selectedLength === len ? 'var(--accent-saffron)' : 'var(--text-muted)',
              }}
            >
              {len === 'all' ? 'Mọi độ dài' : len}
            </button>
          ))}
        </div>
      </div>

      {/* Lessons List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((lesson) => {
          const done = completedIds.includes(lesson.id);
          return (
            <button
              key={lesson.id}
              onClick={() => onOpenLesson(lesson)}
              className="text-left rounded-3xl p-5 border flex flex-col justify-between gap-3 cursor-pointer transition hover:opacity-95"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                    style={{
                      backgroundColor: 'var(--accent-leaf-soft)',
                      color: 'var(--accent-leaf)',
                    }}
                  >
                    {TOPIC_LABELS[lesson.topic].label}
                  </span>
                  {done && (
                    <span
                      className="inline-flex items-center gap-1 text-[11px] font-semibold"
                      style={{ color: 'var(--accent-leaf)' }}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Đã học
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-base font-serif-sutra mb-1">{lesson.title}</h3>
                <p className="text-xs mb-2" style={{ color: 'var(--text-muted)' }}>
                  {lesson.source}
                </p>
                <p className="text-sm line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                  {lesson.conciseSummary[0]}
                </p>
              </div>

              <div
                className="flex items-center justify-between pt-3 border-t text-xs"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
              >
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {lesson.lengthLabel} (~{lesson.durationByLevel[capacityLevel]}p)
                </span>
                <span className="inline-flex items-center gap-1 font-semibold" style={{ color: 'var(--accent-saffron)' }}>
                  <BookOpen className="w-3.5 h-3.5" /> Đọc &amp; Thực hành
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-sm" style={{ color: 'var(--text-muted)' }}>
          Không tìm thấy bài kinh phù hợp với từ khóa lọc hiện tại.
        </div>
      )}
    </div>
  );
}
