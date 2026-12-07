import {
  AlertTriangle,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Compass,
  ExternalLink,
  HeartHandshake,
  Lightbulb,
  MessageCircleHeart,
  NotebookTabs,
  Send,
  Sparkles,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  QA_TOPICS,
  SITUATION_PRESETS,
  buildDynamicAdviceFromResponse,
  matchQAOffline,
  matchSituationStrict,
  stripInlineCitations,
} from '../data/advisor';
import { DICTIONARY_TERMS } from '../data/dictionary';
import { SUTRA_LESSONS } from '../data/lessons';
import type { DictionaryTerm, NotebookConfig, SituationAdvice, SutraLesson } from '../types/dharma';

interface AdvisorTabProps {
  geminiApiKey?: string;
  notebookConfig?: NotebookConfig;
  onSelectActiveNotebook?: (id: string) => void;
  onSelectTerm: (term: DictionaryTerm) => void;
  onOpenLesson: (lesson: SutraLesson) => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'teacher';
  text: string;
  relatedTerms?: string[];
  citations?: string[];
  sourceLabel?: string;
}

export function AdvisorTab({
  geminiApiKey,
  notebookConfig,
  onSelectActiveNotebook,
  onSelectTerm,
  onOpenLesson,
}: AdvisorTabProps) {
  const [mode, setMode] = useState<'situation' | 'chat'>('situation');
  const [situationInput, setSituationInput] = useState('');
  const [showSituationPresets, setShowSituationPresets] = useState(false);
  const [hasConsulted, setHasConsulted] = useState(false);
  const [activeAdvice, setActiveAdvice] = useState<Partial<SituationAdvice> | null>(null);
  const [aiCustomAdvice, setAiCustomAdvice] = useState<string | null>(null);
  const [adviceSourceLabel, setAdviceSourceLabel] = useState<string>('');
  const [notebookConvId, setNotebookConvId] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const responseCacheRef = useRef<
    Map<string, { text: string; source: string; conversationId?: string }>
  >(new Map());

  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'teacher',
      text: 'Chào con. Hôm nay tâm con thế nào? Con có thể hỏi Thầy bất kỳ điều gì về Phật pháp, cách hiểu một bài kinh, hay chia sẻ một chuyện đang làm con băn khoăn trong cuộc sống.',
      relatedTerms: ['chanh-niem', 'tu-dieu-de'],
    },
  ]);

  const notebooks = notebookConfig?.notebooks || [];
  const activeNotebook =
    notebooks.find((n) => n.id === notebookConfig?.activeNotebookId) || notebooks[0];
  const effectiveLength = activeNotebook?.responseLength || notebookConfig?.defaultResponseLength || 'vua';
  const effectiveInstruction =
    activeNotebook?.instruction?.trim() || notebookConfig?.defaultInstruction?.trim() || '';

  // Pre-warm bridge connection when AdvisorTab opens
  useEffect(() => {
    const endpoint = activeNotebook?.webhookEndpoint?.trim();
    if (!notebookConfig?.enabled || !endpoint) return;
    const healthUrl = endpoint.replace(/\/api\/notebook\/ask\/?$/, '/health');
    fetch(healthUrl, { method: 'GET' }).catch(() => {});
  }, [notebookConfig?.enabled, activeNotebook?.webhookEndpoint]);

  const queryNotebookOrGemini = async (
    prompt: string,
    useConversationId?: string
  ): Promise<{ text: string; source: string; citations?: string[]; conversationId?: string } | null> => {
    const cacheKey = `${activeNotebook?.id || 'default'}|${effectiveLength}|${effectiveInstruction}|${prompt.trim().toLowerCase()}`;
    if (!useConversationId && responseCacheRef.current.has(cacheKey)) {
      return responseCacheRef.current.get(cacheKey)!;
    }

    // 1. Try Owner's connected Gemini Notebook Webhook / Bridge (e.g. bridge/notebook_bridge.py)
    if (notebookConfig?.enabled && activeNotebook?.webhookEndpoint?.trim()) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 30000);
      try {
        const res = await fetch(activeNotebook.webhookEndpoint.trim(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            question: prompt,
            notebookUrl: activeNotebook.notebookUrl || '',
            notebookName: activeNotebook.name || '',
            conversationId: useConversationId,
            responseLength: effectiveLength,
            instruction: effectiveInstruction,
          }),
        });
        clearTimeout(timer);
        if (res.ok) {
          const data = await res.json();
          const answer = data?.answer || data?.text || data?.reply || data?.response;
          if (answer) {
            const cleaned = {
              text: stripInlineCitations(String(answer)),
              source: `Phản hồi từ Gemini Notebook: ${activeNotebook.name}`,
              conversationId: data?.conversationId || useConversationId,
            };
            if (!useConversationId) {
              responseCacheRef.current.set(cacheKey, cleaned);
            }
            return cleaned;
          }
        }
      } catch {
        clearTimeout(timer);
        // fallback below
      }
    }

    // 2. Try Gemini API grounded on Owner's Notebook context (if configured)
    if (!geminiApiKey?.trim()) return null;
    try {
      const lengthGuide =
        effectiveLength === 'ngan'
          ? 'Trả lời ngắn gọn trong 3-5 câu hoặc 3 ý chính.'
          : effectiveLength === 'chi-tiet'
            ? 'Trả lời chi tiết, phân tích sâu và có các bước thực hành cụ thể.'
            : 'Trả lời vừa phải (2-3 đoạn ngắn), rõ ràng và dễ ứng dụng.';
      const notebookGrounding =
        notebookConfig?.enabled && activeNotebook?.groundedContext?.trim()
          ? `\n\nHãy ưu tiên trả lời dựa trên tài liệu từ Gemini Notebook "${activeNotebook.name}" sau đây:\n"""\n${activeNotebook.groundedContext.trim()}\n"""`
          : '';

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiApiKey.trim()}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: {
              parts: [
                {
                  text:
                    `${effectiveInstruction || 'Bạn là một vị Thầy giảng Phật pháp từ bi, trí tuệ, gần gũi, thực tế (tinh thần Kinh Rừng Sīsapā / Siṃsapā - Nắm Lá Trong Tay).'} ${lengthGuide}` +
                    notebookGrounding,
                },
              ],
            },
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );
      if (!res.ok) return null;
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) return null;
      return {
        text: stripInlineCitations(text),
        source:
          notebookConfig?.enabled && activeNotebook?.groundedContext?.trim()
            ? `Phản hồi từ tri thức Notebook: ${activeNotebook.name}`
            : 'Phản hồi từ Trợ lý AI Phật Pháp',
      };
    } catch {
      return null;
    }
  };

  const handleAnalyzeSituation = async (textOverride?: string) => {
    const query = (textOverride ?? situationInput).trim();
    if (!query) return;

    const matched = matchSituationStrict(query);
    setHasConsulted(true);
    setActiveAdvice(matched);
    setAiCustomAdvice(null);
    setAdviceSourceLabel('');

    const shouldCallRemote =
      Boolean(geminiApiKey?.trim()) ||
      Boolean(notebookConfig?.enabled && activeNotebook?.webhookEndpoint?.trim());

    if (shouldCallRemote) {
      setLoading(true);
      const result = await queryNotebookOrGemini(
        `Người học đang gặp tình huống sau trong cuộc sống: "${query}". Hãy soi chiếu tình huống này dưới góc nhìn Phật giáo: (1) Gốc rễ tâm lý đang vận hành, (2) Giáo lý/khái niệm cần áp dụng, (3) 3 bước thực hành ngay, (4) Cảnh báo hiểu lầm cần tránh.`
      );
      if (result) {
        setAiCustomAdvice(result.text);
        setAdviceSourceLabel(result.source);
        setActiveAdvice(buildDynamicAdviceFromResponse(query, result.text));
      }
      setLoading(false);
    } else if (!matched) {
      // Nếu không nối mạng và không khớp preset nào, vẫn tìm theo từ khóa trong phản hồi offline
      const dynamicOnly = buildDynamicAdviceFromResponse(query, '');
      setActiveAdvice(dynamicOnly);
    }
  };

  const handleSendChat = async (textOverride?: string) => {
    const query = (textOverride ?? chatInput).trim();
    if (!query) return;

    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: 'user', text: query };
    setMessages((prev) => [...prev, userMsg]);
    setChatInput('');

    const offline = matchQAOffline(query);
    let replyText = offline.answer;
    let relatedTerms = offline.relatedTerms;
    let sourceLabel: string | undefined;

    const shouldCallRemote =
      Boolean(geminiApiKey?.trim()) ||
      Boolean(notebookConfig?.enabled && activeNotebook?.webhookEndpoint?.trim());

    if (shouldCallRemote) {
      setLoading(true);
      const result = await queryNotebookOrGemini(query, notebookConvId);
      if (result) {
        replyText = result.text;
        sourceLabel = result.source;
        const dynamicAdvice = buildDynamicAdviceFromResponse(query, result.text);
        relatedTerms = dynamicAdvice?.coreConcepts?.map((c) => c.termId) || [];
        if (result.conversationId) {
          setNotebookConvId(result.conversationId);
        }
      }
      setLoading(false);
    }

    const teacherMsg: ChatMessage = {
      id: `t-${Date.now()}`,
      role: 'teacher',
      text: replyText,
      relatedTerms,
      sourceLabel,
    };
    setMessages((prev) => [...prev, teacherMsg]);
  };

  const relatedLesson = activeAdvice?.relatedLessonId
    ? SUTRA_LESSONS.find((l) => l.id === activeAdvice.relatedLessonId)
    : undefined;

  return (
    <div className="space-y-5 pb-8">
      <div>
        <h2 className="text-2xl font-bold font-serif-sutra">Hỏi Thầy &amp; Tư Vấn Tình Huống</h2>
        <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
          Soi chiếu vấn đề đời sống dưới góc nhìn Chánh Pháp, hoặc hỏi đáp giáo lý như có Thầy bên cạnh.
        </p>

        {notebookConfig?.enabled && activeNotebook && (
          <div
            className="mt-3 p-3 rounded-2xl border space-y-2 text-xs"
            style={{
              backgroundColor: 'var(--accent-leaf-soft)',
              borderColor: 'var(--accent-leaf)',
              color: 'var(--accent-leaf)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-semibold">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0 shadow-[0_0_6px_rgba(16,185,129,0.75)]" />
                <NotebookTabs className="w-4 h-4 shrink-0" />
                <span>{activeNotebook.name}</span>
              </span>
              {activeNotebook.notebookUrl && (
                <a
                  href={activeNotebook.notebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline font-semibold"
                >
                  <span>Mở Notebook</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>

            {notebooks.length > 1 && onSelectActiveNotebook && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {notebooks.map((nb) => {
                  const active = nb.id === activeNotebook.id;
                  return (
                    <button
                      key={nb.id}
                      onClick={() => {
                        onSelectActiveNotebook(nb.id);
                        setNotebookConvId(undefined);
                      }}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border cursor-pointer transition"
                      style={{
                        backgroundColor: active ? 'var(--accent-leaf)' : 'var(--bg-card)',
                        borderColor: 'var(--accent-leaf)',
                        color: active ? '#ffffff' : 'var(--accent-leaf)',
                      }}
                    >
                      {active && (
                        <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                      )}
                      <span>{nb.name}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Mode Switcher */}
      <div
        className="grid grid-cols-2 p-1 rounded-2xl border"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <button
          onClick={() => setMode('situation')}
          className="py-2.5 px-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition"
          style={{
            backgroundColor: mode === 'situation' ? 'var(--bg-card)' : 'transparent',
            color: mode === 'situation' ? 'var(--accent-leaf)' : 'var(--text-muted)',
          }}
        >
          <Compass className="w-4 h-4" />
          <span>Tư Vấn Tình Huống</span>
        </button>
        <button
          onClick={() => setMode('chat')}
          className="py-2.5 px-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition"
          style={{
            backgroundColor: mode === 'chat' ? 'var(--bg-card)' : 'transparent',
            color: mode === 'chat' ? 'var(--accent-saffron)' : 'var(--text-muted)',
          }}
        >
          <MessageCircleHeart className="w-4 h-4" />
          <span>Hỏi Đáp Cùng Thầy</span>
        </button>
      </div>

      {mode === 'situation' ? (
        <div className="space-y-5">
          {/* Input box */}
          <div
            className="rounded-3xl p-5 border space-y-3"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="block text-sm font-semibold">
                Bạn đang gặp tình huống gì muốn nhìn dưới góc độ đạo Phật?
              </label>
              <button
                type="button"
                onClick={() => setShowSituationPresets((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold cursor-pointer transition hover:opacity-85"
                style={{
                  backgroundColor: showSituationPresets ? 'var(--accent-saffron-soft)' : 'var(--bg-card-muted)',
                  borderColor: showSituationPresets ? 'var(--accent-saffron)' : 'var(--border-subtle)',
                  color: showSituationPresets ? 'var(--accent-saffron)' : 'var(--text-secondary)',
                }}
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>Gợi ý tình huống thường gặp</span>
                {showSituationPresets ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>

            {showSituationPresets && (
              <div
                className="p-3 rounded-2xl border flex flex-wrap gap-2"
                style={{ backgroundColor: 'var(--bg-card-muted)', borderColor: 'var(--border-subtle)' }}
              >
                {SITUATION_PRESETS.map((sit) => (
                  <button
                    key={sit.id}
                    type="button"
                    onClick={() => {
                      setSituationInput(sit.title);
                      setHasConsulted(true);
                      setActiveAdvice(sit);
                      setAiCustomAdvice(null);
                      setShowSituationPresets(false);
                    }}
                    className="text-xs px-3 py-1.5 rounded-full border cursor-pointer transition hover:opacity-85 text-left"
                    style={{
                      backgroundColor: activeAdvice?.id === sit.id ? 'var(--accent-saffron-soft)' : 'var(--bg-card)',
                      borderColor: activeAdvice?.id === sit.id ? 'var(--accent-saffron)' : 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {sit.title}
                  </button>
                ))}
              </div>
            )}

            <textarea
              rows={3}
              value={situationInput}
              onChange={(e) => setSituationInput(e.target.value)}
              placeholder="Ví dụ: Mình đang rất ấm ức vì đồng nghiệp hiểu lầm, hoặc mình lo lắng mất ngủ về tài chính..."
              className="w-full rounded-2xl p-3.5 text-sm border outline-none resize-none"
              style={{
                backgroundColor: 'var(--bg-card-muted)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {notebookConfig?.enabled && activeNotebook?.webhookEndpoint
                  ? `Đang nối Gemini Notebook: ${activeNotebook.name}`
                  : geminiApiKey
                    ? 'Đang bật AI Gemini hỗ trợ sâu'
                    : 'Hoạt động ngoại tuyến tức thì (Chủ App có thể nối Gemini Notebook trong Cài đặt)'}
              </span>
              <button
                onClick={() => handleAnalyzeSituation()}
                disabled={loading}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold text-white cursor-pointer transition hover:opacity-95"
                style={{ backgroundColor: 'var(--accent-leaf)' }}
              >
                <Sparkles className="w-4 h-4" />
                <span>{loading ? 'Đang quán chiếu...' : 'Xin Góc Nhìn Phật Pháp'}</span>
              </button>
            </div>
          </div>

          {/* Instant loading indicator while waiting for NotebookLM */}
          {loading && !aiCustomAdvice && (
            <div
              className="rounded-3xl p-5 border animate-pulse space-y-2"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <p className="text-xs font-semibold" style={{ color: 'var(--accent-leaf)' }}>
                Đang hỏi {activeNotebook?.name || 'Notebook'}...
              </p>
              <div className="h-3 rounded-full w-3/4" style={{ backgroundColor: 'var(--bg-secondary)' }} />
              <div className="h-3 rounded-full w-1/2" style={{ backgroundColor: 'var(--bg-secondary)' }} />
            </div>
          )}

          {/* AI / Notebook Custom Response if available */}
          {aiCustomAdvice && (
            <div
              className="rounded-3xl p-5 border space-y-2"
              style={{
                backgroundColor: 'var(--accent-saffron-soft)',
                borderColor: 'var(--accent-saffron)',
              }}
            >
              <div className="flex items-center gap-2 font-bold text-sm" style={{ color: 'var(--accent-saffron)' }}>
                <Sparkles className="w-4 h-4" />
                <span>{adviceSourceLabel || 'Lời Thầy Tư Vấn Riêng Cho Tình Huống Của Bạn'}</span>
              </div>
              <p className="text-sm whitespace-pre-line leading-relaxed">{aiCustomAdvice}</p>
            </div>
          )}

          {/* Structured Dharma Guidance Card — shown only when matching content exists */}
          {hasConsulted && activeAdvice && (
            <div
              className="rounded-3xl p-5 sm:p-6 border space-y-4"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div>
                <span
                  className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-2"
                  style={{ backgroundColor: 'var(--accent-leaf-soft)', color: 'var(--accent-leaf)' }}
                >
                  Gợi ý ứng dụng giáo lý
                </span>
                {activeAdvice.title && (
                  <h3 className="text-lg font-bold font-serif-sutra">{activeAdvice.title}</h3>
                )}
              </div>

              {activeAdvice.psychologicalRoot && (
                <div className="p-4 rounded-2xl" style={{ backgroundColor: 'var(--bg-card-muted)' }}>
                  <p className="text-xs font-bold uppercase mb-1" style={{ color: 'var(--accent-saffron)' }}>
                    Nhận diện gốc rễ tâm lý
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {activeAdvice.psychologicalRoot}
                  </p>
                </div>
              )}

              {activeAdvice.coreConcepts && activeAdvice.coreConcepts.length > 0 && (
                <div>
                  <p className="text-xs font-bold uppercase mb-2" style={{ color: 'var(--accent-leaf)' }}>
                    Giáo lý &amp; Khái niệm cần dùng (bấm để xem nghĩa)
                  </p>
                  <div className="space-y-2">
                    {activeAdvice.coreConcepts.map((c, idx) => {
                      const foundTerm = DICTIONARY_TERMS.find((t) => t.id === c.termId);
                      return (
                        <div
                          key={idx}
                          className="p-3.5 rounded-2xl border flex items-start justify-between gap-3"
                          style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-card)' }}
                        >
                          <div>
                            <p className="font-semibold text-sm">{c.label}</p>
                            <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                              {c.why}
                            </p>
                          </div>
                          {foundTerm && (
                            <button
                              onClick={() => onSelectTerm(foundTerm)}
                              className="text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 cursor-pointer"
                              style={{
                                backgroundColor: 'var(--accent-leaf-soft)',
                                color: 'var(--accent-leaf)',
                              }}
                            >
                              Tra từ
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeAdvice.immediateSteps && activeAdvice.immediateSteps.length > 0 && (
                <div>
                  <p className="text-xs font-bold uppercase mb-2" style={{ color: 'var(--accent-leaf)' }}>
                    Thực hành ngay lúc này
                  </p>
                  <ul className="space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {activeAdvice.immediateSteps.map((step, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <HeartHandshake className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-leaf)' }} />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeAdvice.misconceptionWarning && (
                <div className="p-3.5 rounded-2xl flex items-start gap-2.5" style={{ backgroundColor: 'var(--accent-warning-soft)' }}>
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-warning)' }} />
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                    <strong>Lưu ý tránh hiểu sai: </strong>
                    {activeAdvice.misconceptionWarning}
                  </p>
                </div>
              )}

              {relatedLesson && (
                <button
                  onClick={() => onOpenLesson(relatedLesson)}
                  className="w-full py-3 px-4 rounded-2xl border text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--accent-leaf-soft)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--accent-leaf)',
                  }}
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Đọc bài kinh liên quan: {relatedLesson.title}</span>
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        /* Chat Mode */
        <div
          className="rounded-3xl border flex flex-col overflow-hidden"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-subtle)',
            height: '65vh',
            minHeight: '420px',
          }}
        >
          {/* Suggested Questions */}
          <div
            className="p-3 border-b flex gap-2 overflow-x-auto"
            style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-card-muted)' }}
          >
            {QA_TOPICS.map((qa, i) => (
              <button
                key={i}
                onClick={() => handleSendChat(qa.question)}
                className="text-xs px-3 py-1.5 rounded-full border shrink-0 cursor-pointer hover:opacity-85"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                {qa.question}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className="max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line"
                  style={{
                    backgroundColor: msg.role === 'user' ? 'var(--accent-leaf)' : 'var(--bg-card-muted)',
                    color: msg.role === 'user' ? '#ffffff' : 'var(--text-primary)',
                  }}
                >
                  {msg.sourceLabel && (
                    <p className="text-[11px] font-bold mb-1.5" style={{ color: 'var(--accent-saffron)' }}>
                      {msg.sourceLabel}
                    </p>
                  )}
                  {msg.text}
                </div>

                {msg.relatedTerms && msg.relatedTerms.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {msg.relatedTerms.map((tid) => {
                      const t = DICTIONARY_TERMS.find((item) => item.id === tid);
                      if (!t) return null;
                      return (
                        <button
                          key={tid}
                          onClick={() => onSelectTerm(t)}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-full border cursor-pointer"
                          style={{
                            backgroundColor: 'var(--accent-leaf-soft)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--accent-leaf)',
                          }}
                        >
                          Tra từ: {t.term}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="text-xs italic" style={{ color: 'var(--text-muted)' }}>
                Thầy đang soạn lời giải đáp...
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendChat();
            }}
            className="p-3 border-t flex items-center gap-2"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Hỏi Thầy về giáo lý, cách thực tập hoặc băn khoăn của bạn..."
              className="flex-1 px-4 py-2.5 rounded-2xl text-sm border outline-none"
              style={{
                backgroundColor: 'var(--bg-card-muted)',
                borderColor: 'var(--border-subtle)',
              }}
            />
            <button
              type="submit"
              disabled={loading}
              className="p-3 rounded-2xl text-white cursor-pointer"
              style={{ backgroundColor: 'var(--accent-saffron)' }}
              aria-label="Gửi câu hỏi"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
