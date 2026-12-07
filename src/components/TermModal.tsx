import { AlertTriangle, BookOpen, Lightbulb, X } from 'lucide-react';
import type { DictionaryTerm } from '../types/dharma';

interface TermModalProps {
  term: DictionaryTerm | null;
  onClose: () => void;
}

export function TermModal({ term, onClose }: TermModalProps) {
  if (!term) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl max-h-[85vh] overflow-y-auto border"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-primary)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <span
              className="inline-block text-xs font-medium px-2.5 py-1 rounded-full mb-2"
              style={{
                backgroundColor: 'var(--accent-leaf-soft)',
                color: 'var(--accent-leaf)',
              }}
            >
              {term.category}
            </span>
            <h3 className="text-xl font-bold font-serif-sutra">{term.term}</h3>
            {term.paliOrSanskrit && (
              <p className="text-xs italic mt-0.5" style={{ color: 'var(--text-muted)' }}>
                Pali / Sanskrit: {term.paliOrSanskrit}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:opacity-80 cursor-pointer"
            style={{ backgroundColor: 'var(--bg-secondary)' }}
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-sm leading-relaxed">
          <div
            className="p-3.5 rounded-2xl font-medium"
            style={{
              backgroundColor: 'var(--accent-saffron-soft)',
              color: 'var(--text-primary)',
            }}
          >
            {term.shortMeaning}
          </div>

          <div>
            <div className="flex items-center gap-1.5 font-semibold mb-1" style={{ color: 'var(--accent-leaf)' }}>
              <BookOpen className="w-4 h-4" />
              <span>Giải nghĩa chi tiết</span>
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>{term.detailedMeaning}</p>
          </div>

          <div
            className="p-3.5 rounded-2xl border"
            style={{
              backgroundColor: 'var(--bg-card-muted)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex items-center gap-1.5 font-semibold mb-1" style={{ color: 'var(--accent-saffron)' }}>
              <Lightbulb className="w-4 h-4" />
              <span>Ví dụ đời sống</span>
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>{term.lifeExample}</p>
          </div>

          <div
            className="p-3.5 rounded-2xl"
            style={{
              backgroundColor: 'var(--accent-warning-soft)',
            }}
          >
            <div className="flex items-center gap-1.5 font-semibold mb-1" style={{ color: 'var(--accent-warning)' }}>
              <AlertTriangle className="w-4 h-4" />
              <span>Hiểu lầm thường gặp</span>
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>{term.commonMisconception}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
