import type { DictionaryTerm } from '../types/dharma';

export const DICTIONARY_TERMS: DictionaryTerm[] = [
  {
    id: 'kho',
    term: 'Khổ (Bất toại nguyện)',
    paliOrSanskrit: 'Dukkha',
    category: 'Nền tảng',
    shortMeaning: 'Trạng thái bất như ý, căng thẳng, thiếu hụt hoặc không bền vững của thân và tâm.',
    detailedMeaning:
      'Trong Phật giáo, "Khổ" không chỉ là đau đớn thể xác hay bi lụy, mà còn là sự không trọn vẹn, mong manh và luôn thay đổi của mọi trải nghiệm. Ngay cả niềm vui thế gian cũng chứa mầm bất an vì ta sợ nó mất đi.',
    lifeExample:
      'Mua được chiếc điện thoại mới rất vui, nhưng vài ngày sau lại lo trầy xước hoặc thấy mẫu mới hơn ra mắt nên hết vui.',
    commonMisconception:
      'Hiểu lầm rằng đạo Phật bi quan, phủ nhận niềm vui sống. Thực chất Đức Phật chỉ gọi tên sự thật của khổ để ta tìm ra cách sống tự tại, không bị lệ thuộc vào hoàn cảnh.',
  },
  {
    id: 'vo-thuong',
    term: 'Vô Thường',
    paliOrSanskrit: 'Anicca',
    category: 'Nền tảng',
    shortMeaning: 'Mọi sự vật, hiện tượng và cảm xúc đều sinh diệt, biến đổi từng giây phút.',
    detailedMeaning:
      'Không có trạng thái nào đứng yên mãi mãi. Cơn giận cũng vô thường, nỗi buồn cũng vô thường, thành công hay khó khăn đều đang chuyển dịch theo nhân duyên.',
    lifeExample:
      'Khi bị sếp phê bình và thấy tức tối, nhận ra cơn giận chỉ là một làn sóng rồi sẽ tan nếu mình không tiếp tục thổi bùng nó lên.',
    commonMisconception:
      'Nghĩ rằng "đời là vô thường nên chẳng cần cố gắng làm gì". Đúng ra: vì mọi thứ vô thường nên ta hoàn toàn có cơ hội chuyển hóa thói quen xấu và trân trọng hiện tại hơn.',
  },
  {
    id: 'vo-nga',
    term: 'Vô Ngã',
    paliOrSanskrit: 'Anattā',
    category: 'Nền tảng',
    shortMeaning: 'Không có một "cái tôi" cố định, độc lập, tự chủ hoàn toàn bên ngoài các duyên.',
    detailedMeaning:
      'Con người là sự hợp thành của thân xác và tâm lý (Ngũ uẩn), luôn phụ thuộc vào không khí, thức ăn, gia đình, xã hội. Vì không có cái tôi cứng nhắc, ta có thể thay đổi và bớt tự ái.',
    lifeExample:
      'Khi ai đó chê ý kiến của mình, thay vì nghĩ "họ đang xúc phạm tôi", ta thấy "đó chỉ là góc nhìn khác về một ý tưởng đang được góp ý".',
    commonMisconception:
      'Hiểu nhầm Vô Ngã là "mình không tồn tại" hay "chết là hết". Vô Ngã là không có cái tôi tách rời và bất biến, còn nhân quả và trách nhiệm sống vẫn vận hành rõ ràng.',
  },
  {
    id: 'chanh-niem',
    term: 'Chánh Niệm',
    paliOrSanskrit: 'Sati',
    category: 'Thiền tập',
    shortMeaning: 'Sự hay biết rõ ràng, tỉnh táo và không phán xét về những gì đang diễn ra ngay hiện tại.',
    detailedMeaning:
      'Chánh niệm là nhớ quay về với giây phút đang có mặt: biết mình đang thở, đang bước đi, đang nóng giận hay đang bình an, thay vì trôi dạt vào hối tiếc quá khứ hoặc lo âu tương lai.',
    lifeExample:
      'Đang rửa bát thì chỉ biết mình đang rửa bát, cảm nhận nước mát và chuyển động đôi tay, không vừa rửa vừa bực bội chuyện công ty.',
    commonMisconception:
      'Nghĩ rằng Chánh niệm là làm đầu óc trống rỗng, không nghĩ gì. Thực ra là nhận biết rõ ràng ý nghĩ đang xuất hiện mà không bị nó cuốn đi.',
  },
  {
    id: 'tu-dieu-de',
    term: 'Tứ Diệu Đế',
    paliOrSanskrit: 'Cattāri Ariyasaccāni',
    category: 'Nền tảng',
    shortMeaning: 'Bốn sự thật cao quý: Khổ, Nguyên nhân của khổ, Sự chấm dứt khổ, và Con đường diệt khổ.',
    detailedMeaning:
      'Giống như bác sĩ chẩn bệnh: (1) Gọi tên triệu chứng (Khổ đế), (2) Tìm nguyên nhân là tham ái và vô minh (Tập đế), (3) Khẳng định có thể chữa khỏi (Diệt đế), (4) Kê toa thực hành là Bát Chánh Đạo (Đạo đế).',
    lifeExample:
      'Thấy mình bất ổn (Khổ) -> Nhận ra do mình quá kỳ vọng người khác phải theo ý mình (Tập) -> Buông kỳ vọng độc đoán -> Thực tập lắng nghe và nói lời ái ngữ (Đạo).',
    commonMisconception:
      'Chỉ nhớ mỗi chữ "Khổ" mà quên mất Diệt đế (niềm vui giải thoát) và Đạo đế (phương pháp thực hành cụ thể).',
  },
  {
    id: 'bat-chanh-dao',
    term: 'Bát Chánh Đạo',
    paliOrSanskrit: 'Aṭṭhaṅgika Magga',
    category: 'Nền tảng',
    shortMeaning: 'Con đường 8 nhánh đưa đến an lạc và trí tuệ, gồm Giới - Định - Tuệ.',
    detailedMeaning:
      'Gồm: Chánh kiến (nhìn đúng), Chánh tư duy (nghĩ đúng), Chánh ngữ (nói đúng), Chánh nghiệp (làm đúng), Chánh mạng (nghề nghiệp chân chính), Chánh tinh tấn (nỗ lực đúng), Chánh niệm (tỉnh thức), Chánh định (tâm vững chãi).',
    lifeExample:
      'Trước khi gửi một tin nhắn trách móc, dừng lại kiểm tra xem mình có đang nói thật, nói khéo và vì lợi ích chung không (Chánh ngữ).',
    commonMisconception:
      'Tưởng 8 nhánh phải tu lần lượt từng bước riêng lẻ. Thực tế 8 yếu tố hỗ trợ nhau cùng lúc trong đời sống hằng ngày.',
  },
  {
    id: 'duyen-khoi',
    term: 'Duyên Khởi',
    paliOrSanskrit: 'Paṭiccasamuppāda',
    category: 'Nhân quả & Duyên khởi',
    shortMeaning: 'Cái này có thì cái kia có; mọi sự đều nương vào nhiều điều kiện mà hình thành.',
    detailedMeaning:
      'Không có gì tự nhiên sinh ra từ một nguyên nhân duy nhất. Một chiếc bánh mì cần hạt lúa, đất, nước, nắng, người nông dân, thợ làm bánh. Hiểu duyên khởi giúp ta biết ơn và không cực đoan.',
    lifeExample:
      'Một dự án thành công là nhờ cả đồng đội, khách hàng, sức khỏe và thời điểm, nên không tự cao khi thắng và không oán trách một chiều khi thua.',
    commonMisconception:
      'Đánh đồng Duyên khởi với "số phận đã an bài". Duyên khởi cho thấy chỉ cần thay đổi một điều kiện hiện tại, kết quả tương lai sẽ đổi khác.',
  },
  {
    id: 'nghiep',
    term: 'Nghiệp (Hành Động Có Ý Thức)',
    paliOrSanskrit: 'Kamma / Karma',
    category: 'Nhân quả & Duyên khởi',
    shortMeaning: 'Những hành động tạo tác bằng thân, lời nói và ý nghĩ có chủ ý, để lại dấu ấn và quả báo.',
    detailedMeaning:
      'Nghiệp không phải là một thế lực trừng phạt từ bên ngoài, mà là thói quen và hệ quả tự nhiên của chính tâm ý ta. Nghiệp cũ là điều kiện hiện tại, nhưng nghiệp mới ngay lúc này mới quyết định hướng đi tiếp theo.',
    lifeExample:
      'Thói quen nói lời chân thành tạo ra sự tin cậy; thói quen hay cáu gắt khiến tâm dễ bất an và người xung quanh ngại gần.',
    commonMisconception:
      'Hiểu sai "tại nghiệp" rồi buông xuôi, hoặc đổ lỗi cho nạn nhân ("họ khổ là do nghiệp của họ") mà thiếu lòng từ bi giúp đỡ.',
  },
  {
    id: 'tham-san-si',
    term: 'Tam Độc (Tham - Sân - Si)',
    paliOrSanskrit: 'Lobha - Dosa - Moha',
    category: 'Tâm lý học',
    shortMeaning: 'Ba gốc rễ gây ra phiền não: Tham lam muốn chiếm hữu, Sân hận chống đối, Si mê thiếu hiểu biết.',
    detailedMeaning:
      'Tham là kéo về phía mình, Sân là đẩy ra xa hoặc muốn phá hủy, Si là nhìn sai bản chất sự thật (không thấy vô thường, duyên khởi). Mọi khổ tâm đều bắt nguồn từ ba phản ứng này.',
    lifeExample:
      'Lướt mạng thấy người khác giàu sang rồi đố kỵ (Tham + Sân), quên mất mỗi người có hoàn cảnh và giá trị riêng (Si).',
    commonMisconception:
      'Nghĩ rằng người tu không được có ước muốn hay mục tiêu. Phật giáo phân biệt "Tham" (ái luyến mù quáng) với "Chánh dục / Ước nguyện thiện lành" (mong muốn học hỏi, giúp đời).',
  },
  {
    id: 'tu-bi-hy-xa',
    term: 'Tứ Vô Lượng Tâm (Từ - Bi - Hỷ - Xả)',
    paliOrSanskrit: 'Brahmavihāra',
    category: 'Tâm lý học',
    shortMeaning: 'Bốn phẩm chất cao đẹp của trái tim: Tình thương, Lòng trắc ẩn, Niềm vui chia sẻ và Tâm quân bình.',
    detailedMeaning:
      'Từ là mong người khác được an vui; Bi là mong người khác bớt khổ; Hỷ là vui với thành công của người; Xả là không thiên vị, không vướng mắc vào kết quả.',
    lifeExample:
      'Đồng nghiệp được thăng chức, mình thật lòng chúc mừng (Hỷ) thay vì ganh tị.',
    commonMisconception:
      'Hiểu nhầm "Xả" là lạnh lùng, vô cảm, mặc kệ mọi người. Xả đúng nghĩa là thương yêu rộng lớn mà không đòi hỏi sở hữu hay kiểm soát.',
  },
  {
    id: 'nhan-nhuc',
    term: 'Nhẫn Nhục',
    paliOrSanskrit: 'Khanti',
    category: 'Tâm lý học',
    shortMeaning: 'Sức chịu đựng vững vàng, điềm tĩnh trước nghịch cảnh và lời nói trái tai để giữ trí tuệ.',
    detailedMeaning:
      'Nhẫn không phải là nén giận trong lòng cho đến khi bùng nổ, mà là khả năng dừng lại, nhìn sâu để không phản ứng bồng bột gây hại mình và người.',
    lifeExample:
      'Khi khách hàng nóng nảy quát tháo, giữ hơi thở êm, lắng nghe hết vấn đề rồi mới giải thích rõ ràng.',
    commonMisconception:
      'Tưởng Nhẫn nhục là hèn nhát, cam chịu để người khác chà đạp hoặc dung túng cái ác. Nhẫn đi cùng Trí tuệ biết bảo vệ ranh giới đúng đắn một cách bình tĩnh.',
  },
  {
    id: 'buong-xa',
    term: 'Buông Xả (Ly Chấp)',
    paliOrSanskrit: 'Upekkhā / Nekkhamma',
    category: 'Thiền tập',
    shortMeaning: 'Thả lỏng sự bám víu, kiểm soát cực đoan vào những điều ngoài tầm tay.',
    detailedMeaning:
      'Buông không phải là vứt bỏ công việc, gia đình hay tài sản, mà là buông cái tâm cố chấp "mọi thứ bắt buộc phải theo ý tôi". Làm hết sức mình rồi bình thản đón nhận kết quả.',
    lifeExample:
      'Chuẩn bị bài thuyết trình thật kỹ, nhưng khi thiết bị gặp trục trặc vẫn bình tĩnh xử lý thay vì hoảng loạn trách móc.',
    commonMisconception:
      'Hiểu sai Buông xả là vô trách nhiệm, bỏ mặc gia đình hay lười biếng không làm việc.',
  },
  {
    id: 'gioi-dinh-tue',
    term: 'Tam Vô Lậu Học (Giới - Định - Tuệ)',
    paliOrSanskrit: 'Sīla - Samādhi - Paññā',
    category: 'Nền tảng',
    shortMeaning: 'Ba trụ cột thực hành: Sống đạo đức (Giới) -> Tâm vững chãi (Định) -> Thấy đúng sự thật (Tuệ).',
    detailedMeaning:
      'Giới giúp thân khẩu không gây hại, tạo nền tảng tâm không hối tiếc; từ đó tâm dễ an trú (Định); khi tâm yên tĩnh như mặt hồ lặng sóng thì nhìn thấu bản chất sự việc (Tuệ).',
    lifeExample:
      'Không nói dối trong công việc (Giới) -> lòng nhẹ nhõm, tập trung làm việc tốt (Định) -> sáng suốt giải quyết vấn đề (Tuệ).',
    commonMisconception:
      'Chỉ thích học lý thuyết cao siêu (Tuệ suông) mà xem nhẹ việc giữ gìn lời nói, hành động tử tế hằng ngày (Giới).',
  },
  {
    id: 'ngu-gioi',
    term: 'Năm Giới Căn Bản',
    paliOrSanskrit: 'Pañcasīla',
    category: 'Nền tảng',
    shortMeaning: 'Năm nguyên tắc bảo vệ hạnh phúc: Không sát hại, không trộm cắp, không tà hạnh, không nói dối, không chất gây nghiện.',
    detailedMeaning:
      'Đây không phải điều răn cấm đoán cứng nhắc, mà là 5 cam kết nuôi dưỡng tình thương, sự tin cậy và sự tỉnh táo cho chính mình và cộng đồng.',
    lifeExample:
      'Hạn chế lướt mạng vô thức hoặc dùng chất kích thích làm mờ lý trí, giữ đầu óc tỉnh táo để chăm sóc gia đình.',
    commonMisconception:
      'Sợ giữ giới là tự trói buộc mất tự do. Thực chất giữ giới giúp ta tránh khỏi rắc rối pháp lý, đổ vỡ niềm tin và nỗi bất an.',
  },
  {
    id: 'tho',
    term: 'Thọ (Cảm Giác)',
    paliOrSanskrit: 'Vedanā',
    category: 'Tâm lý học',
    shortMeaning: 'Cảm giác dễ chịu (lạc thọ), khó chịu (khổ thọ) hoặc trung tính (xả thọ) khi tiếp xúc sự vật.',
    detailedMeaning:
      'Trong Tứ Niệm Xứ, quán Thọ là bước then chốt để cắt đứt phản ứng tự động: thấy cảm giác khó chịu mà không vội bực bội; thấy cảm giác dễ chịu mà không vội tham đắm.',
    lifeExample:
      'Khi trời nóng bức (khổ thọ trên thân), nhận biết "đây là cảm giác nóng" chứ không biến nó thành sự cáu gắt với người thân.',
    commonMisconception:
      'Lẫn lộn giữa "cảm giác tự nhiên" và "phản ứng khổ tâm". Có cảm giác đau là bình thường, nhưng than vãn chống đối mới tạo ra khổ.',
  },
  {
    id: 'chanh-kien',
    term: 'Chánh Kiến',
    paliOrSanskrit: 'Sammā Diṭṭhi',
    category: 'Nền tảng',
    shortMeaning: 'Cái thấy đúng đắn, phù hợp với sự thật nhân quả, vô thường và Tứ Diệu Đế.',
    detailedMeaning:
      'Chánh kiến là nền tảng của Bát Chánh Đạo. Thấy đúng thì nghĩ mới đúng, nói mới đúng và hành động mới không lầm đường.',
    lifeExample:
      'Hiểu rằng hạnh phúc bền vững đến từ sự bình an nội tâm và sống tử tế, không chỉ từ việc tích lũy vật chất bằng mọi giá.',
    commonMisconception:
      'Đồng nhất Chánh kiến với niềm tin mù quáng hoặc bảo thủ cho rằng chỉ quan điểm của mình mới đúng.',
  },
  {
    id: 'thien-chi-thien-quan',
    term: 'Thiền Chỉ & Thiền Quán',
    paliOrSanskrit: 'Samatha & Vipassanā',
    category: 'Thiền tập',
    shortMeaning: 'Chỉ là làm tâm lắng dịu, tập trung; Quán là nhìn sâu thấy rõ bản chất vô thường, duyên khởi.',
    detailedMeaning:
      'Ví như muốn nhìn đáy hồ cá: trước hết phải để nước lắng trong (Chỉ), sau đó mới thấy rõ sỏi đá cá bơi (Quán). Hai phương pháp này bổ trợ cho nhau.',
    lifeExample:
      'Ngồi yên theo dõi 10 hơi thở để bình tĩnh lại (Chỉ), sau đó quan sát xem cơn lo âu đang đến từ suy nghĩ nào (Quán).',
    commonMisconception:
      'Nghĩ rằng ngồi thiền phải thấy ánh sáng, thần thông hay xuất hồn. Mục tiêu của thiền là tỉnh thức, sáng suốt và bớt phiền não.',
  },
  {
    id: 'tam-bao',
    term: 'Tam Bảo (Phật - Pháp - Tăng)',
    paliOrSanskrit: 'Tiratana',
    category: 'Nền tảng',
    shortMeaning: 'Ba ngôi quý báu làm điểm tựa: Người tỉnh thức (Phật), Con đường chân lý (Pháp), Cộng đồng tu tập (Tăng).',
    detailedMeaning:
      'Quy y Tam Bảo là quay về nương tựa hạt giống tỉnh thức nơi chính mình (Phật), lời dạy đúng đắn giúp chuyển hóa khổ đau (Pháp) và những người bạn lành cùng đi trên đường thiện (Tăng).',
    lifeExample:
      'Khi gặp biến cố, thay vì tìm thầy bói giải hạn, ta tìm đọc một bài kinh (Pháp) và chia sẻ với bạn đồng tu đáng tin cậy (Tăng).',
    commonMisconception:
      'Nghĩ rằng Quy y là xin xỏ một vị thần linh ban phước giáng họa thay cho nỗ lực chuyển hóa của bản thân.',
  },
];
