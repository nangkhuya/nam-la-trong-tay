import { DICTIONARY_TERMS } from './dictionary';
import { SUTRA_LESSONS } from './lessons';
import type { SituationAdvice } from '../types/dharma';

export const SITUATION_PRESETS: SituationAdvice[] = [
  {
    id: 'sit-anger',
    title: 'Bị đồng nghiệp nói xấu hoặc đối xử bất công, thấy rất ấm ức',
    keywords: ['gian', 'uc', 'bat cong', 'noi xau', 'dong nghiep', 'xuc pham', 'tuc', 'oan', 'cai nhau'],
    psychologicalRoot:
      'Cảm giác ấm ức sinh ra từ hai lớp: sự việc bên ngoài (Mũi tên 1) và sự tự ái của bản ngã muốn bảo vệ hình ảnh "tôi phải được tôn trọng" (Mũi tên 2), kèm theo tâm Sân muốn phản kháng.',
    coreConcepts: [
      {
        termId: 'hai-mui-ten',
        label: 'Kinh Hai Mũi Tên & Quán Thọ',
        why: 'Tách biệt lời nói của họ (sự kiện) khỏi câu chuyện tự dằn vặt trong đầu bạn.',
      },
      {
        termId: 'nhan-nhuc',
        label: 'Nhẫn Nhục có Trí Tuệ',
        why: 'Dừng lại để không nói lời nóng nảy làm tình hình tệ hơn, nhưng vẫn giữ ranh giới rõ ràng.',
      },
      {
        termId: 'nghiep',
        label: 'Quán Nghiệp (Kamma)',
        why: 'Ai gieo lời chia rẽ thì chính họ đang sống trong tâm bất an; bạn không cần ôm cục than nóng đó.',
      },
    ],
    immediateSteps: [
      'Tạm dừng phản hồi ngay lập tức: hít thở chậm 5 nhịp và thả lỏng vùng vai, hàm.',
      'Tự hỏi: "Mình cần làm rõ sự việc để bảo vệ công việc, hay chỉ đang muốn thắng thua cảm xúc?"',
      'Nếu cần trao đổi lại, hãy nói vào thời điểm cả hai bình tĩnh, tập trung vào sự thật công việc thay vì công kích cá nhân.',
    ],
    misconceptionWarning:
      'Đừng hiểu nhầm "nhẫn nhục" là im lặng chịu oan ức mãi rồi ôm hận trong lòng. Bạn hoàn toàn có quyền trao đổi thẳng thắn, lịch sự để bảo vệ sự thật.',
    relatedLessonId: 'dap-tat-lua-gian-day7',
  },
  {
    id: 'sit-anxiety',
    title: 'Lo lắng quá mức về tương lai, tài chính hoặc công việc',
    keywords: ['lo lang', 'so hai', 'tuong lai', 'tai chinh', 'tien', 'ap luc', 'stress', 'mat ngu', 'bat an'],
    psychologicalRoot:
      'Tâm đang rời bỏ giây phút hiện tại để chạy vào các kịch bản giả định trong tương lai (Vọng tưởng), cộng với nhu cầu kiểm soát tuyệt đối mọi rủi ro (Hữu ái).',
    coreConcepts: [
      {
        termId: 'chanh-niem',
        label: 'Chánh Niệm (Trở về hiện tại)',
        why: 'Kéo năng lượng từ những lo âu chưa xảy ra về lại đôi tay và hơi thở ngay lúc này.',
      },
      {
        termId: 'vo-thuong',
        label: 'Vô Thường',
        why: 'Khó khăn hiện tại cũng đang biến đổi, và lo lắng không thể thay thế cho hành động thực tế.',
      },
      {
        termId: 'buong-xa',
        label: 'Buông Xả (Làm hết sức, nhẹ kết quả)',
        why: 'Tập trung 100% vào phần mình kiểm soát được hôm nay, buông phần lo âu ngoài tầm tay.',
      },
    ],
    immediateSteps: [
      'Đặt tay lên bụng, theo dõi 10 hơi thở vào - ra thật êm để cắt cơn hoảng loạn thần kinh.',
      'Viết ra giấy 1 việc nhỏ nhất bạn có thể làm NGAY HÔM NAY để cải thiện tình hình (ví dụ: rà soát chi tiêu, gửi 1 email).',
      'Những kịch bản "lỡ như..." chưa có thật thì tạm gác lại, không nuôi dưỡng chúng trước giờ ngủ.',
    ],
    misconceptionWarning:
      'Thực hành "biết đủ" và "buông xả" không có nghĩa là lười biếng bỏ mặc tài chính. Ta vẫn lập kế hoạch cẩn thận, chỉ buông bỏ sự hoảng loạn vô ích.',
    relatedLessonId: 'anapanasati-day3',
  },
  {
    id: 'sit-family',
    title: 'Mâu thuẫn với cha mẹ, bạn đời hoặc con cái vì bất đồng quan điểm',
    keywords: ['gia dinh', 'cha me', 'bo me', 'vo chong', 'con cai', 'nguoi than', 'mau thuan', 'khong hieu'],
    psychologicalRoot:
      'Ta thường kỳ vọng người thân phải suy nghĩ và cư xử giống hệt mình ("vì thương nên phải nghe tôi"). Khi kỳ vọng không khớp, tâm Sân và cảm giác cô đơn khởi lên.',
    coreConcepts: [
      {
        termId: 'tu-bi-hy-xa',
        label: 'Tâm Từ & Lắng Nghe Sâu',
        why: 'Nhìn thấy nỗi lo hoặc thói quen thế hệ ẩn sau lời nói khó nghe của người thân.',
      },
      {
        termId: 'duyen-khoi',
        label: 'Duyên Khởi',
        why: 'Mỗi người lớn lên trong hoàn cảnh, nỗi sợ và giáo dục khác nhau nên góc nhìn khác nhau là tự nhiên.',
      },
      {
        termId: 'tu-dieu-de',
        label: 'Chánh Ngữ',
        why: 'Nói sự thật nhưng bằng âm điệu dịu dàng, tránh lời nói làm tổn thương tình thân.',
      },
    ],
    immediateSteps: [
      'Khi cuộc nói chuyện bắt đầu căng thẳng, chủ động nói: "Con/em cần nghỉ 15 phút để bình tĩnh rồi mình nói tiếp nhé."',
      'Thử lắng nghe 3 phút không ngắt lời, không chuẩn bị câu phản bác, chỉ để hiểu họ đang sợ điều gì.',
      'Chọn giữ hòa khí và tình thương quan trọng hơn việc chứng minh mình đúng 100%.',
    ],
    misconceptionWarning:
      'Hiếu thảo hay chung thủy không đồng nghĩa với việc để bạo hành tinh thần kéo dài. Yêu thương chân thật luôn đi kèm tôn trọng lẫn nhau.',
    relatedLessonId: 'thien-sinh-day8',
  },
  {
    id: 'sit-loss',
    title: 'Đau buồn vì mất mát, chia tay hoặc thất bại nặng nề',
    keywords: ['chia tay', 'mat mat', 'buon', 'that bai', 'dau kho', 'co don', 'nho nhung', 'khong buong'],
    psychologicalRoot:
      'Nỗi đau sâu sắc khi một điều ta gắn bó lâu ngày thay đổi hoặc rời đi (Ái biệt ly khổ — một trong 8 khổ của đời người).',
    coreConcepts: [
      {
        termId: 'vo-thuong',
        label: 'Vô Thường',
        why: 'Giúp ta hiểu chia ly và biến đổi là quy luật tự nhiên, không phải lỗi lầm riêng của bạn.',
      },
      {
        termId: 'tu-bi-hy-xa',
        label: 'Tâm Bi với Chính Mình',
        why: 'Ôm ấp trái tim đang tổn thương như người mẹ ôm đứa con, không ép mình phải mạnh mẽ ngay.',
      },
      {
        termId: 'kho',
        label: 'Hai Mũi Tên',
        why: 'Cho phép mình khóc và buồn (Mũi tên 1), nhưng tránh tự trách "mình vô dụng" (Mũi tên 2).',
      },
    ],
    immediateSteps: [
      'Cho phép bản thân buồn trong chánh niệm: cảm nhận nỗi buồn ở ngực hay cổ họng như một đám mây đang đi qua.',
      'Chăm sóc thân thể cơ bản: ăn ấm, ngủ đủ, đi bộ dưới ánh nắng nhẹ.',
      'Nhớ rằng nỗi đau hiện tại cũng vô thường — từng ngày trôi qua, sức chịu đựng và sự bình an sẽ dần trở lại.',
    ],
    misconceptionWarning:
      'Đừng dùng chữ "buông bỏ" để ép mình phải quên ngay lập tức. Chữa lành cần thời gian và sự tử tế với chính mình.',
    relatedLessonId: 'hai-mui-ten-day5',
  },
  {
    id: 'sit-burnout',
    title: 'Chán nản, mất động lực sống hoặc kiệt sức vì công việc',
    keywords: ['chan nan', 'met moi', 'kiet suc', 'mat dong luc', 'vo nghia', 'burnout', 'lam viec'],
    psychologicalRoot:
      'Thân tâm bị vắt kiệt vì chạy theo thành tích, so sánh với người khác, hoặc làm việc trong trạng thái "tâm không có mặt ở hiện tại".',
    coreConcepts: [
      {
        termId: 'chanh-niem',
        label: 'Chánh Niệm Trong Từng Việc Nhỏ',
        why: 'Tìm lại niềm vui giản dị khi uống trà, đi bộ, thay vì chờ đến khi đạt mục tiêu lớn mới vui.',
      },
      {
        termId: 'tu-dieu-de',
        label: 'Trung Đạo (Không cực đoan)',
        why: 'Dây đàn căng quá sẽ đứt, chùng quá không kêu — cần cân bằng giữa nỗ lực và nghỉ ngơi.',
      },
    ],
    immediateSteps: [
      'Tạm ngưng so sánh mình với người khác trên mạng xã hội trong 3 ngày.',
      'Thực tập 15 phút "không làm gì cả" mỗi ngày: chỉ ngồi thở và nhìn cây cối hoặc bầu trời.',
      'Kết nối lại với ý nghĩa ban đầu: công việc này giúp ích gì cho cuộc sống của mình và mọi người?',
    ],
    misconceptionWarning:
      'Tu tập không phải là lúc nào cũng gồng mình tinh tấn không nghỉ. Nghỉ ngơi có chánh niệm chính là một phần của tu tập.',
    relatedLessonId: 'tu-niem-xu-day11',
  },
];

export const QA_TOPICS: { question: string; keywords: string[]; answer: string; relatedTerms: string[] }[] = [
  {
    question: 'Người mới bắt đầu nên học Phật từ đâu để không bị rối?',
    keywords: ['moi bat dau', 'bat dau', 'nhap mon', 'hoc tu dau', 'so co'],
    answer:
      'Như tinh thần Kinh Rừng Sīsapā (Siṃsapā — "Nắm Lá Trong Tay"), người mới không cần đọc ngay những bộ kinh triết lý đồ sộ. Hãy bắt đầu từ 3 bước gọn nhẹ:\n1. Hiểu Tứ Diệu Đế để biết gốc rễ khổ đau nằm ở tâm bám víu.\n2. Thực tập 5–10 phút Quán Niệm Hơi Thở mỗi ngày để tâm lắng dịu.\n3. Tập giữ 5 Giới căn bản (không hại sinh mạng, không lấy của không cho, chung thủy, nói thật, giữ tỉnh táo) như chiếc áo giáp bảo vệ hạnh phúc gia đình.',
    relatedTerms: ['tu-dieu-de', 'chanh-niem', 'ngu-gioi'],
  },
  {
    question: 'Tọa thiền và Niệm Phật khác nhau thế nào? Nên chọn cách nào?',
    keywords: ['toa thien', 'niem phat', 'khac nhau', 'chon cach nao', 'thien'],
    answer:
      'Cả hai đều là phương tiện giúp tâm lắng dịu và trở về hiện tại (Chánh niệm & Chánh định). Nếu bạn hợp với sự yên tĩnh, thích quan sát hơi thở và cảm giác trên thân -> hãy thực tập Quán Niệm Hơi Thở (Thiền). Nếu tâm bạn hay suy nghĩ miên man, cần một điểm tựa âm thanh và lòng tôn kính -> hãy Niệm Phật chậm rãi, rõ ràng từng tiếng và lắng nghe tiếng niệm đó. Miễn là có tỉnh giác, cả hai đều đưa về một đích bình an.',
    relatedTerms: ['thien-chi-thien-quan', 'chanh-niem', 'tam-bao'],
  },
  {
    question: 'Nghiệp báo có phải là định mệnh không thể thay đổi không?',
    keywords: ['nghiep', 'dinh menh', 'so phan', 'thay doi', 'nhan qua'],
    answer:
      'Hoàn toàn KHÔNG. Đạo Phật phủ nhận thuyết định mệnh (túc mệnh luận). Nghiệp cũ chỉ là những điều kiện bạn đang có ở hiện tại (như hạt giống đã gieo từ trước), nhưng cách bạn phản ứng, nói năng và hành động NGAY LÚC NÀY (Nghiệp mới) hoàn toàn có thể chuyển hóa kết quả tương lai. Giống như một nắm muối bỏ vào ly nước sẽ rất mặn, nhưng bỏ vào dòng sông lớn của lòng từ bi và việc thiện thì vị mặn sẽ nhạt đi rất nhiều.',
    relatedTerms: ['nghiep', 'duyen-khoi', 'chanh-kien'],
  },
  {
    question: 'Làm sao để giữ tâm bình an khi công việc quá bận rộn?',
    keywords: ['ban ron', 'cong viec', 'khong co thoi gian', 'giu tam'],
    answer:
      'Bạn không cần đợi có 1 tiếng rảnh mới tu tập. Hãy áp dụng "Chánh niệm xen kẽ":\n• 3 hơi thở sâu trước khi mở cửa bước vào cuộc họp.\n• Uống một ngụm nước và chỉ biết mình đang uống nước (không nhìn màn hình).\n• Làm từng việc một thay vì đa nhiệm trong hoảng loạn.\nChỉ cần 3–5 khoảng dừng 30 giây như vậy trong ngày, hệ thần kinh của bạn đã được tái tạo đáng kể.',
    relatedTerms: ['chanh-niem', 'tu-dieu-de'],
  },
];

export function normalizeVietnamese(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s]/g, ' ')
    .trim();
}

export function matchSituationOffline(input: string): SituationAdvice {
  const norm = normalizeVietnamese(input);
  let bestMatch = SITUATION_PRESETS[0];
  let bestScore = -1;

  for (const sit of SITUATION_PRESETS) {
    let score = 0;
    for (const kw of sit.keywords) {
      if (norm.includes(kw)) {
        score += kw.split(' ').length * 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = sit;
    }
  }

  return bestMatch;
}

export function matchSituationStrict(input: string): SituationAdvice | null {
  const norm = normalizeVietnamese(input);
  let bestMatch: SituationAdvice | null = null;
  let bestScore = 0;

  for (const sit of SITUATION_PRESETS) {
    let score = 0;
    for (const kw of sit.keywords) {
      if (norm.includes(kw)) {
        score += kw.split(' ').length * 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = sit;
    }
  }

  return bestScore > 0 ? bestMatch : null;
}

export function matchQAOffline(input: string): { answer: string; relatedTerms: string[]; matchedQuestion?: string } {
  const norm = normalizeVietnamese(input);
  let bestQA = QA_TOPICS[0];
  let bestScore = 0;

  for (const qa of QA_TOPICS) {
    let score = 0;
    for (const kw of qa.keywords) {
      if (norm.includes(kw)) {
        score += 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestQA = qa;
    }
  }

  if (bestScore > 0) {
    return {
      answer: bestQA.answer,
      relatedTerms: bestQA.relatedTerms,
      matchedQuestion: bestQA.question,
    };
  }

  // Fallback synthesis using situation matcher
  const sit = matchSituationOffline(input);
  return {
    answer: `Với điều bạn đang trăn trở, góc nhìn Phật pháp gợi ý bạn nương tựa vào:\n\n• Gốc rễ cần nhận diện: ${sit.psychologicalRoot}\n\n• Thực hành ngay: ${sit.immediateSteps.join(' ')}\n\n• Lưu ý tránh hiểu nhầm: ${sit.misconceptionWarning}`,
    relatedTerms: sit.coreConcepts.map((c) => c.termId),
  };
}

/**
 * Ẩn các số chú thích dạng [1], [2,5], [1, 2, 3] từ phản hồi của NotebookLM.
 */
export function stripInlineCitations(text: string): string {
  return text
    .replace(/\s*\[\d+(?:\s*,\s*\d+)*\]/g, '')
    .replace(/[ \t]+([.,;:!?])/g, '$1')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * Đồng bộ các mục gợi ý bên dưới (khái niệm, thực hành, bài kinh liên quan)
 * CHỈ trả về các mục thực sự khớp với câu hỏi / câu phản hồi; không dùng thông tin mặc định.
 */
export function buildDynamicAdviceFromResponse(
  query: string,
  responseText: string
): Partial<SituationAdvice> | null {
  const combinedNorm = normalizeVietnamese(`${query} ${responseText}`);
  const strictPreset = matchSituationStrict(`${query} ${responseText}`);

  // Tìm các thuật ngữ Phật học xuất hiện trong câu hỏi hoặc câu phản hồi
  const matchedTerms = DICTIONARY_TERMS.filter((term) => {
    const cleanTerm = normalizeVietnamese(term.term.replace(/\(.*?\)/g, ''));
    const pali = term.paliOrSanskrit ? normalizeVietnamese(term.paliOrSanskrit) : '';
    return (cleanTerm && combinedNorm.includes(cleanTerm)) || (pali && combinedNorm.includes(pali));
  }).slice(0, 4);

  const dynamicConcepts =
    matchedTerms.length > 0
      ? matchedTerms.map((t) => ({
          termId: t.id,
          label: t.term,
          why: t.shortMeaning,
        }))
      : strictPreset?.coreConcepts;

  // Tìm bài kinh liên quan thực sự khớp
  let bestLessonId: string | undefined = strictPreset?.relatedLessonId;
  let bestLessonScore = 0;
  for (const lesson of SUTRA_LESSONS) {
    let score = 0;
    const titleNorm = normalizeVietnamese(lesson.title.replace(/\(.*?\)/g, ''));
    for (const word of titleNorm.split(' ')) {
      if (word.length > 3 && combinedNorm.includes(word)) score += 1;
    }
    for (const tid of lesson.keyTermIds) {
      if (matchedTerms.some((mt) => mt.id === tid)) score += 2;
    }
    if (score > bestLessonScore) {
      bestLessonScore = score;
      bestLessonId = lesson.id;
    }
  }

  if (bestLessonScore < 2 && !strictPreset) {
    bestLessonId = undefined;
  }

  if (!strictPreset && (!dynamicConcepts || dynamicConcepts.length === 0) && !bestLessonId) {
    return null;
  }

  return {
    title: strictPreset?.title || query,
    psychologicalRoot: strictPreset?.psychologicalRoot,
    coreConcepts: dynamicConcepts,
    immediateSteps: strictPreset?.immediateSteps,
    misconceptionWarning: strictPreset?.misconceptionWarning,
    relatedLessonId: bestLessonId,
  };
}
