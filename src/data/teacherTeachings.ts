import type { TeacherTeaching } from '../types/dharma';

/**
 * Danh mục bài giảng giải của Quý Thầy do Chủ App biên soạn & quản lý.
 * Chủ App có thể thêm/bớt trực tiếp tại mã nguồn này và push lên Git,
 * hoặc soạn trong mục "Cài đặt -> Quản trị Chủ App" rồi xuất ra để cập nhật.
 */
export const DEFAULT_TEACHER_TEACHINGS: TeacherTeaching[] = [
  {
    id: 'tt-simsapa-1',
    lessonId: 'simsapa',
    teacherName: 'Thiền sư Thích Nhất Hạnh',
    title: 'Nắm lá trong tay — Học những gì chuyển hóa khổ đau',
    level: 'so-co',
    summary:
      'Đức Phật không muốn các đệ tử mất thì giờ vào những tranh luận siêu hình vô ích. Ngài chỉ trao những phương pháp thực tập có khả năng trị liệu ngay trong đời sống hiện tại: nhận diện nỗi khổ và con đường chấm dứt khổ đau.',
    linkUrl: 'https://langmai.org',
    linkLabel: 'Đọc thêm tại Làng Mai',
  },
  {
    id: 'tt-simsapa-2',
    lessonId: 'simsapa',
    teacherName: 'TT. Thích Pháp Hòa',
    title: 'Biết chọn điều thiết yếu để tu tập mỗi ngày',
    level: 'all',
    summary:
      'Kinh điển nhiều như lá trong rừng, nhưng mỗi người chỉ cần một nắm lá vừa đủ cho căn bệnh của mình. Người hay giận thì học bài kinh về tâm từ; người hay lo âu thì tập quay về hơi thở.',
  },
  {
    id: 'tt-tudieude-1',
    lessonId: 'tu-dieu-de-day2',
    teacherName: 'HT. Thích Thanh Từ',
    title: 'Tứ Diệu Đế là nền tảng của mọi pháp môn',
    level: 'trung-cap',
    summary:
      'Dù tu Thiền, Tịnh hay Mật, cốt lõi vẫn là thấy rõ Khổ và nguyên nhân của Khổ để chuyển hóa. Đừng tìm kiếm phép màu bên ngoài mà quên sửa đổi lòng tham ái bên trong.',
  },
];
