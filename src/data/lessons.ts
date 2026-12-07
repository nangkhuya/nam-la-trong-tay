import type { Stage, SutraLesson, SutraTopic } from '../types/dharma';

export const TOPIC_LABELS: Record<SutraTopic, { label: string; color: string }> = {
  'tam-an': { label: 'Tâm An & Chánh Niệm', color: 'leaf' },
  'chuyen-hoa': { label: 'Chuyển Hóa Khổ Đau', color: 'saffron' },
  'quan-he': { label: 'Gia Đình & Quan Hệ', color: 'leaf' },
  'vo-thuong': { label: 'Vô Thường & Buông Xả', color: 'saffron' },
  'tri-tue': { label: 'Trí Tuệ & Duyên Khởi', color: 'leaf' },
  'dao-duc': { label: 'Đạo Đức & Nghiệp Báo', color: 'saffron' },
};

export const STAGES: Stage[] = [
  {
    id: 1,
    title: 'Bậc 1: Nền Tảng Tỉnh Thức',
    subtitle: 'Làm quen Chánh Pháp thiết thực',
    description: 'Những bài kinh ngắn gọn, dễ hiểu về mục đích học Phật, nhận diện khổ và trở về hơi thở.',
    badge: 'Sơ Cơ',
  },
  {
    id: 2,
    title: 'Bậc 2: Chuyển Hóa Tâm & Cảm Xúc',
    subtitle: 'Làm chủ cơn giận, nỗi buồn và lời nói',
    description: 'Ứng dụng giáo lý vào các phản ứng tâm lý hằng ngày, nuôi dưỡng từ bi và bình an.',
    badge: 'Ứng Dụng',
  },
  {
    id: 3,
    title: 'Bậc 3: Trí Tuệ & Duyên Khởi',
    subtitle: 'Nhìn sâu bản chất vô thường, vô ngã',
    description: 'Mở rộng vốn từ Phật học, thấu hiểu nhân duyên để buông bỏ chấp thủ và sống tự tại.',
    badge: 'Trung Cấp',
  },
  {
    id: 4,
    title: 'Bậc 4: Thâm Nhập Kinh Tạng',
    subtitle: 'Thực hành chuyên sâu Tứ Niệm Xứ & Bát Nhã',
    description: 'Những bài kinh dài và sâu sắc hơn, kết hợp quán chiếu liên tục trong mọi oai nghi.',
    badge: 'Nâng Cao',
  },
];

export const SUTRA_LESSONS: SutraLesson[] = [
  {
    id: 'simsapa',
    dayNumber: 1,
    stageId: 1,
    topic: 'tam-an',
    lengthLabel: 'Ngắn',
    durationByLevel: { 'so-co': 10, 'trung-cap': 15, 'nang-cao': 20 },
    title: 'Kinh Rừng Sīsapā (Siṃsapā) — Nắm Lá Trong Tay',
    source: 'Tương Ưng Bộ Kinh (SN 56.31)',
    originalExcerpt:
      'Một thuở nọ, Đức Thế Tôn nắm một ít lá cây Sīsapā trong tay và hỏi các Tỳ-kheo: "Này các Tỳ-kheo, lá trong tay Ta nhiều hay lá trong rừng Sīsapā này nhiều?" — "Bạch Thế Tôn, lá trong tay Ngài thật quá ít, còn lá trong rừng nhiều hơn gấp bội." — "Cũng vậy, điều Ta chứng ngộ thì nhiều như lá trong rừng, điều Ta giảng dạy chỉ ít như nắm lá trong tay, vì những điều ấy hữu ích, đưa đến hết khổ và an lạc."',
    conciseSummary: [
      'Đức Phật không dạy những triết lý viển vông để thỏa mãn trí tò mò, mà chỉ dạy những gì thiết thực.',
      'Mục tiêu tối hậu của việc học Pháp là chuyển hóa khổ đau và nuôi dưỡng bình an ngay trong hiện tại.',
      'Hãy ưu tiên học và hành những điều cốt lõi (như Tứ Diệu Đế) thay vì ôm đồm quá nhiều kiến thức suông.',
    ],
    teacherExplanation: {
      'so-co':
        'Quý thầy thường ví bài kinh này như chiếc la bàn cho người mới học đạo. Đôi khi ta thấy kinh điển quá đồ sộ nên sinh tâm ngán ngại. Đức Phật trấn an rằng: bạn không cần phải thuộc hết cả khu rừng chữ nghĩa mới có thể bớt khổ. Chỉ cần nắm chắc "nắm lá" thiết thực — tức là hiểu mình đang khổ vì đâu và thực hành bớt tham, bớt giận mỗi ngày — là đã đi đúng đường rồi.',
      'trung-cap':
        'Trong Tương Ưng Bộ, bài kinh Rừng Sīsapā (Siṃsapā) đặt ra tiêu chuẩn vàng để chọn lọc điều đáng học: "có liên hệ đến mục đích, căn bản phạm hạnh, đưa đến yểm ly, ly tham, đoạn diệt, an tịnh, thắng trí, giác ngộ". Khi đọc sách hay nghe giảng, người học Pháp cần tự hỏi: kiến thức này có giúp mình bớt cố chấp và thương người hơn không?',
      'nang-cao':
        'Kinh Sīsapā (Siṃsapā) là tuyên ngôn thực dụng tâm linh (spiritual pragmatism) của Đức Phật, tương đồng với Kinh Tiểu Kinh Māluṅkya (MN 63 - ví dụ mũi tên độc). Sự phân biệt giữa "tri thức bác học" (pariyatti thuần túy) và "tri thức đưa đến giải thoát" (paṭipatti - paṭivedha) nhắc nhở hành giả không rơi vào hý luận (papañca), mà quy tụ mọi pháp học về Tứ Thánh Đế ngay trên thân tâm hiện tiền.',
    },
    dailyApplication: [
      'Trước khi tranh luận một vấn đề gì, tự hỏi: "Nói điều này có giúp hai bên bớt căng thẳng và hiểu nhau hơn không?"',
      'Chọn 1 thói quen tốt nhỏ để thực tập đều đặn thay vì đặt ra 10 mục tiêu lớn rồi bỏ dở.',
    ],
    misconceptions: [
      {
        wrongThought: 'Học Phật là phải đọc thuộc thật nhiều kinh sách cao siêu, biết nhiều thuật ngữ Hán-Việt mới là giỏi.',
        wrongPractice: 'Chạy theo sưu tầm sách vở, tranh luận chữ nghĩa hơn thua trên mạng nhưng tâm vẫn đầy sân hận, tự cao.',
        rightUnderstanding: 'Học ít nhưng hiểu sâu và áp dụng được vào 1 tình huống đời thường còn quý hơn thuộc cả tạng kinh mà không sửa mình.',
      },
    ],
    practiceTask: {
      title: 'Chọn "Nắm Lá" cho tuần này',
      duration: '5 phút',
      steps: [
        'Ngồi yên, hít thở chậm 3 hơi sâu.',
        'Viết ra 1 nỗi bất an lớn nhất bạn đang gặp trong tuần này.',
        'Tự nhủ: "Mình học Pháp tuần này là để chăm sóc và chuyển hóa chính nỗi bất an này."',
      ],
    },
    keyTermIds: ['tu-dieu-de', 'chanh-kien', 'kho'],
  },
  {
    id: 'tu-dieu-de-day2',
    dayNumber: 2,
    stageId: 1,
    topic: 'chuyen-hoa',
    lengthLabel: 'Ngắn',
    durationByLevel: { 'so-co': 12, 'trung-cap': 18, 'nang-cao': 24 },
    title: 'Kinh Chuyển Pháp Luân (Tứ Diệu Đế)',
    source: 'Tương Ưng Bộ Kinh (SN 56.11)',
    originalExcerpt:
      'Đây là Thánh Đế về Khổ: Sinh, già, bệnh, chết, sầu bi khổ ưu não, cầu không được, gần người ghét, xa người thương đều là khổ. Đây là nguyên nhân của Khổ: chính là lòng tham ái. Đây là sự chấm dứt Khổ: buông bỏ ái luyến ấy. Đây là con đường đưa đến chấm dứt Khổ: chính là Bát Chánh Đạo.',
    conciseSummary: [
      'Khổ là một sự thật tự nhiên trong đời sống (Khổ đế) — cần nhận diện chứ không trốn chạy.',
      'Nguyên nhân gốc rễ khiến ta đau khổ không nằm ở hoàn cảnh bên ngoài, mà ở sự bám víu và đòi hỏi của tâm (Tập đế).',
      'Khi giảm bớt sự bám víu, tâm tự nhiên nhẹ nhàng và có hạnh phúc (Diệt đế).',
      'Con đường thực hành cụ thể gồm 8 yếu tố cân bằng giữa đạo đức, thiền định và trí tuệ (Đạo đế).',
    ],
    teacherExplanation: {
      'so-co':
        'Đức Phật giống như một vị lương y tận tâm. Ngài không nói "đời chỉ toàn đau khổ" để làm bạn nản lòng. Ngài nói: (1) Bạn đang có vết thương (Khổ), (2) Nguyên nhân là do tâm hay bám chặt và chống đối (Tập), (3) Vết thương này hoàn toàn chữa khỏi được (Diệt), và (4) Đây là đơn thuốc 8 vị giúp bạn khỏe mạnh (Đạo).',
      'trung-cap':
        'Điều sâu sắc nhất của Tứ Diệu Đế là sự chuyển dịch trách nhiệm: thay vì đổ lỗi "tại người kia làm tôi khổ", ta nhìn lại "tại tâm ái chấp (taṇhā) của mình muốn sự việc phải diễn ra y như ý mình". Bốn sự thật này tương ứng với 4 hành động: Khổ cần được hiểu rõ; Tập cần được buông bỏ; Diệt cần được chứng nghiệm; Đạo cần được tu tập.',
      'nang-cao':
        'Trong Kinh Chuyển Pháp Luân, Đức Phật trình bày Tam Chuyển Thập Nhị Hành Tướng (3 vòng xoay, 12 khía cạnh) trên Tứ Diệu Đế. Tham ái được chia làm 3: Dục ái (bhoga-taṇhā), Hữu ái (bhava-taṇhā) và Phi hữu ái (vibhava-taṇhā — muốn trốn chạy thực tại). Quán chiếu Tứ Đế là nhận ra tiến trình duyên khởi thuận và nghịch ngay trong từng xúc chạm (phassa).',
    },
    dailyApplication: [
      'Khi thấy bực bội, dừng lại hỏi: "Mình đang bám vào kỳ vọng nào khiến mình khổ?"',
      'Tập chấp nhận 1 việc nhỏ không như ý hôm nay (kẹt xe, trời mưa) mà không than phiền.',
    ],
    misconceptions: [
      {
        wrongThought: 'Đạo Phật chỉ toàn nói về Khổ, khuyên người ta chán đời.',
        wrongPractice: 'Sống u uất, bi quan, coi mọi niềm vui gia đình hay công việc đều là tội lỗi.',
        rightUnderstanding: 'Nhận diện Khổ là bước đầu tiên để tìm ra hạnh phúc vững bền (Diệt đế), giúp ta sống lạc quan và tỉnh táo hơn.',
      },
    ],
    practiceTask: {
      title: 'Nhận diện "Vị Bác Sĩ" bên trong',
      duration: '8 phút',
      steps: [
        'Nhớ lại 1 chuyện làm bạn khó chịu gần đây.',
        'Gọi tên theo 4 bước: Chuyện gì làm mình căng thẳng? (Khổ) -> Mình đã kỳ vọng điều gì? (Tập) -> Nếu buông kỳ vọng cứng nhắc đó, lòng có nhẹ hơn không? (Diệt) -> Hôm nay mình có thể nói/làm gì tử tế hơn? (Đạo).',
      ],
    },
    keyTermIds: ['tu-dieu-de', 'kho', 'bat-chanh-dao', 'tham-san-si'],
  },
  {
    id: 'anapanasati-day3',
    dayNumber: 3,
    stageId: 1,
    topic: 'tam-an',
    lengthLabel: 'Ngắn',
    durationByLevel: { 'so-co': 12, 'trung-cap': 18, 'nang-cao': 25 },
    title: 'Kinh Quán Niệm Hơi Thở (Anapanasati)',
    source: 'Trung Bộ Kinh (MN 118)',
    originalExcerpt:
      'Thở vào dài, vị ấy tuệ tri: "Tôi thở vào dài". Thở ra dài, vị ấy tuệ tri: "Tôi thở ra dài". Thở vào ngắn, vị ấy tuệ tri: "Tôi thở vào ngắn"... Vị ấy tập: "Cảm giác toàn thân, tôi sẽ thở vào"; "An tịnh thân hành, tôi sẽ thở vào".',
    conciseSummary: [
      'Hơi thở là chiếc cầu nối trực tiếp giữa thân và tâm ngay trong giây phút hiện tại.',
      'Chỉ cần nhận biết hơi thở tự nhiên (dài hay ngắn, sâu hay cạn), không cần ép buộc.',
      'Khi hơi thở lắng dịu, cảm xúc căng thẳng trên thân và tâm cũng tự nhiên dịu theo.',
    ],
    teacherExplanation: {
      'so-co':
        'Tâm chúng ta giống như con khỉ chuyền cành, lúc thì lo chuyện ngày mai, lúc thì tiếc chuyện hôm qua. Hơi thở giống như sợi dây neo dịu dàng kéo tâm trở về nhà. Bạn không cần hít thật sâu cho mệt, chỉ cần thở bình thường và "biết" mình đang thở vào, thở ra — thế là đã có Chánh niệm.',
      'trung-cap':
        'Đức Phật dạy 16 phép quán hơi thở đi qua 4 lĩnh vực: Thân, Thọ, Tâm, Pháp. Ở giai đoạn đầu, ta tập "biết rõ" (pajānāti) hơi thở và "cảm nhận toàn thân" để giải phóng sự căng cứng ở vai, cổ, bụng. Đây là phương pháp vừa làm tâm an tĩnh (Chỉ), vừa rèn sự quan sát tinh tế (Quán).',
      'nang-cao':
        'Anapanasati là pháp môn trọn vẹn kết hợp Samatha và Vipassanā trên nền tảng Tứ Niệm Xứ. Từ việc an tịnh thân hành (kāyasaṅkhāra), hành giả tiến đến nhận biết hỷ (pīti), lạc (sukha), an tịnh tâm hành (cittasaṅkhāra), rồi quán vô thường (aniccānupassī) và buông bỏ (paṭinissaggānupassī) ngay trên từng chu kỳ sinh diệt của hơi thở.',
    },
    dailyApplication: [
      'Đặt 3 chuông nhắc trong ngày (sáng, trưa, chiều) để dừng lại thở có ý thức 5 nhịp.',
      'Trước khi mở máy tính làm việc hoặc trước khi ngủ, thả lỏng đôi vai và theo dõi 10 hơi thở.',
    ],
    misconceptions: [
      {
        wrongThought: 'Ngồi thiền là phải ép tâm không được suy nghĩ gì cả, thấy suy nghĩ là mình thất bại.',
        wrongPractice: 'Căng thẳng gồng mình kìm nén ý nghĩ, dẫn đến nhức đầu, bực bội và bỏ thiền.',
        rightUnderstanding: 'Ý nghĩ xuất hiện là bình thường; khi thấy mình đang nghĩ, chỉ cần mỉm cười nhẹ nhàng đưa sự chú ý trở về hơi thở.',
      },
    ],
    practiceTask: {
      title: '10 hơi thở an trú',
      duration: '5 phút',
      steps: [
        'Ngồi thẳng lưng thoải mái trên ghế hoặc đệm.',
        'Hít vào tự nhiên, thầm biết "Vào". Thở ra tự nhiên, thầm biết "Ra".',
        'Đếm từ 1 đến 10 rồi quay lại 1, không cần ép hơi thở phải dài.',
      ],
    },
    keyTermIds: ['chanh-niem', 'thien-chi-thien-quan', 'tho'],
  },
  {
    id: 'phap-cu-tam-dan-dau-day4',
    dayNumber: 4,
    stageId: 2,
    topic: 'dao-duc',
    lengthLabel: 'Ngắn',
    durationByLevel: { 'so-co': 12, 'trung-cap': 16, 'nang-cao': 22 },
    title: 'Kinh Pháp Cú: Tâm Dẫn Đầu Các Pháp',
    source: 'Kinh Pháp Cú (Kệ 1 & 2)',
    originalExcerpt:
      'Ý dẫn đầu các pháp, ý làm chủ, ý tạo tác. Nếu với ý ô nhiễm, nói năng hay hành động, khổ não sẽ theo sau, như bánh xe lăn theo chân con vật kéo. Nếu với ý thanh tịnh, nói năng hay hành động, an lạc sẽ theo sau, như bóng không rời hình.',
    conciseSummary: [
      'Mọi lời nói và hành động đều xuất phát từ tâm ý (ý định bên trong).',
      'Khi nói và làm với tâm giận dữ, ích kỷ, hậu quả bất an sẽ theo sát mình.',
      'Khi nói và làm với tâm chân thành, thiện lành, bình an tự nhiên có mặt ngay lúc đó.',
    ],
    teacherExplanation: {
      'so-co':
        'Hai câu kệ đầu tiên của Kinh Pháp Cú tóm gọn toàn bộ tâm lý học Phật giáo. Cùng một câu góp ý, nhưng nếu nói với tâm muốn hạ bệ người khác thì cả hai cùng đau; nếu nói với tâm muốn giúp họ tốt hơn thì lòng mình nhẹ và họ cũng dễ tiếp thu. Chăm sóc khu vườn tâm quan trọng hơn là chỉ sửa vẻ bề ngoài.',
      'trung-cap':
        'Chữ "Ý" (Mano) ở đây chỉ động cơ và khuynh hướng tâm lý dẫn dắt thân nghiệp và khẩu nghiệp. Bánh xe lăn theo chân bò kéo là hình ảnh nhân quả tự nhiên không sai chạy: không ai trừng phạt ta cả, chính tâm ô nhiễm tự tạo ra môi trường bất an cho chính ta sống trong đó.',
      'nang-cao':
        '"Manopubbaṅgamā dhammā" nhấn mạnh vai trò tiên phong của tác ý (cetanā) trong việc tạo nghiệp. Trong đời sống tu tập, việc giữ giới không chỉ dừng ở hình thức bên ngoài mà là thanh lọc từ khởi tâm động niệm (citta-visuddhi), chuyển hóa bất thiện tâm sở thành thiện tâm sở ngay từ lúc xúc chạm.',
    },
    dailyApplication: [
      'Kiểm tra động cơ trước khi nhắn tin hay bình luận trên mạng xã hội: "Mình đang muốn chia sẻ hay đang muốn trút giận?"',
      'Làm 1 việc tốt nhỏ trong ngày một cách âm thầm với tâm vui vẻ.',
    ],
    misconceptions: [
      {
        wrongThought: 'Chỉ cần tâm tôi tốt là được, tôi muốn nói năng thô lỗ hay làm sai quy tắc cũng không sao.',
        wrongPractice: 'Lấy cớ "tâm tốt, khẩu xà" để làm tổn thương người thân bằng lời nói cay nghiệt.',
        rightUnderstanding: 'Tâm thực sự thanh tịnh và từ bi sẽ tự nhiên biểu hiện ra lời nói ái ngữ và hành động tôn trọng người khác.',
      },
    ],
    practiceTask: {
      title: 'Kiểm tra "Ý Dẫn Đầu"',
      duration: '10 phút',
      steps: [
        'Trong 3 cuộc trò chuyện hôm nay, trước khi mở lời hãy dừng 2 giây.',
        'Tự hỏi: "Tâm mình lúc này đang nóng hay đang bình tĩnh?"',
        'Nếu đang nóng, chỉ thở và lắng nghe thêm trước khi trả lời.',
      ],
    },
    keyTermIds: ['nghiep', 'tham-san-si', 'gioi-dinh-tue'],
  },
  {
    id: 'hai-mui-ten-day5',
    dayNumber: 5,
    stageId: 2,
    topic: 'chuyen-hoa',
    lengthLabel: 'Vừa',
    durationByLevel: { 'so-co': 15, 'trung-cap': 20, 'nang-cao': 25 },
    title: 'Kinh Hai Mũi Tên (Salla Sutta)',
    source: 'Tương Ưng Bộ Kinh (SN 36.6)',
    originalExcerpt:
      'Người phàm phu khi cảm thọ đau khổ trên thân liền sầu muộn, than vãn, đập ngực khóc lóc, rơi vào bất tỉnh. Người ấy cảm nhận hai loại thọ: thân thọ và tâm thọ. Ví như người bị bắn một mũi tên, rồi lại bị bắn thêm mũi tên thứ hai nữa.',
    conciseSummary: [
      'Mũi tên thứ nhất là những biến cố, đau đớn tự nhiên (bệnh tật, mất mát, lời chê bai) — điều này khó tránh.',
      'Mũi tên thứ hai là sự than vãn, oán trách, lo sợ phóng đại do chính tâm mình tự bắn thêm vào mình.',
      'Người có thực tập vẫn có thể cảm nhận mũi tên thứ nhất, nhưng không tự bắn thêm mũi tên thứ hai.',
    ],
    teacherExplanation: {
      'so-co':
        'Đây là một trong những bài kinh giúp giải tỏa căng thẳng hiệu quả nhất. Ví dụ bạn bị kẹt xe trễ giờ (mũi tên 1). Nếu bạn bình tĩnh nhắn tin báo trước và nghe nhạc thư giãn, bạn chỉ mất chút thời gian. Nhưng nếu bạn bực bội, chửi thề, lo lắng đủ thứ (mũi tên 2), bạn tự làm tim mình đập loạn và hỏng cả ngày hôm đó.',
      'trung-cap':
        'Bài kinh phân biệt rõ Khổ thọ trên thân (kāyika-dukkha) và Khổ thọ nơi tâm (cetasika-dukkha). Đức Phật không bảo người tu là khúc gỗ không biết đau. Ngài dạy ta tách biệt sự kiện khách quan ("việc này đã xảy ra") khỏi câu chuyện diễn dịch đầy kịch tính của bản ngã ("tại sao đời bất công với tôi thế này!").',
      'nang-cao':
        'Trong tiến trình Thập Nhị Nhân Duyên, mũi tên thứ nhất dừng ở Xúc (phassa) và Thọ (vedanā), còn mũi tên thứ hai chính là Ái (taṇhā) và Thủ (upādāna) khởi lên do thiếu chánh niệm (asati). Khi hành giả có tỉnh giác ngay tại điểm tiếp xúc của Thọ, phản ứng sân hận đối với khổ thọ (paṭighānusaya) không có cơ hội kích hoạt.',
    },
    dailyApplication: [
      'Khi gặp chuyện xui rủi, tự nhắc: "Đây mới là mũi tên thứ nhất, đừng tự bắn thêm mũi tên thứ hai!"',
      'Nhận diện những câu tự thoại tiêu cực ("Lúc nào cũng là mình chịu thiệt") và dừng chúng lại.',
    ],
    misconceptions: [
      {
        wrongThought: 'Tu tập là phải chai lì cảm xúc, không được phép buồn hay khóc khi gặp biến cố.',
        wrongPractice: 'Kìm nén nỗi buồn một cách máy móc, giả vờ "tôi ổn" dẫn đến trầm cảm ngầm.',
        rightUnderstanding: 'Cho phép mình cảm nhận nỗi đau một cách lành mạnh (mũi tên 1), ôm ấp nó bằng chánh niệm, không nuôi lớn sự oán hận hay tuyệt vọng (mũi tên 2).',
      },
    ],
    practiceTask: {
      title: 'Tách 2 mũi tên trong ngày',
      duration: '10 phút',
      steps: [
        'Ghi lại 1 sự cố nhỏ hôm nay làm bạn tụt năng lượng.',
        'Chia làm 2 cột: "Sự thật khách quan (Mũi tên 1)" và "Suy nghĩ tự làm mình khổ thêm (Mũi tên 2)".',
        'Thở sâu và buông cột thứ 2.',
      ],
    },
    keyTermIds: ['tho', 'kho', 'chanh-niem'],
  },
  {
    id: 'tu-bi-day6',
    dayNumber: 6,
    stageId: 2,
    topic: 'quan-he',
    lengthLabel: 'Vừa',
    durationByLevel: { 'so-co': 15, 'trung-cap': 20, 'nang-cao': 26 },
    title: 'Kinh Từ Bi (Karaniya Metta Sutta)',
    source: 'Kinh Tập (Sutta Nipāta 1.8)',
    originalExcerpt:
      'Mong cho tất cả chúng sinh được an toàn và hạnh phúc, tâm tư được an lạc... Như người mẹ hiền đem cả thân mạng che chở cho đứa con duy nhất của mình, cũng vậy, hãy phát khởi tâm từ vô lượng đối với tất cả muôn loài.',
    conciseSummary: [
      'Tâm Từ (Mettā) là tình thương vô điều kiện, mong muốn sự bình an cho chính mình và mọi người.',
      'Kinh dạy bắt đầu từ những đức tính thực tế: ngay thẳng, khiêm tốn, biết đủ, ít đòi hỏi.',
      'Thương yêu rộng lớn như người mẹ thương con, không phân biệt gần xa hay thân sơ.',
    ],
    teacherExplanation: {
      'so-co':
        'Nhiều người nghĩ Từ bi là phải đi làm từ thiện thật lớn. Nhưng Kinh Từ Bi dạy rất gần gũi: trước hết hãy sống chân thành, nói lời dễ nghe, bớt kiêu ngạo và biết đủ với những gì mình có. Khi trái tim mình bớt chật chội, tình thương sẽ tự nhiên lan tỏa đến cha mẹ, bạn đời, đồng nghiệp và cả những người mình chưa từng quen.',
      'trung-cap':
        'Trong thực tập Rải Tâm Từ (Mettā Bhāvanā), ta không ép mình thương ngay kẻ thù khi lòng còn đầy tổn thương. Ta rải tâm từ theo thứ tự: (1) Cho chính mình được bình an, (2) Cho người thân thương, (3) Cho người trung tính, và dần mở rộng đến (4) Người làm mình khó chịu — hiểu rằng họ cũng đang bị khổ đau chi phối.',
      'nang-cao':
        'Bài kinh mở đầu bằng các phẩm chất của giới hạnh (sīla) làm nền tảng cho tâm từ (mettā-cetovimutti). Tình thương ở đây đối trị trực tiếp với sân hận (vyāpāda) và không đồng nhất với ái luyến bám chấp (pema/rāga), vì nó đi kèm với trí tuệ thấy rõ mọi chúng sinh đều là người thừa tự nghiệp của chính họ.',
    },
    dailyApplication: [
      'Mỗi sáng gửi một lời chúc bình an thầm lặng cho chính mình và người thân trước khi ra khỏi nhà.',
      'Khi thấy ai đó thô lỗ ngoài đường, thầm nghĩ: "Có lẽ họ đang trải qua một ngày rất vất vả, mong họ bình an."',
    ],
    misconceptions: [
      {
        wrongThought: 'Từ bi nghĩa là ai nhờ gì cũng phải gật đầu, không được từ chối dù bản thân kiệt sức.',
        wrongPractice: 'Chiều chuộng cái sai của người khác hoặc hy sinh mù quáng rồi sinh tâm oán trách.',
        rightUnderstanding: 'Từ bi luôn đi kèm Trí tuệ: biết nói "không" một cách nhẹ nhàng để bảo vệ năng lượng và không tiếp tay cho thói xấu.',
      },
    ],
    practiceTask: {
      title: 'Thiền Rải Tâm Từ 5 phút',
      duration: '5 phút',
      steps: [
        'Đặt tay lên ngực, thầm nhủ: "Nguyện cho tôi được bình an, khỏe mạnh và nhẹ nhàng."',
        'Nghĩ đến 1 người thân và gửi lời chúc tương tự.',
        'Nghĩ đến 1 người mình đang hơi ngại tiếp xúc và chúc họ cũng bớt khổ, được bình an.',
      ],
    },
    keyTermIds: ['tu-bi-hy-xa', 'nhan-nhuc'],
  },
  {
    id: 'dap-tat-lua-gian-day7',
    dayNumber: 7,
    stageId: 2,
    topic: 'chuyen-hoa',
    lengthLabel: 'Vừa',
    durationByLevel: { 'so-co': 15, 'trung-cap': 22, 'nang-cao': 28 },
    title: 'Kinh Dập Tắt Lửa Giận (Aghata Sutta)',
    source: 'Tăng Chi Bộ Kinh (AN 5.161 & 5.162)',
    originalExcerpt:
      'Này các Tỳ-kheo, có năm cách để trừ diệt hiềm hận khi hiềm hận sanh khởi đối với một người: Khởi tâm từ đối với người ấy; khởi tâm bi; khởi tâm xả; không để ý, không tác ý đến lỗi lầm của người ấy; hoặc quán chiếu rằng người ấy là chủ nhân của nghiệp của chính họ.',
    conciseSummary: [
      'Khi cơn giận hoặc oán hận bùng lên, không chỉ có 1 cách mà có tới 5 cách linh hoạt để chuyển hóa.',
      'Nếu chưa thể thương ngay (Từ/Bi), hãy thực tập Tâm Xả (buông nhẹ) hoặc tạm không để tâm đến lỗi của họ.',
      'Nhớ rằng ai làm sai thì chính họ đang gánh chịu hậu quả từ tâm bất an của họ (quán Nghiệp).',
    ],
    teacherExplanation: {
      'so-co':
        'Quý thầy hay dạy: ôm cục than nóng để ném vào người khác thì tay mình bị bỏng trước tiên. Bài kinh này rất tâm lý vì Đức Phật không ép bạn phải "yêu thương ngay kẻ làm hại mình". Nếu thấy khó quá, bạn có thể dùng cách thứ 4: tạm chuyển hướng sự chú ý sang việc khác, không nhai đi nhai lại câu chuyện cũ trong đầu nữa.',
      'trung-cap':
        'Năm phương pháp trong kinh Aghata là bộ công cụ điều chỉnh cảm xúc theo từng cấp độ: Từ (thấy điểm tốt của họ) -> Bi (thấy nỗi khổ ẩn sau hành vi xấu của họ) -> Xả (giữ lòng quân bình) -> Bất tác ý (cắt đứt dòng suy nghĩ lặp lại) -> Quán nghiệp (mỗi người tự chịu trách nhiệm về nhân quả của mình).',
      'nang-cao':
        'Tôn giả Xá-lợi-phất trong AN 5.162 còn đưa ra ví dụ người mặc y phấn tảo lượm vải sạch giữa đống rác, hay người khát nước tìm mạch nước trong vũng bùn: biết gạn đục khơi trong, nhìn thấy phần thiện lành ít ỏi nơi người khác để không bị phiền não sân hận thiêu đốt thiện căn của chính mình.',
    },
    dailyApplication: [
      'Khi sắp cãi nhau, áp dụng quy tắc "tạm hoãn 10 phút": đi uống một ngụm nước hoặc đi bộ vài bước.',
      'Ghi nhớ ít nhất 1 điểm tốt của người đang làm mình bực để cân bằng lại góc nhìn.',
    ],
    misconceptions: [
      {
        wrongThought: 'Người tu là không bao giờ được phép giận; hễ thấy giận là mình tu hỏng rồi.',
        wrongPractice: 'Đè nén cơn giận xuống sâu, ngoài mặt cười nhưng trong lòng ấm ức tích tụ.',
        rightUnderstanding: 'Cơn giận khởi lên là phản xạ tự nhiên; thực tập là nhận biết "tôi đang giận" ngay lập tức và chăm sóc nó bằng 5 cách trên thay vì xả rác lên người khác.',
      },
    ],
    practiceTask: {
      title: 'Thực hành "Gạn Đục Khơi Trong"',
      duration: '10 phút',
      steps: [
        'Nghĩ đến một người gần đây làm bạn phật ý.',
        'Thử chọn 1 trong 5 cách của Đức Phật phù hợp nhất lúc này (ví dụ: tạm không nghĩ tới lỗi đó, hoặc thấy họ cũng có lúc áp lực).',
        'Ghi nhận xem ngực và vai bạn có thả lỏng hơn không.',
      ],
    },
    keyTermIds: ['tham-san-si', 'nhan-nhuc', 'nghiep', 'tu-bi-hy-xa'],
  },
  {
    id: 'thien-sinh-day8',
    dayNumber: 8,
    stageId: 2,
    topic: 'quan-he',
    lengthLabel: 'Vừa',
    durationByLevel: { 'so-co': 15, 'trung-cap': 22, 'nang-cao': 28 },
    title: 'Kinh Thiện Sinh (Sigalovada Sutta)',
    source: 'Trường Bộ Kinh (DN 31)',
    originalExcerpt:
      'Này gia chủ tử, không phải vái lạy sáu phương trời đất một cách hình thức, mà là làm tròn bổn phận với sáu mối quan hệ: Cha mẹ (phương Đông), Thầy cô (phương Nam), Vợ chồng (phương Tây), Bạn bè đồng nghiệp (phương Bắc), Người làm công (phương Dưới), Bậc tu hành trí thức (phương Trên).',
    conciseSummary: [
      'Đạo Phật không tách rời gia đình và xã hội; tu tập của người tại gia nằm ngay trong các mối quan hệ.',
      'Thay vì cúng bái cầu xin hình thức, hãy thực hiện trách nhiệm hai chiều bằng sự tôn trọng và chân thành.',
      'Quản lý tài chính khôn ngoan: chia thu nhập hợp lý cho sinh hoạt, đầu tư làm ăn và dự phòng rủi ro.',
    ],
    teacherExplanation: {
      'so-co':
        'Chàng thanh niên Thiện Sinh mỗi sáng đều ra bờ sông lạy 6 phương cầu bình an theo lời cha dặn. Đức Phật nhẹ nhàng giải thích ý nghĩa thực sự: 6 phương chính là những người xung quanh ta. Hiếu thảo với cha mẹ, chung thủy tôn trọng bạn đời, tử tế với đồng nghiệp và nhân viên — đó mới là cách cầu bình an linh nghiệm nhất.',
      'trung-cap':
        'Kinh Thiện Sinh được mệnh danh là "Giới luật của người tại gia". Điểm tuyệt vời của bài kinh là tính bình đẳng hai chiều: không chỉ con cái có bổn phận với cha mẹ, mà cha mẹ cũng có bổn phận dạy điều hay, tạo điều kiện học hành cho con; sếp trả lương xứng đáng và chăm lo sức khỏe cho nhân viên, nhân viên làm việc tận tâm.',
      'nang-cao':
        'Bài kinh đặt nền tảng đạo đức xã hội học Phật giáo, chỉ ra 4 nghiệp bất thiện cần tránh, 4 nguyên nhân làm hỏng đời (tham, sân, si, sợ hãi) và 6 con đường hao tài. Việc chuyển hóa nghi lễ Bà-la-môn (lạy sáu phương) thành đạo đức trách nhiệm là minh chứng rõ nét cho tinh thần "vào đời bằng trí tuệ".',
    },
    dailyApplication: [
      'Gọi điện hỏi thăm cha mẹ hoặc dành 15 phút lắng nghe trọn vẹn người bạn đời/con cái mà không cầm điện thoại.',
      'Xem xét lại cách chi tiêu tháng này để cân đối giữa hưởng thụ, tích lũy và sẻ chia.',
    ],
    misconceptions: [
      {
        wrongThought: 'Muốn tu tập tốt thì phải xa lánh gia đình, bỏ bê trách nhiệm kiếm tiền nuôi sống người thân.',
        wrongPractice: 'Bỏ mặc việc nhà để đi chùa suốt ngày khiến gia đình lục đục, người thân mất thiện cảm với đạo Phật.',
        rightUnderstanding: 'Người tại gia tu ngay trong trách nhiệm nuôi dưỡng, yêu thương và giữ chữ tín với gia đình, xã hội.',
      },
    ],
    practiceTask: {
      title: 'Chăm sóc một "Phương" hôm nay',
      duration: '15 phút',
      steps: [
        'Chọn 1 trong 6 mối quan hệ bạn thấy mình đang xao nhãng nhất.',
        'Làm 1 hành động cụ thể thể hiện sự biết ơn hoặc tôn trọng dành cho họ trong hôm nay.',
      ],
    },
    keyTermIds: ['ngu-gioi', 'gioi-dinh-tue', 'chanh-kien'],
  },
  {
    id: 'duyen-khoi-day9',
    dayNumber: 9,
    stageId: 3,
    topic: 'tri-tue',
    lengthLabel: 'Vừa',
    durationByLevel: { 'so-co': 15, 'trung-cap': 22, 'nang-cao': 30 },
    title: 'Kinh Duyên Khởi (Paticcasamuppada)',
    source: 'Tương Ưng Bộ Kinh (SN 12.1 & 12.2)',
    originalExcerpt:
      'Khi cái này có mặt thì cái kia có mặt; do cái này sinh nên cái kia sinh. Khi cái này không có mặt thì cái kia không có mặt; do cái này diệt nên cái kia diệt.',
    conciseSummary: [
      'Mọi sự vật và sự việc đều do nhiều điều kiện (duyên) kết hợp mà thành, không có gì tồn tại độc lập.',
      'Khổ đau cũng có điều kiện sinh ra (vô minh -> tham ái -> chấp thủ), nên hoàn toàn có thể tháo gỡ từ một mắt xích.',
      'Hiểu Duyên khởi giúp ta bớt cực đoan, biết thông cảm và trân trọng sự nâng đỡ của cuộc đời.',
    ],
    teacherExplanation: {
      'so-co':
        'Nhìn một tờ giấy, bạn thấy có cây xanh, có ánh nắng, có mưa, có người trồng rừng và người làm giấy. Không có yếu tố nào đứng riêng một mình được. Cuộc sống của ta cũng vậy: thành công của ta có công sức của nhiều người; lỗi lầm của ai đó cũng có hoàn cảnh tác động. Thấy được điều này, lòng ta mở rộng và bớt phán xét.',
      'trung-cap':
        'Trong 12 nhân duyên, mắt xích quan trọng nhất mà người thực hành có thể can thiệp ngay là giữa "Thọ" (cảm giác) và "Ái" (muốn nắm giữ hay xua đuổi). Bình thường ta phản ứng tự động: thích thì vơ vào, ghét thì đẩy ra. Khi có Chánh niệm xen vào giữa Thọ và Ái, vòng xoáy khổ đau bị cắt đứt.',
      'nang-cao':
        'Duyên khởi là trung đạo vượt qua hai cực đoan: Thường kiến (cho rằng có linh hồn/thực thể bất biến) và Đoạn kiến (cho rằng chết là hết, không nhân quả). Nguyên lý "Idappaccayatā" (cái này duyên cái kia) vừa giải thích cơ chế luân hồi (tập khởi), vừa mở ra cánh cửa giải thoát (đoạn diệt) ngay trong từng sát-na tâm.',
    },
    dailyApplication: [
      'Khi ăn cơm hoặc uống trà, dành 10 giây nhớ đến những nhân duyên (nắng, mưa, người trồng, người nấu) đã tạo nên bữa ăn.',
      'Khi ai đó làm sai, thử tìm hiểu hoàn cảnh/áp lực phía sau hành vi của họ trước khi kết tội.',
    ],
    misconceptions: [
      {
        wrongThought: 'Mọi thứ đều do duyên số định sẵn rồi, mình cố gắng cũng vô ích.',
        wrongPractice: 'Thụ động chờ đợi "duyên tới", gặp khó khăn là đổ cho "hết duyên" hoặc "tại số".',
        rightUnderstanding: 'Duyên khởi nghĩa là mọi thứ luôn biến đổi theo điều kiện; nỗ lực hiện tại của bạn chính là một nhân duyên mới cực kỳ quan trọng.',
      },
    ],
    practiceTask: {
      title: 'Quán "Mạng Lưới Nhân Duyên"',
      duration: '10 phút',
      steps: [
        'Cầm một vật bất kỳ trên bàn (cốc nước, quyển sách).',
        'Kể thầm ít nhất 5 yếu tố/con người đã góp phần tạo ra vật đó.',
        'Gửi một niệm biết ơn thầm lặng.',
      ],
    },
    keyTermIds: ['duyen-khoi', 'vo-thuong', 'chanh-kien'],
  },
  {
    id: 'vo-nga-tuong-day10',
    dayNumber: 10,
    stageId: 3,
    topic: 'vo-thuong',
    lengthLabel: 'Dài',
    durationByLevel: { 'so-co': 18, 'trung-cap': 25, 'nang-cao': 30 },
    title: 'Kinh Vô Ngã Tướng (Anattalakkhana)',
    source: 'Tương Ưng Bộ Kinh (SN 22.59)',
    originalExcerpt:
      'Thân này là vô thường, khổ, chịu sự biến hoại; có hợp lý chăng nếu quán thân này là "cái này của tôi, cái này là tôi, cái này là tự ngã của tôi"? — "Thưa không, bạch Thế Tôn." Cảm thọ, tri giác, tâm hành và nhận thức cũng đều như vậy.',
    conciseSummary: [
      'Con người được hợp thành từ 5 yếu tố (Ngũ uẩn: Thân xác, Cảm giác, Tri giác, Tâm hành, Nhận thức) luôn biến đổi.',
      'Không có yếu tố nào nghe lời ta tuyệt đối ("đừng già, đừng bệnh, đừng buồn nữa") — nên chúng không phải một "cái tôi" bất biến.',
      'Khi bớt bám chặt vào "cái tôi" (tự ái, sĩ diện, sở hữu), tâm trở nên nhẹ nhàng và tự do.',
    ],
    teacherExplanation: {
      'so-co':
        'Thử nghĩ xem: nếu thân thể này hoàn toàn là "của tôi", tại sao khi mình bảo "tóc đừng bạc, lưng đừng đau" nó lại không nghe? Nếu cảm xúc là "của tôi", tại sao mình bảo "đừng buồn nữa" mà nước mắt vẫn rơi? Nhận ra điều này không phải để chán nản, mà để mình bớt cố chấp, bớt tự ái khi bị chê, và biết chăm sóc thân tâm đúng cách thay vì đòi hỏi nó phải bất tử.',
      'trung-cap':
        'Đức Phật đặt ra tiêu chuẩn rất logic: cái gì vô thường, không thể kiểm soát hoàn toàn, thì không thể coi là "Ta" hay "Của Ta". Khi ta gỡ nhãn mác "của tôi" ra khỏi cơn giận ("có một cơn giận đang có mặt" thay vì "tôi đang rất giận"), cơn giận mất đi sức mạnh sai khiến ta.',
      'nang-cao':
        'Bài kinh Vô Ngã Tướng là bài pháp thứ hai sau Chuyển Pháp Luân, giúp 5 anh em Kiều-trần-như chứng đắc giải thoát. Quán chiếu 5 uẩn dưới góc độ Tam Pháp Ấn (Vô thường - Khổ - Vô ngã) giúp đoạn trừ Ngã mạn (asmimāna) và Thân kiến (sakkāya-diṭṭhi), đưa đến tâm xả ly (nibbidā) và ly tham (virāga).',
    },
    dailyApplication: [
      'Thay cách nói nội tâm: thay vì "Tôi là người nóng tính", hãy nói "Thói quen nóng giận đang xuất hiện, mình có thể chuyển hóa nó".',
      'Khi bị góp ý, tách "cái tôi" ra khỏi "sản phẩm/ý kiến" để lắng nghe khách quan hơn.',
    ],
    misconceptions: [
      {
        wrongThought: 'Vô ngã nghĩa là mình không cần giữ gìn sức khỏe, không cần có mục tiêu cá nhân hay trách nhiệm.',
        wrongPractice: 'Nói chuyện cộc lốc kiểu "làm gì có tôi mà xin lỗi", hoặc bỏ bê chăm sóc bản thân.',
        rightUnderstanding: 'Vẫn chăm sóc thân tâm, vẫn làm việc có trách nhiệm và giữ chữ tín, nhưng không bị cái tôi kiêu ngạo hay tự ti hành hạ.',
      },
    ],
    practiceTask: {
      title: 'Gỡ nhãn "Của Tôi" khỏi cảm xúc',
      duration: '10 phút',
      steps: [
        'Khi thấy một cảm xúc khó chịu hoặc ý nghĩ tự ái nổi lên hôm nay.',
        'Gọi tên nó như một vị khách đến thăm: "À, sự tự ái đang ghé qua, nó sẽ đi."',
        'Quan sát cảm giác đó tan dần mà không đồng hóa mình với nó.',
      ],
    },
    keyTermIds: ['vo-nga', 'vo-thuong', 'buong-xa'],
  },
  {
    id: 'tu-niem-xu-day11',
    dayNumber: 11,
    stageId: 4,
    topic: 'tam-an',
    lengthLabel: 'Dài',
    durationByLevel: { 'so-co': 18, 'trung-cap': 25, 'nang-cao': 30 },
    title: 'Kinh Tứ Niệm Xứ (Satipatthana)',
    source: 'Trung Bộ Kinh (MN 10)',
    originalExcerpt:
      'Đây là con đường độc nhất đưa đến thanh tịnh cho chúng sinh, vượt qua sầu bi, diệt trừ khổ ưu... Vị ấy sống quán thân trên thân, quán thọ trên các thọ, quán tâm trên tâm, quán pháp trên các pháp, nhiệt tâm, tỉnh giác, chánh niệm.',
    conciseSummary: [
      'Tỉnh thức trên 4 lĩnh vực gắn liền với đời sống: Thân (hơi thở, đi đứng nằm ngồi), Thọ (cảm giác), Tâm (trạng thái cảm xúc), Pháp (các quy luật tâm lý).',
      'Thực hành không chỉ khi ngồi trên gối thiền, mà ngay khi đi bộ, ăn uống, làm việc, giao tiếp.',
      'Chìa khóa là "nhiệt tâm, tỉnh giác, chánh niệm", quan sát trung thực mà không tham lam hay bực bội.',
    ],
    teacherExplanation: {
      'so-co':
        'Tứ Niệm Xứ nghe có vẻ to tát nhưng thực chất là 4 chiếc camera chánh niệm đặt ngay trong đời sống: (1) Thân đang làm gì? (đang bước đi, đang gõ phím); (2) Cảm giác thế nào? (dễ chịu hay mệt mỏi); (3) Tâm đang ra sao? (vui, lo hay sân); (4) Mình đang nghĩ gì? (điều thiện hay bất thiện). Thấy rõ 4 điều này là bạn đang tu giữa đời thường.',
      'trung-cap':
        'Sức mạnh của Tứ Niệm Xứ là sự liên tục của tỉnh giác (sampajañña). Khi làm việc, ta chỉ cần biết rõ hành động đang diễn ra; khi có cảm giác dễ chịu/khó chịu, ta biết rõ nó đang sinh khởi mà không vội chạy theo hay đẩy lùi. Nhờ vậy, tâm không còn bị phản xạ vô thức điều khiển.',
      'nang-cao':
        'Kinh Satipaṭṭhāna hệ thống hóa toàn bộ lộ trình Vipassanā: Quán Thân (14 phần từ hơi thở, oai nghi đến tứ đại, bất tịnh), Quán Thọ (lạc, khổ, bất khổ bất lạc — thuộc vật chất hay tinh thần), Quán Tâm (nhận diện 16 cặp tâm có tham/ly tham...), Quán Pháp (5 Triền cái, 5 Uẩn, 6 Xứ, 7 Giác chi, Tứ Thánh Đế).',
    },
    dailyApplication: [
      'Chọn 1 hoạt động hằng ngày (đi bộ từ bãi xe vào văn phòng, hoặc ăn bữa trưa) để thực tập trọn vẹn không dùng điện thoại.',
      'Thường xuyên kiểm tra nhanh: "Thân đang căng ở đâu? Tâm đang ở đâu?"',
    ],
    misconceptions: [
      {
        wrongThought: 'Phải vào khóa thiền 10 ngày ở chùa mới thực hành được Tứ Niệm Xứ.',
        wrongPractice: 'Chờ đến khi rảnh rỗi mới tu, còn lúc đi làm, chăm con thì mặc kệ tâm chạy loạn.',
        rightUnderstanding: 'Mọi cử động đi, đứng, nằm, ngồi, nói, nín trong ngày đều là đối tượng trực tiếp của Tứ Niệm Xứ.',
      },
    ],
    practiceTask: {
      title: 'Một bữa ăn / tách trà Chánh niệm',
      duration: '15 phút',
      steps: [
        'Tắt tivi, đặt điện thoại sang một bên trong 15 phút.',
        'Nhận biết màu sắc, mùi vị thức ăn (Thân & Thọ).',
        'Nhận biết tâm mình có đang vội vàng hay bình yên không (Tâm).',
      ],
    },
    keyTermIds: ['chanh-niem', 'tho', 'thien-chi-thien-quan'],
  },
  {
    id: 'kim-cang-day12',
    dayNumber: 12,
    stageId: 4,
    topic: 'vo-thuong',
    lengthLabel: 'Dài',
    durationByLevel: { 'so-co': 18, 'trung-cap': 25, 'nang-cao': 30 },
    title: 'Kinh Kim Cang (Tinh Hoa Bát Nhã)',
    source: 'Kinh Kim Cang Bát Nhã Ba-la-mật',
    originalExcerpt:
      'Ưng vô sở trụ nhi sinh kỳ tâm... Phàm sở hữu tướng giai thị hư vọng, nhược kiến chư tướng phi tướng, tức kiến Như Lai. Tất cả pháp hữu vi như mộng, huyễn, bọt, bóng, như sương, như điện, hãy quán chiếu như vậy.',
    conciseSummary: [
      '"Ưng vô sở trụ nhi sinh kỳ tâm": Làm việc thiện, giúp người với tâm rộng mở, không dính mắc vào danh tiếng hay sự đền đáp.',
      'Không bị đánh lừa bởi vẻ bề ngoài (chấp tướng), nhìn thấy bản chất thay đổi của mọi hiện tượng.',
      'Sống hết mình nhưng nhẹ nhàng như xem một giấc mộng, không quá nặng nề được mất.',
    ],
    teacherExplanation: {
      'so-co':
        'Câu kinh nổi tiếng nhất của Kinh Kim Cang là "Ưng vô sở trụ nhi sinh kỳ tâm" — nghĩa đơn giản là: hãy làm việc tốt, hãy yêu thương hết lòng, nhưng đừng mắc kẹt vào chuyện "tôi đã giúp anh nên anh phải biết ơn tôi". Khi giúp xong mà lòng nhẹ tênh, không chờ khen ngợi, đó chính là trí tuệ Bát Nhã giữa đời thường.',
      'trung-cap':
        'Kinh Kim Cang phá vỡ sự chấp trước vào hình thức ("tướng"): giàu nghèo, khen chê, thành bại đều là những hiện tượng tạm thời như bọt nước hay ánh chớp. Nhìn thấy tính chất tạm bợ ấy giúp ta can đảm làm điều đúng mà không sợ hãi, và khi gặp thất bại cũng không sụp đổ.',
      'nang-cao':
        'Cấu trúc biện chứng "A, phi A, thị danh A" (tức phi, thị danh) trong Kinh Kim Cang giúp hành giả vượt qua nhị nguyên đối đãi và ngã chấp vi tế (Ngã tướng, Nhân tướng, Chúng sinh tướng, Thọ giả tướng). Bố thí mà không trụ vào tướng bố thí (Tam luân không tịch) là đỉnh cao của hành động vô ngã.',
    },
    dailyApplication: [
      'Giúp đỡ một đồng nghiệp hoặc người thân xong, tập quên đi công lao ấy, không kể lể lại.',
      'Khi gặp lời khen hay chê, mỉm cười nhớ câu "như sương, như điện" để giữ tâm quân bình.',
    ],
    misconceptions: [
      {
        wrongThought: 'Mọi thứ đều như mộng huyễn, hư vọng thì cần gì làm việc thiện hay giữ đạo đức nữa.',
        wrongPractice: 'Nói lý thuyết "không có gì thật" để biện minh cho sự lười biếng hoặc vô cảm.',
        rightUnderstanding: 'Kinh Kim Cang vẫn khẳng định: Bồ-tát phải làm vô số việc thiện độ sinh, chỉ là không chấp công và không bị kẹt vào hình thức.',
      },
    ],
    practiceTask: {
      title: 'Thực tập "Cho đi không dấu vết"',
      duration: '15 phút',
      steps: [
        'Hôm nay làm một việc tốt nhỏ (nhường đường, dọn giúp, lắng nghe ai đó, ủng hộ kín đáo).',
        'Không chụp ảnh khoe, không nhắc lại để tìm lời khen.',
        'Cảm nhận niềm vui thanh thản tự nhiên bên trong.',
      ],
    },
    keyTermIds: ['buong-xa', 'vo-nga', 'vo-thuong', 'tu-bi-hy-xa'],
  },
];
