import type { QuizQuestion } from '../types/dharma';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // WEEKLY QUIZ (Tuần 1 - Nền tảng & Chuyển hóa)
  {
    id: 'w1',
    period: 'weekly',
    relatedLessonId: 'simsapa',
    question: 'Ý nghĩa cốt lõi của hình ảnh "Nắm lá trong tay" (Kinh Rừng Sīsapā / Siṃsapā) là gì?',
    options: [
      'Người học Phật phải đọc thuộc toàn bộ kinh sách như lá trong rừng mới giác ngộ.',
      'Đức Phật chỉ dạy những điều thiết thực giúp chuyển hóa khổ đau và mang lại an lạc.',
      'Kinh điển Phật giáo rất ít, chỉ có vài trang ngắn.',
      'Chỉ cần giữ lá cây trong nhà để cầu may mắn.',
    ],
    correctIndex: 1,
    explanation:
      'Đức Phật dạy rằng điều Ngài biết rất nhiều như lá trong rừng, nhưng điều Ngài giảng dạy chỉ như nắm lá trong tay vì đó là những điều thiết thực đưa đến hết khổ và bình an.',
  },
  {
    id: 'w2',
    period: 'weekly',
    relatedLessonId: 'tu-dieu-de-day2',
    question: 'Theo Tứ Diệu Đế, nguyên nhân gốc rễ tạo nên khổ tâm là gì?',
    options: [
      'Do người xung quanh không hiểu mình.',
      'Do số phận đã an bài từ kiếp trước.',
      'Do lòng tham ái, bám víu và đòi hỏi mọi thứ phải theo ý mình.',
      'Do mình làm việc quá chăm chỉ.',
    ],
    correctIndex: 2,
    explanation:
      'Tập đế chỉ rõ: chính tâm tham ái, chấp chặt và chống đối thực tại là nguyên nhân sinh ra khổ não. Khi buông bớt sự bám víu cứng nhắc, tâm sẽ nhẹ nhàng hơn.',
  },
  {
    id: 'w3',
    period: 'weekly',
    relatedLessonId: 'anapanasati-day3',
    question: 'Khi ngồi thực tập Quán Niệm Hơi Thở mà thấy nhiều suy nghĩ xuất hiện, ta nên làm gì?',
    options: [
      'Gồng mình ép đầu óc phải trống rỗng ngay lập tức.',
      'Bỏ cuộc vì nghĩ mình không có duyên với thiền.',
      'Nhẹ nhàng nhận biết mình đang suy nghĩ, mỉm cười và đưa chú ý trở về hơi thở.',
      'Tự trách bản thân sao tâm cứ chạy lung tung.',
    ],
    correctIndex: 2,
    explanation:
      'Suy nghĩ khởi lên là tự nhiên. Thực tập Chánh niệm là nhận biết sự việc đang diễn ra mà không phán xét hay gồng ép, rồi dịu dàng quay về hơi thở.',
  },
  {
    id: 'w4',
    period: 'weekly',
    relatedLessonId: 'hai-mui-ten-day5',
    question: 'Trong Kinh Hai Mũi Tên, "Mũi tên thứ hai" tượng trưng cho điều gì?',
    options: [
      'Cơn đau thể xác hoặc sự cố khách quan vừa xảy ra.',
      'Sự than vãn, oán trách, lo sợ phóng đại do tâm tự tạo thêm.',
      'Lời khuyên chân thành của bạn bè.',
      'Sự giúp đỡ của bác sĩ khi bị bệnh.',
    ],
    correctIndex: 1,
    explanation:
      'Mũi tên thứ nhất là biến cố hoặc đau đớn khách quan khó tránh. Mũi tên thứ hai là phản ứng khổ tâm, tự dằn vặt hay giận dữ mà chính mình bắn thêm vào mình.',
  },
  {
    id: 'w5',
    period: 'weekly',
    relatedLessonId: 'dap-tat-lua-gian-day7',
    question: 'Hiểu lầm nào sau đây dẫn đến thực hành SAI về "Nhẫn nhục" và "Không giận"?',
    options: [
      'Nhận biết cơn giận đang có mặt rồi tạm dừng 10 phút trước khi phản ứng.',
      'Đè nén cơn giận xuống sâu, ngoài mặt cười nhưng trong lòng ấm ức tích tụ.',
      'Quán chiếu rằng người kia cũng đang bị áp lực và khổ đau chi phối.',
      'Giữ hơi thở êm để không nói lời tổn thương người khác.',
    ],
    correctIndex: 1,
    explanation:
      'Nhẫn nhục không phải là kìm nén chịu đựng một cách uất ức hay dung túng cái sai, mà là giữ sự điềm tĩnh sáng suốt để chăm sóc cơn giận và bảo vệ ranh giới đúng đắn.',
  },

  // MONTHLY QUIZ (Tháng 1 - Tổng hợp & Ứng dụng)
  {
    id: 'm1',
    period: 'monthly',
    relatedLessonId: 'phap-cu-tam-dan-dau-day4',
    question: 'Tình huống: Bạn định nhắn một tin nhắn mỉa mai đồng nghiệp vì họ trễ hẹn, rồi biện minh "tâm tôi tốt, tôi chỉ nói thẳng". Theo Kinh Pháp Cú, điều gì đúng?',
    options: [
      'Đúng, miễn tâm không ác thì nói năng cay nghiệt cũng không sao.',
      'Sai, vì lời nói mang năng lượng sân hận sẽ tạo ra bất an cho cả hai phía.',
      'Đúng, vì nói thẳng luôn cần thiết bất chấp cảm xúc người nghe.',
      'Không liên quan đến đạo Phật.',
    ],
    correctIndex: 1,
    explanation:
      '"Ý dẫn đầu các pháp". Nếu xuất phát từ ý bực bội muốn làm người khác bẽ mặt, khổ não sẽ theo sau như bánh xe lăn theo chân bò kéo.',
  },
  {
    id: 'm2',
    period: 'monthly',
    relatedLessonId: 'duyen-khoi-day9',
    question: 'Cách hiểu ĐÚNG nhất về "Duyên Khởi" trong đời sống hằng ngày là gì?',
    options: [
      'Mọi thứ đều do số phận an bài sẵn, cố gắng cũng vô ích.',
      'Mọi sự hình thành từ nhiều điều kiện nương nhau; thay đổi điều kiện hiện tại sẽ đổi được kết quả.',
      'Gặp khó khăn thì gọi là "hết duyên" và bỏ mặc.',
      'Chỉ cần ngồi cầu nguyện thì duyên tốt tự đến.',
    ],
    correctIndex: 1,
    explanation:
      'Duyên khởi là quy luật tương duyên: cái này có thì cái kia có. Vì không cố định nên nỗ lực thiện lành hiện tại của bạn chính là nhân duyên mới làm thay đổi tương lai.',
  },
  {
    id: 'm3',
    period: 'monthly',
    relatedLessonId: 'thien-sinh-day8',
    question: 'Theo Kinh Thiện Sinh, người tại gia thực hành "lạy sáu phương" đúng tinh thần Đức Phật là:',
    options: [
      'Mỗi sáng thắp hương vái lạy đủ 6 hướng Đông, Tây, Nam, Bắc, Trên, Dưới.',
      'Làm tròn bổn phận yêu thương, tôn trọng và trách nhiệm hai chiều với cha mẹ, thầy cô, vợ chồng, bạn bè, nhân viên và bậc tu hành.',
      'Rời bỏ gia đình hoàn toàn để không còn vướng bận.',
      'Chỉ lo làm giàu thật nhanh để cúng dường.',
    ],
    correctIndex: 1,
    explanation:
      'Đức Phật chuyển hóa nghi lễ hình thức thành đạo đức sống thực tế trong 6 mối quan hệ gia đình và xã hội.',
  },
  {
    id: 'm4',
    period: 'monthly',
    relatedLessonId: 'vo-nga-tuong-day10',
    question: 'Khi bị người khác chê ý tưởng dự án của mình, ứng dụng tinh thần "Vô Ngã" giúp bạn phản ứng thế nào?',
    options: [
      'Tự ái vì nghĩ họ đang phủ nhận toàn bộ giá trị con người mình.',
      'Tách "cái tôi" ra khỏi "ý tưởng dự án", bình tĩnh lắng nghe xem góp ý nào hữu ích.',
      'Cãi lại đến cùng để bảo vệ thể diện.',
      'Bỏ bê công việc vì "tôi không tồn tại".',
    ],
    correctIndex: 1,
    explanation:
      'Vô ngã giúp ta thấy mọi ý kiến, cảm xúc chỉ là hiện tượng tạm thời hợp thành từ nhiều duyên, nhờ đó bớt tự ái và học hỏi khách quan hơn.',
  },
  {
    id: 'm5',
    period: 'monthly',
    relatedLessonId: 'kim-cang-day12',
    question: 'Câu "Ưng vô sở trụ nhi sinh kỳ tâm" trong Kinh Kim Cang khuyên người học Phật điều gì?',
    options: [
      'Không cần làm việc thiện vì mọi thứ đều như mộng huyễn.',
      'Hết lòng làm việc thiện và yêu thương, nhưng không dính mắc vào công lao hay đòi hỏi đền đáp.',
      'Không được có nhà cửa hay công việc ổn định.',
      'Chỉ ngồi yên một chỗ không tiếp xúc với ai.',
    ],
    correctIndex: 1,
    explanation:
      'Làm hết mình với tâm rộng mở, không chấp công, không kẹt vào khen chê — đó là cách ứng dụng trí tuệ Bát Nhã vào đời sống.',
  },
];
