// ============================================================================
//  DỮ LIỆU KỶ NIỆM — chỉ cần sửa file này.
//
//  Mỗi kỷ niệm là một tầng của tòa tháp, đi lên bằng cái thang.
//  Mở kỷ niệm  -> một hộp quà rơi xuống tầng đó.
//  Mở hộp quà  -> hiện ra món đồ gắn với kỷ niệm.
//
//  title : tên kỷ niệm
//  date  : ngày (ghi kiểu gì cũng được)
//  text  : kể lại kỷ niệm, xuống dòng bằng \n
//  photo : ảnh (tuỳ chọn). Bỏ ảnh vào thư mục "anh" cạnh file này rồi ghi
//          'anh/ten-anh.jpg'. Để '' nếu không có ảnh.
//  gift  : món quà mở ra
//     icon : một emoji (🎟️ 🧋 🌂 🎡 🍜 🧸 💍 ...)
//     name : tên món đồ
//     note : lời nhắn kèm món đồ
// ============================================================================

window.TEN_NGUOI_NHAN = 'Minh Nguyệt'
window.BIET_DANH = 'con mèo'          // màn mở đầu: "Gửi con mèo Minh Nguyệt"
window.TEN_NGUOI_GUI = 'Anh'          // ký tên ở cuối
window.LOI_KET =
  'Cảm ơn con mèo vì đã đi cùng anh qua từng bậc thang này.\nCòn nhiều tầng nữa, mình xây tiếp nhé.'

// Hai bé mèo đi theo. Đến gần một bé rồi bấm "Mở" để xem ảnh.
window.MEO_CUNG = [
  {
    ten: 'Mi',
    mo_ta: 'Mèo cam. Chuyên gia ngủ góc tủ, mê được gãi cằm.',
    anh: ['anh/mi-1.jpg', 'anh/mi-2.jpg', 'anh/mi-3.jpg', 'anh/mi-4.jpg', 'anh/mi-5.jpg', 'anh/mi-6.jpg', 'anh/mi-7.jpg', 'anh/mi-8.jpg', 'anh/mi-9.jpg', 'anh/mi-10.jpg', 'anh/mi-11.jpg', 'anh/mi-12.jpg', 'anh/mi-13.jpg', 'anh/mi-14.jpg', 'anh/mi-15.jpg', 'anh/mi-16.jpg', 'anh/mi-17.jpg', 'anh/mi-18.jpg', 'anh/mi-19.jpg', 'anh/mi-20.jpg', 'anh/mi-21.jpg', 'anh/hai-dua-1.jpg', 'anh/hai-dua-2.jpg', 'anh/hai-dua-cao-long.jpg'],
  },
  {
    ten: 'Bông',
    mo_ta: 'Mèo Anh lông ngắn màu kem. Hay lè lưỡi trêu người ta.',
    anh: ['anh/bong-1.jpg', 'anh/bong-2.jpg', 'anh/hai-dua-1.jpg', 'anh/hai-dua-2.jpg', 'anh/hai-dua-cao-long.jpg'],
  },
]

window.KY_NIEM = [
  {
    title: 'Tin nhắn đầu tiên',
    date: '23/02/2025',
    text: 'đn addfriend em nhưng mà gần 1 ngày em mới accept =)))',
    photo: 'anh/tin-nhan-dau-tien.jpg',
    anh_khung: 'anh/tin-nhan-dau-tien.jpg', // ảnh hiện trong khung sau khi mở kỷ niệm
    gift: {
      icon: '🐦',
      name: 'Con chim cúc cu trên cửa sổ',
      note: 'Con chim hôm ấy được nhờ đi hỏi xem em làm gì mà bận thế. Nó chưa kịp hót thì mình đã nói chuyện với nhau tới tận bây giờ.',
    },
  },
  {
    title: 'Buổi hẹn đầu tiên',
    date: '',
    anh_khung: 'anh/hen-1-hoa.jpg', // ảnh hiện trong khung sau khi mở kỷ niệm
    // Kỷ niệm nhiều đoạn: mỗi đoạn có 1–2 ảnh và một câu
    doan: [
      { anh: ['anh/hen-1-hoa.jpg', 'anh/hen-1-khan.jpg'], loi: 'buổi date đầu tiên sau khá nhiều lần hụt vì ai đó đi nối mi nên sưng mắt' },
      { anh: ['anh/hen-1-xe.jpg', 'anh/hen-1-bimbim.jpg'], loi: 'sau khi đi về còn qua ship bim bim cho tui vs bạn tui =)))' },
    ],
    gift: {
      icon: '💐',
      name: 'Bó hoa và tấm thiệp',
      note: 'tặng em 8/3',
      photo: 'anh/hen-1-qua.jpg',
    },
    // Món đồ rơi xuống cạnh hộp quà, bấm vào để đọc lời nhắn
    vat: {
      loai: 'dong-ho-cat',
      ten: 'Đồng hồ cát',
      loi: 'Đn vẫn mong em sẽ sống chậm lại, và luôn trân trọng những phút giây mình có nhau',
    },
  },
  {
    title: 'Quán Grootto',
    date: '',
    // quan: tầng này không có khung, đi sang trái là vào quán. Kỷ niệm mở ở sofa da đen góc tối tầng 2 của quán.
    quan: 'grootto',
    // kỷ niệm phụ: gương trên lò sưởi tầng 2 (không có quà, không tính vào số quà)
    // o: chỗ đặt trong quán — 'guong' (gương lò sưởi), 'sofa' (đầu sofa da đen có gối caro đỏ), 'sofa-t3' (sofa mây tầng 3)
    // ten: tiêu đề thẻ (bỏ trống thì ghi 'bonus <3')
    bonus: [
      { o: 'guong', anh: ['anh/bonus-guong-lo-suoi.jpg'] },
      { o: 'sofa', anh: ['anh/bonus-sofa-1.jpg', 'anh/bonus-sofa-2.jpg', 'anh/bonus-sofa-3.jpg'] },
      // sofa mây tầng 3: kỷ niệm nhỏ, không có quà
      { o: 'sofa-t3', ten: 'Chạy deadline', anh: ['anh/grootto-t3-deadline.jpg'], loi: 'con mèo khóc sưng mắt vì phải chạy deadline' },
    ],
    text: '',
    photo: '',
    doan: [
      { anh: ['anh/grootto-sofa-den.jpg', 'anh/grootto-ngu.jpg'], loi: 'con mèo ngủ ở grootto' },
      { anh: ['anh/grootto-goc-toi.jpg'] },
    ],
    gift: { icon: '💨', name: 'Cái pod', note: 'ở đúng chỗ này đn mất cái pod =)))', photo: 'anh/grootto-qua-pod.jpg' },
  },
  {
    title: 'Chính thức yêu nhau',
    date: '04/04/2025',
    // chuyen: tầng này không có khung, đi sang trái là ra đường. Lên ô tô (Đạt lái), lái sang trái:
    // nửa đầu lên Thái Nguyên (các chặng), nửa sau về Hà Nội; tới trọ của con mèo thì Đức xuống tỏ tình,
    // xong cảnh đó mới mở thẻ kỷ niệm này.
    chuyen: 'thai-nguyen',
    to_tinh: 'Minh Nguyệt ơi, làm người yêu đn nhé?',
    tra_loi: 'Ừm ❤',
    // chang: các chặng trên đường, đi qua lần đầu thì mở (thêm/bớt tuỳ ý)
    // ten/loi để trống thì thẻ chỉ có ảnh, cột ghi "Chặng 1, 2..."
    chang: [
      { ten: '', anh: ['anh/tn-chang-1.jpg'], loi: '' },
      { ten: '', anh: ['anh/tn-chang-2.jpg'], loi: '' },
      { ten: '', anh: ['anh/tn-chang-3.jpg'], loi: '' },
      { ten: '', anh: ['anh/tn-chang-4.jpg'], loi: '' },
    ],
    // bonus sau khi tỏ tình, ở điểm dừng — o: 'ghe' (ghế đá), 'hoalo' (cổng nhà tù Hoả Lò cạnh xe)
    bonus_sau: [
      { o: 'ghe', video: 'anh/ki-niem-meomeo.mp4' },
      { o: 'hoalo', anh: ['anh/bonus-hoa-lo.jpg'], loi: 'đi nhà tù Hoả Lò' },
    ],
    text: '',
    photo: '',
    // không có quà
  },
  {
    title: 'Đi concert Anh Trai Vượt Ngàn Chông Gai',
    date: '15/06/2025', // buổi mưa to nhất
    // chuyen 'ocean-park': tầng này không có khung, đi sang trái là ra đường. Đức chở con mèo bằng xe máy,
    // ghé homestay ở Vinhomes Ocean Park (các chặng), rồi tới concert ở Ocean Park 3; xem concert xong mới mở thẻ này.
    chuyen: 'ocean-park',
    // o: 'khuon-vien' = chặng đặt ở khuôn viên concert (cạnh logo lớn), không có o thì rải trên nửa đường đầu
    chang: [
      { ten: 'Homestay ở Ocean Park', anh: ['anh/ocp-homestay.jpg'], loi: '' },
      { o: 'khuon-vien', ten: 'Khuôn viên concert', anh: ['anh/ocp-khuon-vien-1.jpg', 'anh/ocp-khuon-vien-2.jpg', 'anh/ocp-khuon-vien-3.jpg', 'anh/ocp-khuon-vien-4.jpg', 'anh/ocp-khuon-vien-5.jpg', 'anh/ocp-khuon-vien-6.jpg'], loi: '' },
    ],
    text: '',
    photo: '',
    doan: [
      { anh: ['anh/ocp-san-khau-1.jpg', 'anh/ocp-san-khau-2.jpg'] },
      { anh: ['anh/ocp-san-khau-3.jpg', 'anh/ocp-san-khau-4.jpg'] },
    ],
    // không có quà
  },
]

// Đức Nguyễn: bấm vào nhân vật Đức (đường về Thái Nguyên) thì hiện các ảnh này
window.DUC = {
  ten: 'Đức Nguyễn',
  mo_ta: 'hồi còn rất đẹp trai và phong độ',
  anh: ['anh/duc-1.jpg', 'anh/duc-2.jpg', 'anh/duc-3.jpg', 'anh/duc-4.jpg', 'anh/duc-5.jpg', 'anh/duc-6.jpg'],
}

// Tầng trên cùng còn đang làm: true thì hiện biển UNDER CONSTRUCTION thay cho trái tim
window.DANG_XAY = true
