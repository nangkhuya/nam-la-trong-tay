import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Bot,
  CheckCircle2,
  Clock,
  Compass,
  Download,
  ExternalLink,
  FileText,
  Footprints,
  HeartHandshake,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { useState } from 'react';
import { DICTIONARY_TERMS } from '../data/dictionary';
import { TOPIC_LABELS } from '../data/lessons';
import type { CapacityLevel, DictionaryTerm, JournalEntry, SutraLesson, TeacherTeaching } from '../types/dharma';

interface LessonDetailViewProps {
  lesson: SutraLesson;
  capacityLevel: CapacityLevel;
  fontSize: 'sm' | 'md' | 'lg';
  isCompleted: boolean;
  teacherTeachings: TeacherTeaching[];
  onBack: () => void;
  onSelectTerm: (term: DictionaryTerm) => void;
  onCompleteLesson: (
    lessonId: string,
    lessonTitle: string,
    learnedNote: string,
    appliedNote: string,
    mood: JournalEntry['mood']
  ) => void;
}

const LEVEL_NAMES: Record<CapacityLevel, string> = {
  'so-co': 'Sơ cơ',
  'trung-cap': 'Trung cấp',
  'nang-cao': 'Nâng cao',
};

export function LessonDetailView({
  lesson,
  capacityLevel,
  fontSize,
  isCompleted,
  teacherTeachings,
  onBack,
  onSelectTerm,
  onCompleteLesson,
}: LessonDetailViewProps) {
  const [activeLevel, setActiveLevel] = useState<CapacityLevel>(capacityLevel);
  const [explanationSource, setExplanationSource] = useState<'ai' | 'teachers'>('ai');
  const [selectedTeacherId, setSelectedTeacherId] = useState<string | null>(
    teacherTeachings[0]?.id ?? null
  );
  const [expandedDocId, setExpandedDocId] = useState<string | null>(null);
  const [learnedNote, setLearnedNote] = useState('');
  const [appliedNote, setAppliedNote] = useState('');
  const [mood, setMood] = useState<JournalEntry['mood']>('An lạc');
  const [justSaved, setJustSaved] = useState(false);

  const textSizeClass =
    fontSize === 'sm' ? 'text-sm leading-relaxed' : fontSize === 'lg' ? 'text-lg leading-loose' : 'text-base leading-relaxed';

  const relatedTerms = DICTIONARY_TERMS.filter((t) => lesson.keyTermIds.includes(t.id));
  const topicInfo = TOPIC_LABELS[lesson.topic];

  const handleSave = () => {
    onCompleteLesson(lesson.id, lesson.title, learnedNote, appliedNote, mood);
    setJustSaved(true);
    setLearnedNote('');
    setAppliedNote('');
  };

  return (
    <div className="space-y-5 pb-10">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border cursor-pointer transition hover:opacity-80"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
          <Clock className="w-3.5 h-3.5" />
          <span>~{lesson.durationByLevel[activeLevel]} phút đọc &amp; thực tập</span>
        </div>
      </div>

      {/* Lesson Header Card */}
      <div
        className="rounded-3xl p-5 sm:p-6 border"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span
            className="text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{
              backgroundColor: 'var(--accent-leaf-soft)',
              color: 'var(--accent-leaf)',
            }}
          >
            Ngày {lesson.dayNumber} · {topicInfo.label}
          </span>
          <span
            className="text-xs font-medium px-2.5 py-1 rounded-full"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              color: 'var(--text-secondary)',
            }}
          >
            Độ dài: {lesson.lengthLabel}
          </span>
          {isCompleted && (
            <span
              className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full"
              style={{
                backgroundColor: 'var(--accent-saffron-soft)',
                color: 'var(--accent-saffron)',
              }}
            >
              <CheckCircle2 className="w-3.5 h-3.5" /> Đã hoàn thành
            </span>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold font-serif-sutra mb-1">{lesson.title}</h1>
        <p className="text-xs font-medium mb-4" style={{ color: 'var(--text-muted)' }}>
          Nguồn: {lesson.source}
        </p>

        {/* Original Sutra Excerpt */}
        <blockquote
          className={`p-4 rounded-2xl border-l-4 font-serif-sutra italic ${textSizeClass}`}
          style={{
            backgroundColor: 'var(--bg-card-muted)',
            borderColor: 'var(--accent-saffron)',
            color: 'var(--text-primary)',
          }}
        >
          “{lesson.originalExcerpt}”
        </blockquote>
      </div>

      {/* 1. Concise Summary */}
      <section
        className="rounded-3xl p-5 sm:p-6 border"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5" style={{ color: 'var(--accent-saffron)' }} />
          <h2 className="text-lg font-bold">1. Tóm Tắt Cốt Lõi (Dễ Nhớ)</h2>
        </div>
        <ul className={`space-y-2.5 ${textSizeClass}`} style={{ color: 'var(--text-secondary)' }}>
          {lesson.conciseSummary.map((point, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span
                className="w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-1"
                style={{
                  backgroundColor: 'var(--accent-saffron-soft)',
                  color: 'var(--accent-saffron)',
                }}
              >
                {idx + 1}
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 2. Teacher Explanation: AI Suggestion (Default) OR Curated Teachers List */}
      <section
        className="rounded-3xl p-5 sm:p-6 border"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5" style={{ color: 'var(--accent-leaf)' }} />
            <h2 className="text-lg font-bold">2. Quý Thầy Giảng Giải</h2>
          </div>

          {/* Source Switcher: AI Gợi Ý (default) vs Danh Mục Quý Thầy */}
          <div
            className="inline-flex rounded-full p-1 border text-xs"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <button
              onClick={() => setExplanationSource('ai')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-semibold cursor-pointer transition"
              style={{
                backgroundColor: explanationSource === 'ai' ? 'var(--bg-card)' : 'transparent',
                color: explanationSource === 'ai' ? 'var(--accent-saffron)' : 'var(--text-muted)',
              }}
            >
              <Bot className="w-3.5 h-3.5" />
              <span>AI Gợi Ý</span>
            </button>
            <button
              onClick={() => setExplanationSource('teachers')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-semibold cursor-pointer transition"
              style={{
                backgroundColor: explanationSource === 'teachers' ? 'var(--bg-card)' : 'transparent',
                color: explanationSource === 'teachers' ? 'var(--accent-leaf)' : 'var(--text-muted)',
              }}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Quý Thầy ({teacherTeachings.length})</span>
            </button>
          </div>
        </div>

        {explanationSource === 'ai' ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span
                className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full"
                style={{
                  backgroundColor: 'var(--accent-saffron-soft)',
                  color: 'var(--accent-saffron)',
                }}
              >
                <Sparkles className="w-3 h-3" /> Nội dung mặc định được AI gợi ý theo căn cơ
              </span>

              {/* Switch level preview */}
              <div
                className="inline-flex rounded-full p-1 border text-xs"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                {(['so-co', 'trung-cap', 'nang-cao'] as CapacityLevel[]).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setActiveLevel(lvl)}
                    className="px-2.5 py-1 rounded-full font-medium cursor-pointer transition"
                    style={{
                      backgroundColor: activeLevel === lvl ? 'var(--bg-card)' : 'transparent',
                      color: activeLevel === lvl ? 'var(--accent-saffron)' : 'var(--text-muted)',
                    }}
                  >
                    {LEVEL_NAMES[lvl]}
                  </button>
                ))}
              </div>
            </div>

            <p className={textSizeClass} style={{ color: 'var(--text-secondary)' }}>
              {lesson.teacherExplanation[activeLevel]}
            </p>
          </>
        ) : (
          <div className="space-y-4">
            {teacherTeachings.length === 0 ? (
              <div
                className="p-4 rounded-2xl text-sm text-center"
                style={{ backgroundColor: 'var(--bg-card-muted)', color: 'var(--text-muted)' }}
              >
                Chủ app chưa cập nhật bài giảng riêng của Quý Thầy cho bài kinh này. Bạn có thể xem phần <strong>AI Gợi Ý</strong> hoặc quay lại sau.
              </div>
            ) : (
              <>
                {/* Teacher selector pills */}
                <div className="flex flex-wrap gap-2">
                  {teacherTeachings.map((item) => {
                    const active = (selectedTeacherId || teacherTeachings[0].id) === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setSelectedTeacherId(item.id)}
                        className="px-3.5 py-2 rounded-2xl text-xs font-semibold border cursor-pointer transition text-left"
                        style={{
                          backgroundColor: active ? 'var(--accent-leaf-soft)' : 'var(--bg-card-muted)',
                          borderColor: active ? 'var(--accent-leaf)' : 'var(--border-subtle)',
                          color: active ? 'var(--accent-leaf)' : 'var(--text-primary)',
                        }}
                      >
                        {item.teacherName}
                      </button>
                    );
                  })}
                </div>

                {/* Selected teacher's teaching detail */}
                {(() => {
                  const activeTeaching =
                    teacherTeachings.find((t) => t.id === selectedTeacherId) || teacherTeachings[0];
                  if (!activeTeaching) return null;
                  const isDataUrl = activeTeaching.documentContent?.startsWith('data:');

                  return (
                    <div
                      className="p-4 sm:p-5 rounded-2xl border space-y-3"
                      style={{
                        backgroundColor: 'var(--bg-card-muted)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="text-xs font-bold" style={{ color: 'var(--accent-leaf)' }}>
                            {activeTeaching.teacherName}
                          </p>
                          <h3 className="font-bold text-base font-serif-sutra">{activeTeaching.title}</h3>
                        </div>
                        <span
                          className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                          style={{
                            backgroundColor: 'var(--bg-card)',
                            color: 'var(--text-muted)',
                          }}
                        >
                          {activeTeaching.level === 'all' ? 'Mọi căn cơ' : LEVEL_NAMES[activeTeaching.level]}
                        </span>
                      </div>

                      <p className={`${textSizeClass} whitespace-pre-line`} style={{ color: 'var(--text-secondary)' }}>
                        {activeTeaching.summary}
                      </p>

                      {/* Links & Attached Documents */}
                      {(activeTeaching.linkUrl || activeTeaching.documentName) && (
                        <div className="flex flex-wrap gap-2 pt-2">
                          {activeTeaching.linkUrl && (
                            <a
                              href={activeTeaching.linkUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white"
                              style={{ backgroundColor: 'var(--accent-saffron)' }}
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              <span>{activeTeaching.linkLabel || 'Mở liên kết bài giảng'}</span>
                            </a>
                          )}

                          {activeTeaching.documentName && activeTeaching.documentContent && (
                            isDataUrl ? (
                              <a
                                href={activeTeaching.documentContent}
                                download={activeTeaching.documentName}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border"
                                style={{
                                  backgroundColor: 'var(--bg-card)',
                                  borderColor: 'var(--border-subtle)',
                                  color: 'var(--accent-leaf)',
                                }}
                              >
                                <Download className="w-3.5 h-3.5" />
                                <span>Tải tài liệu: {activeTeaching.documentName}</span>
                              </a>
                            ) : (
                              <button
                                onClick={() =>
                                  setExpandedDocId(expandedDocId === activeTeaching.id ? null : activeTeaching.id)
                                }
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer"
                                style={{
                                  backgroundColor: 'var(--bg-card)',
                                  borderColor: 'var(--border-subtle)',
                                  color: 'var(--accent-leaf)',
                                }}
                              >
                                <FileText className="w-3.5 h-3.5" />
                                <span>
                                  {expandedDocId === activeTeaching.id ? 'Ẩn tài liệu' : 'Đọc tài liệu'}:{' '}
                                  {activeTeaching.documentName}
                                </span>
                              </button>
                            )
                          )}
                        </div>
                      )}

                      {expandedDocId === activeTeaching.id &&
                        activeTeaching.documentContent &&
                        !isDataUrl && (
                          <div
                            className="mt-3 p-4 rounded-xl border text-sm whitespace-pre-line max-h-72 overflow-y-auto"
                            style={{
                              backgroundColor: 'var(--bg-card)',
                              borderColor: 'var(--border-subtle)',
                              color: 'var(--text-secondary)',
                            }}
                          >
                            {activeTeaching.documentContent}
                          </div>
                        )}
                    </div>
                  );
                })()}
              </>
            )}
          </div>
        )}

        {/* Key Terms Quick Lookup */}
        {relatedTerms.length > 0 && (
          <div className="mt-4 pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
            <p className="text-xs font-semibold mb-2" style={{ color: 'var(--text-muted)' }}>
              Chạm vào thuật ngữ để tra cứu nhanh:
            </p>
            <div className="flex flex-wrap gap-2">
              {relatedTerms.map((term) => (
                <button
                  key={term.id}
                  onClick={() => onSelectTerm(term)}
                  className="text-xs font-medium px-3 py-1.5 rounded-full border cursor-pointer transition hover:opacity-80"
                  style={{
                    backgroundColor: 'var(--accent-leaf-soft)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--accent-leaf)',
                  }}
                >
                  {term.term}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 3. Daily Life Application */}
      <section
        className="rounded-3xl p-5 sm:p-6 border"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-center gap-2 mb-3">
          <HeartHandshake className="w-5 h-5" style={{ color: 'var(--accent-leaf)' }} />
          <h2 className="text-lg font-bold">3. Vận Dụng Vào Cuộc Sống</h2>
        </div>
        <ul className={`space-y-2 ${textSizeClass}`} style={{ color: 'var(--text-secondary)' }}>
          {lesson.dailyApplication.map((app, i) => (
            <li key={i} className="flex items-start gap-2">
              <span style={{ color: 'var(--accent-leaf)' }}>•</span>
              <span>{app}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Misconceptions & Wrong Practice Warnings */}
      <section
        className="rounded-3xl p-5 sm:p-6 border"
        style={{
          backgroundColor: 'var(--accent-warning-soft)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="w-5 h-5" style={{ color: 'var(--accent-warning)' }} />
          <h2 className="text-lg font-bold" style={{ color: 'var(--accent-warning)' }}>
            4. Tránh Hiểu Lầm Dẫn Đến Tu Tập Sai
          </h2>
        </div>
        <div className="space-y-3">
          {lesson.misconceptions.map((m, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl space-y-2 text-sm"
              style={{ backgroundColor: 'var(--bg-card)' }}
            >
              <p>
                <strong style={{ color: 'var(--accent-warning)' }}>Suy nghĩ sai lệch: </strong>
                <span style={{ color: 'var(--text-secondary)' }}>{m.wrongThought}</span>
              </p>
              <p>
                <strong style={{ color: 'var(--accent-warning)' }}>Hệ quả thực hành sai: </strong>
                <span style={{ color: 'var(--text-secondary)' }}>{m.wrongPractice}</span>
              </p>
              <p>
                <strong style={{ color: 'var(--accent-leaf)' }}>Hiểu đúng &amp; thực tập đúng: </strong>
                <span style={{ color: 'var(--text-primary)' }}>{m.rightUnderstanding}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Practice Task */}
      <section
        className="rounded-3xl p-5 sm:p-6 border"
        style={{
          backgroundColor: 'var(--accent-leaf-soft)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Footprints className="w-5 h-5" style={{ color: 'var(--accent-leaf)' }} />
            <h2 className="text-lg font-bold">5. Bài Tập Thực Hành ({lesson.practiceTask.duration})</h2>
          </div>
        </div>
        <h3 className="font-semibold mb-2" style={{ color: 'var(--accent-leaf)' }}>
          {lesson.practiceTask.title}
        </h3>
        <ol className={`space-y-2 list-decimal list-inside ${textSizeClass}`} style={{ color: 'var(--text-primary)' }}>
          {lesson.practiceTask.steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </section>

      {/* 6. Daily Reflection & Completion */}
      <section
        className="rounded-3xl p-5 sm:p-6 border space-y-4"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5" style={{ color: 'var(--accent-saffron)' }} />
          <h2 className="text-lg font-bold">Ghi Lại Điều Học &amp; Vận Dụng Hôm Nay</h2>
        </div>

        {justSaved ? (
          <div
            className="p-4 rounded-2xl flex items-center gap-3"
            style={{ backgroundColor: 'var(--accent-leaf-soft)', color: 'var(--accent-leaf)' }}
          >
            <CheckCircle2 className="w-6 h-6 shrink-0" />
            <div>
              <p className="font-semibold">Đã lưu vào Nhật ký Tu học!</p>
              <p className="text-xs opacity-90">
                Mỗi ngày một bước nhỏ vững chãi. Bạn có thể xem lại trong mục Tu Học.
              </p>
            </div>
          </div>
        ) : (
          <>
            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-muted)' }}>
                Điều tâm đắc nhất sau bài kinh này:
              </label>
              <textarea
                rows={2}
                value={learnedNote}
                onChange={(e) => setLearnedNote(e.target.value)}
                placeholder="Ví dụ: Mình nhận ra cơn giận là mũi tên thứ hai do mình tự tạo..."
                className="w-full rounded-2xl p-3 text-sm border outline-none resize-none"
                style={{
                  backgroundColor: 'var(--bg-card-muted)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-muted)' }}>
                Mình đã / sẽ vận dụng vào việc gì hôm nay?
              </label>
              <textarea
                rows={2}
                value={appliedNote}
                onChange={(e) => setAppliedNote(e.target.value)}
                placeholder="Ví dụ: Tạm dừng 5 hơi thở trước khi trả lời tin nhắn căng thẳng..."
                className="w-full rounded-2xl p-3 text-sm border outline-none resize-none"
                style={{
                  backgroundColor: 'var(--bg-card-muted)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-muted)' }}>
                Trạng thái tâm hôm nay:
              </label>
              <div className="flex flex-wrap gap-2">
                {(['An lạc', 'Bình tĩnh', 'Đang quán chiếu', 'Cần thực tập thêm'] as JournalEntry['mood'][]).map(
                  (m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMood(m)}
                      className="text-xs px-3 py-1.5 rounded-full border cursor-pointer transition"
                      style={{
                        backgroundColor: mood === m ? 'var(--accent-saffron)' : 'var(--bg-secondary)',
                        borderColor: mood === m ? 'var(--accent-saffron)' : 'var(--border-subtle)',
                        color: mood === m ? '#ffffff' : 'var(--text-secondary)',
                      }}
                    >
                      {m}
                    </button>
                  )
                )}
              </div>
            </div>

            <button
              onClick={handleSave}
              className="w-full py-3.5 rounded-2xl font-semibold text-white cursor-pointer transition hover:opacity-95"
              style={{ backgroundColor: 'var(--accent-leaf)' }}
            >
              {isCompleted ? 'Cập nhật Nhật ký & Hoàn thành lại' : 'Hoàn thành Bài Học & Lưu Nhật Ký'}
            </button>
          </>
        )}
      </section>
    </div>
  );
}
