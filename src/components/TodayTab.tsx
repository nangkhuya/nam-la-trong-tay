import { Award, BookOpen, CheckCircle2, Clock, Flame, Leaf, Sparkles } from 'lucide-react';
import { STAGES, SUTRA_LESSONS, TOPIC_LABELS } from '../data/lessons';
import type { CapacityLevel, SutraLesson, UserProgress } from '../types/dharma';

interface TodayTabProps {
  progress: UserProgress;
  onSelectCapacity: (level: CapacityLevel) => void;
  onOpenLesson: (lesson: SutraLesson) => void;
  onGoToAdvisor: () => void;
}

const CAPACITY_OPTIONS: { id: CapacityLevel; title: string; desc: string; time: string }[] = [
  { id: 'so-co', title: 'Sơ Cơ', desc: 'Giản dị, dễ hiểu, ít thuật ngữ', time: '~10–18 phút/ngày' },
  { id: 'trung-cap', title: 'Trung Cấp', desc: 'Ứng dụng tâm lý & thực hành sâu', time: '~15–25 phút/ngày' },
  { id: 'nang-cao', title: 'Nâng Cao', desc: 'Đối chiếu kinh tạng & thuật ngữ Pali', time: '~20–30 phút/ngày' },
];

export function TodayTab({ progress, onSelectCapacity, onOpenLesson, onGoToAdvisor }: TodayTabProps) {
  const nextLesson =
    SUTRA_LESSONS.find((l) => !progress.completedLessonIds.includes(l.id)) || SUTRA_LESSONS[0];

  const completedCount = progress.completedLessonIds.length;
  const totalCount = SUTRA_LESSONS.length;
  const percent = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="space-y-6 pb-8">
      {/* Hero Banner */}
      <div
        className="rounded-3xl p-5 sm:p-6 border relative overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <span
              className="w-9 h-9 rounded-2xl flex items-center justify-center"
              style={{ backgroundColor: 'var(--accent-leaf-soft)', color: 'var(--accent-leaf)' }}
            >
              <Leaf className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                Khóa học mỗi ngày dưới 30 phút
              </p>
              <h2 className="text-lg font-bold font-serif-sutra">Nắm Lá Trong Tay</h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full"
              style={{ backgroundColor: 'var(--accent-saffron-soft)', color: 'var(--accent-saffron)' }}
            >
              <Flame className="w-3.5 h-3.5" /> {progress.streakDays} ngày liên tiếp
            </span>
            <span
              className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full"
              style={{ backgroundColor: 'var(--accent-leaf-soft)', color: 'var(--accent-leaf)' }}
            >
              <Award className="w-3.5 h-3.5" /> {completedCount}/{totalCount} bài
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-xs mb-1.5" style={{ color: 'var(--text-muted)' }}>
            <span>Tiến độ lộ trình 4 Bậc</span>
            <span className="font-semibold">{percent}%</span>
          </div>
          <div className="h-2.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-secondary)' }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.max(percent, 6)}%`, backgroundColor: 'var(--accent-leaf)' }}
            />
          </div>
        </div>

        {/* Capacity Selector */}
        <div>
          <p className="text-xs font-semibold mb-2" style={{ color: 'var(--text-muted)' }}>
            Chọn căn cơ &amp; thời lượng phù hợp với bạn:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {CAPACITY_OPTIONS.map((opt) => {
              const active = progress.capacityLevel === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => onSelectCapacity(opt.id)}
                  className="text-left p-3 rounded-2xl border cursor-pointer transition"
                  style={{
                    backgroundColor: active ? 'var(--accent-saffron-soft)' : 'var(--bg-card-muted)',
                    borderColor: active ? 'var(--accent-saffron)' : 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm">{opt.title}</span>
                    <span className="text-[11px] font-medium" style={{ color: 'var(--accent-saffron)' }}>
                      {opt.time}
                    </span>
                  </div>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    {opt.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Today's Recommended Lesson */}
      <div
        className="rounded-3xl p-5 sm:p-6 border"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--accent-leaf)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="flex items-center justify-between gap-2 mb-2">
          <span
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide"
            style={{ color: 'var(--accent-leaf)' }}
          >
            <Sparkles className="w-4 h-4" /> Bài học hôm nay · Ngày {nextLesson.dayNumber}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
            <Clock className="w-3.5 h-3.5" /> ~{nextLesson.durationByLevel[progress.capacityLevel]} phút
          </span>
        </div>

        <h3 className="text-xl font-bold font-serif-sutra mb-1">{nextLesson.title}</h3>
        <p className="text-xs mb-3" style={{ color: 'var(--text-muted)' }}>
          {nextLesson.source} · {TOPIC_LABELS[nextLesson.topic].label}
        </p>

        <p className="text-sm mb-4 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {nextLesson.conciseSummary[0]}
        </p>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={() => onOpenLesson(nextLesson)}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-semibold text-sm text-white cursor-pointer transition hover:opacity-95"
            style={{ backgroundColor: 'var(--accent-leaf)' }}
          >
            <BookOpen className="w-4 h-4" />
            <span>Bắt đầu học &amp; thực hành</span>
          </button>

          <button
            onClick={onGoToAdvisor}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-semibold text-sm border cursor-pointer transition hover:opacity-85"
            style={{
              backgroundColor: 'var(--bg-card-muted)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <span>Đang gặp tình huống? Hỏi Thầy</span>
          </button>
        </div>
      </div>

      {/* 4-Stage Learning Path */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold px-1">Lộ Trình Học Pháp Từ Cơ Bản Đến Nâng Cao</h3>
        {STAGES.map((stage) => {
          const lessonsInStage = SUTRA_LESSONS.filter((l) => l.stageId === stage.id);
          const doneInStage = lessonsInStage.filter((l) => progress.completedLessonIds.includes(l.id)).length;

          return (
            <div
              key={stage.id}
              className="rounded-3xl p-5 border"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <span
                    className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full mb-1.5"
                    style={{
                      backgroundColor: 'var(--accent-saffron-soft)',
                      color: 'var(--accent-saffron)',
                    }}
                  >
                    {stage.badge} · {doneInStage}/{lessonsInStage.length} bài
                  </span>
                  <h4 className="font-bold text-base">{stage.title}</h4>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    {stage.description}
                  </p>
                </div>
              </div>

              <div className="mt-3 space-y-2">
                {lessonsInStage.map((lesson) => {
                  const done = progress.completedLessonIds.includes(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      onClick={() => onOpenLesson(lesson)}
                      className="w-full text-left p-3.5 rounded-2xl border flex items-center justify-between gap-3 cursor-pointer transition hover:opacity-90"
                      style={{
                        backgroundColor: done ? 'var(--accent-leaf-soft)' : 'var(--bg-card-muted)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                          style={{
                            backgroundColor: done ? 'var(--accent-leaf)' : 'var(--bg-secondary)',
                            color: done ? '#ffffff' : 'var(--text-secondary)',
                          }}
                        >
                          {done ? <CheckCircle2 className="w-4 h-4" /> : lesson.dayNumber}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-sm truncate">{lesson.title}</p>
                          <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                            {lesson.lengthLabel} · ~{lesson.durationByLevel[progress.capacityLevel]}p ·{' '}
                            {TOPIC_LABELS[lesson.topic].label}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold shrink-0" style={{ color: 'var(--accent-saffron)' }}>
                        {done ? 'Ôn lại' : 'Học'} →
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
