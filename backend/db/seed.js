const db = require('./database');

const tourCount = db.prepare('SELECT COUNT(*) as count FROM tours').get();
if (tourCount.count === 0) {
  const insertTour = db.prepare(`
    INSERT INTO tours (name, location, agent_code, original_price, sale_price, discount, rating, reviews_count, image, category, duration, featured, description, highlights, includes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const tours = [
    // ====== BÀ NÀ HILLS TOURS (từ banahillstickets.com) ======
    [
      'TOUR BÀ NÀ HILLS BAN ĐÊM - HOÀNG HÔN GOLDEN BRIDGE',
      'Đà Nẵng',
      'TG-83469',
      1800000,
      1625000,
      10,
      4.9,
      2700,
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
      'bana',
      '7-8 giờ',
      1,
      'Trải nghiệm độc quyền ngắm hoàng hôn trên Cầu Vàng huyền thoại tại Bà Nà Hills. Tour đêm đặc biệt với ánh đèn lung linh của Làng Pháp và các trò chơi hấp dẫn tại Sun World. Khởi hành từ Đà Nẵng hoặc Hội An.',
      '["Cầu Vàng Golden Bridge","Làng Pháp French Village","Hầm rượu Debay","Vườn hoa Le Jardin","Cáp treo dài nhất thế giới","Khu vui chơi Fantasy Park"]',
      '["Vé cáp treo khứ hồi","Xe đưa đón từ Đà Nẵng/Hội An","Hướng dẫn viên tiếng Việt","Bảo hiểm du lịch","Skip-the-line ưu tiên"]'
    ],
    [
      'TOUR BÀ NÀ HILLS NHÓM NHỎ - TRỌN GÓI 1 NGÀY',
      'Đà Nẵng',
      'TG-83469',
      1750000,
      1575000,
      10,
      4.9,
      2700,
      'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=600&q=80',
      'bana',
      '8 giờ',
      1,
      'Tour Bà Nà Hills nhóm nhỏ trọn gói 1 ngày - trải nghiệm dịch vụ VIP với số lượng khách giới hạn. Khởi hành từ Đà Nẵng hoặc Hội An, tham quan đầy đủ các điểm nổi tiếng. Đại lý chính thức Sun World với hơn 15 năm kinh nghiệm và 2.700+ đánh giá 5 sao TripAdvisor.',
      '["Cầu Vàng Golden Bridge","Làng Pháp French Village","Hầm rượu Debay Wine Cellar","Vườn hoa Le Jardin D\'Amour","Fantasy Park","Đỉnh Chúa 1.487m"]',
      '["Vé cáp treo khứ hồi người lớn","Xe đưa đón chuyên dụng","Hướng dẫn viên chuyên nghiệp","Bảo hiểm du lịch","Skip-the-line không chờ đợi"]'
    ],
    [
      'COMBO CÁP TREO + BUFFET TRƯA BÀ NÀ HILLS',
      'Đà Nẵng',
      'TG-83469',
      1400000,
      1250000,
      11,
      4.8,
      1850,
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
      'bana',
      '1 ngày',
      1,
      'Combo vé cáp treo Bà Nà Hills kết hợp buffet trưa tại nhà hàng trên đỉnh núi. Thưởng thức hơn 50 món ăn Việt - Âu cao cấp với tầm nhìn toàn cảnh Đà Nẵng. Giá ưu đãi khi đặt combo so với mua lẻ.',
      '["Vé cáp treo khứ hồi","Buffet trưa 50+ món Việt-Âu","Cầu Vàng Golden Bridge","Làng Pháp","Fantasy Park","View Đà Nẵng từ đỉnh 1.487m"]',
      '["Vé cáp treo người lớn","Buffet trưa tại nhà hàng","Bàn đặt sẵn ưu tiên","Hướng dẫn tham quan","Bảo hiểm"]'
    ],
    [
      'TOUR NÚI THẦN TÀI + BÀ NÀ HILLS TRỌN GÓI',
      'Đà Nẵng',
      'TG-83469',
      2100000,
      1950000,
      7,
      4.8,
      980,
      'https://images.unsplash.com/photo-1540202404-a2f29016b523?w=600&q=80',
      'bana',
      '10 giờ',
      1,
      'Khám phá hai điểm đến huyền thoại của Đà Nẵng trong một ngày: Núi Thần Tài với suối khoáng nóng và Bà Nà Hills với Cầu Vàng nổi tiếng. Tour trọn gói, không phát sinh chi phí.',
      '["Núi Thần Tài & suối khoáng nóng","Cầu Vàng Golden Bridge","Làng Pháp French Village","Fantasy Park","Bảo tàng sáp","Đỉnh núi 1.487m"]',
      '["Vé vào cổng cả 2 điểm","Vé cáp treo Bà Nà Hills","Xe đưa đón chuyên dụng","Hướng dẫn viên","Bảo hiểm du lịch"]'
    ],
    [
      'VÉ CÁP TREO BÀ NÀ HILLS - ĐẶT ONLINE GIÁ TỐT',
      'Đà Nẵng',
      'TG-83469',
      1100000,
      1000000,
      9,
      4.9,
      3200,
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
      'bana',
      'Linh hoạt',
      0,
      'Vé cáp treo Bà Nà Hills chính hãng đặt online - giá tốt nhất thị trường. Trẻ em từ 1m-1.4m: 800.000đ | Trẻ dưới 1m: Miễn phí. Vé có giá trị trong ngày. Dịch vụ Skip-the-line không cần xếp hàng.',
      '["Cáp treo dài nhất thế giới (kỷ lục Guinness)","Cầu Vàng Golden Bridge","Làng Pháp French Village","Hầm rượu Debay","Vườn hoa Le Jardin","Fantasy Park & trò chơi"]',
      '["Vé cáp treo khứ hồi","Skip-the-line ưu tiên","Vào cổng Sun World","Tất cả điểm tham quan trong khu"]'
    ],
    [
      'WOW PASS BÀ NÀ HILLS - SKIP THE LINE VIP',
      'Đà Nẵng',
      'TG-83469',
      1200000,
      1000000,
      17,
      5.0,
      645,
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80',
      'bana',
      'Linh hoạt',
      0,
      'WOW Pass Bà Nà Hills - dịch vụ VIP không cần xếp hàng. Có 3 gói: Silver (300.000đ - Skip-the-line), Gold (1.000.000đ - Skip-the-line + ăn uống), Platinum (3.000.000đ - Premium full service). Trải nghiệm đỉnh cao không lo chờ đợi.',
      '["Skip-the-line không xếp hàng","Ưu tiên lên cáp treo","Khu vực VIP riêng","Quyền lợi ăn uống (gói Gold/Platinum)","Dịch vụ concierge (gói Platinum)"]',
      '["WOW Pass Silver/Gold/Platinum tùy chọn","Vé cáp treo ưu tiên","Hỗ trợ 24/7 tại chỗ","Đại lý chính thức Sun World"]'
    ],
    // ====== CÁC TOUR KHÁC ======
    [
      'TOUR TẾT - QUY NHƠN - PHÚ YÊN 4N3D',
      'Phú Yên',
      'TG-83469',
      5550000,
      4999000,
      10,
      4.9,
      128,
      'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=600&q=80',
      'domestic',
      '4N3D',
      1,
      'Khám phá vẻ đẹp hoang sơ của Phú Yên và Quy Nhơn với chương trình tour đặc biệt dịp Tết. Tận hưởng bãi biển trong xanh, ẩm thực địa phương và các điểm tham quan nổi tiếng.',
      '["Gành Đá Đĩa","Đầm Ô Loan","Bãi Xép","Mũi Điện","Tháp Đôi Quy Nhơn"]',
      '["Vé máy bay khứ hồi","Khách sạn 3 sao","Ăn sáng mỗi ngày","Xe đưa đón","Hướng dẫn viên"]'
    ],
    [
      'TOUR ĐÀ LẠT - BẢO LỘC 4N3D',
      'Lâm Đồng',
      'TG-83469',
      5550000,
      4999000,
      10,
      4.9,
      95,
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80',
      'domestic',
      '4N3D',
      1,
      'Khám phá thành phố ngàn hoa Đà Lạt và vùng trà xanh Bảo Lộc. Tour lý tưởng cho những ai yêu thích khí hậu mát mẻ và thiên nhiên tươi đẹp.',
      '["Hồ Xuân Hương","Thung Lũng Tình Yêu","Đồi chè Bảo Lộc","Thiền Viện Trúc Lâm","Vườn Quốc gia Bidoup"]',
      '["Vé xe khứ hồi","Khách sạn 3 sao","Ăn sáng mỗi ngày","Xe tham quan","Hướng dẫn viên"]'
    ],
    [
      'LANDTOUR CHÂU ÂU 2N1D',
      'Châu Âu',
      'TG-83469',
      5550000,
      4999000,
      10,
      4.9,
      76,
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80',
      'international',
      '2N1D',
      1,
      'Trải nghiệm văn hóa châu Âu qua chương trình landtour độc đáo. Thăm quan các địa danh nổi tiếng và tận hưởng ẩm thực Địa Trung Hải.',
      '["Tháp Eiffel Paris","Bảo tàng Louvre","Rome","Vatican","Venice"]',
      '["Khách sạn 4 sao","Ăn sáng buffet","Xe tham quan","Hướng dẫn viên tiếng Việt","Bảo hiểm du lịch"]'
    ],
    [
      'TOUR NHA TRANG 1N2D',
      'Khánh Hòa',
      'TG-83469',
      5550000,
      4999000,
      10,
      4.9,
      142,
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80',
      'domestic',
      '1N2D',
      1,
      'Tận hưởng kỳ nghỉ biển tuyệt vời tại Nha Trang - thiên đường du lịch biển của Việt Nam. Khám phá các đảo đẹp và hoạt động thể thao dưới nước.',
      '["Đảo Hòn Mun","Đảo Hòn Tằm","Vịnh Nha Trang","Tháp Bà Ponagar","Viện Hải dương học"]',
      '["Vé xe khứ hồi","Khách sạn biển 3 sao","Ăn sáng","Tour đảo","Hướng dẫn viên"]'
    ],
    [
      'TOUR ĐÀ LẠT 3N2D',
      'Lâm Đồng',
      'TG-83469',
      5550000,
      4999000,
      10,
      4.9,
      88,
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
      'domestic',
      '3N2D',
      1,
      'Chương trình 3 ngày 2 đêm tại Đà Lạt - thành phố mộng mơ trên cao nguyên. Thăm quan các điểm đến nổi tiếng và trải nghiệm cuộc sống địa phương.',
      '["Hồ Tuyền Lâm","Thác Prenn","Làng Cù Lần","Vườn hoa","Đà Lạt về đêm"]',
      '["Vé xe khứ hồi","Khách sạn 3 sao","Ăn sáng","Xe tham quan","Hướng dẫn viên"]'
    ],
    [
      'TOUR CẦN THƠ - CÔN ĐẢO 2N2D',
      'Cần Thơ',
      'TG-83469',
      5550000,
      4999000,
      10,
      4.9,
      63,
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80',
      'domestic',
      '2N2D',
      1,
      'Khám phá vùng đồng bằng sông Cửu Long và đảo Côn Đảo lịch sử. Tour kết hợp trải nghiệm văn hóa sông nước và thiên nhiên hoang dã.',
      '["Chợ nổi Cái Răng","Vườn cò Bằng Lăng","Nghĩa trang Hàng Dương","Vườn Quốc gia Côn Đảo","Bãi Đầm Trầu"]',
      '["Vé máy bay khứ hồi","Khách sạn 3 sao","Ăn đủ 3 bữa","Xe tham quan","Hướng dẫn viên"]'
    ],
    [
      'TOUR HÀ NỘI - HẠ LONG 3N2D',
      'Hà Nội',
      'TG-83469',
      7200000,
      6500000,
      9,
      4.8,
      110,
      'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=600&q=80',
      'domestic',
      '3N2D',
      0,
      'Khám phá thủ đô nghìn năm văn hiến Hà Nội và kỳ quan thiên nhiên Hạ Long.',
      '["Hồ Hoàn Kiếm","Văn Miếu","Vịnh Hạ Long","Hang Đầu Gỗ","Đảo Ti Tốp"]',
      '["Vé máy bay","Cruise 2 ngày 1 đêm","Khách sạn 4 sao","Ăn đủ bữa","Hướng dẫn viên"]'
    ],
    [
      'TOUR PHÚ QUỐC 4N3D',
      'Kiên Giang',
      'TG-83469',
      8500000,
      7800000,
      8,
      4.9,
      156,
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80',
      'domestic',
      '4N3D',
      0,
      'Thiên đường nghỉ dưỡng Phú Quốc với bãi biển trắng mịn và nước biển trong xanh.',
      '["Bãi Sao","Cáp treo Hòn Thơm","VinWonders","Làng chài","Sunset Sanato"]',
      '["Vé máy bay khứ hồi","Resort 4 sao","Ăn sáng buffet","Tour đảo","Hướng dẫn viên"]'
    ],
    [
      'TOUR SINGAPORE 4N3D',
      'Singapore',
      'TG-83469',
      15000000,
      13500000,
      10,
      4.8,
      89,
      'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600&q=80',
      'international',
      '4N3D',
      0,
      'Khám phá đảo quốc sư tử Singapore - trung tâm tài chính và văn hóa châu Á.',
      '["Gardens by the Bay","Universal Studios","Sentosa Island","Orchard Road","Clarke Quay"]',
      '["Vé máy bay","Khách sạn 4 sao","Ăn sáng","Xe đưa đón","Hướng dẫn viên"]'
    ],
    [
      'TOUR THÁI LAN 5N4D',
      'Thái Lan',
      'TG-83469',
      12000000,
      10800000,
      10,
      4.7,
      134,
      'https://images.unsplash.com/photo-1528181304800-259b08848526?w=600&q=80',
      'international',
      '5N4D',
      0,
      'Trải nghiệm xứ sở chùa vàng Thái Lan với Bangkok sầm uất và Pattaya biển xanh.',
      '["Cung điện Hoàng gia Bangkok","Wat Arun","Floating Market","Alcazar Show Pattaya","Coral Island"]',
      '["Vé máy bay","Khách sạn 4 sao","Ăn sáng","Show Alcazar","Hướng dẫn viên"]'
    ],
    [
      'TOUR NHẬT BẢN 6N5D',
      'Nhật Bản',
      'TG-83469',
      28000000,
      25000000,
      10,
      5.0,
      67,
      'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=600&q=80',
      'international',
      '6N5D',
      0,
      'Hành trình khám phá đất nước Mặt trời mọc với Tokyo năng động, núi Phú Sĩ hùng vĩ và Kyoto cổ kính.',
      '["Núi Phú Sĩ","Chùa Sensoji","Kyoto","Osaka","Shibuya Crossing"]',
      '["Vé máy bay","Khách sạn 3 sao","Ăn sáng","Bullet Train","Hướng dẫn viên tiếng Việt"]'
    ],
    [
      'TOUR BALI 4N3D',
      'Indonesia',
      'TG-83469',
      13500000,
      12000000,
      11,
      4.8,
      98,
      'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=600&q=80',
      'international',
      '4N3D',
      0,
      'Thiên đường nghỉ dưỡng Bali với ruộng bậc thang Ubud xanh mướt và bãi biển Seminyak thơ mộng.',
      '["Tanah Lot","Ubud Rice Terrace","Kuta Beach","Uluwatu Temple","GWK Cultural Park"]',
      '["Vé máy bay","Villa/Resort 4 sao","Ăn sáng","Xe tham quan","Hướng dẫn viên"]'
    ],
  ];

  const insertMany = db.transaction((tours) => {
    for (const t of tours) insertTour.run(...t);
  });
  insertMany(tours);
  console.log('✅ Seeded', tours.length, 'tours');
}

const testCount = db.prepare('SELECT COUNT(*) as count FROM testimonials').get();
if (testCount.count === 0) {
  const insertTest = db.prepare(`
    INSERT INTO testimonials (name, avatar, rating, content, tour_name) VALUES (?, ?, ?, ?, ?)
  `);

  const testimonials = [
    ['Nguyễn Thị Hoa', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80', 5, 'Tour Bà Nà Hills Ban Đêm thực sự tuyệt vời! Cầu Vàng lúc hoàng hôn đẹp đến nghẹt thở. Đặt qua Webcake được hỗ trợ Skip-the-line nên không phải chờ đợi gì cả.', 'Tour Bà Nà Hills Ban Đêm'],
    ['Trần Minh Khoa', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80', 5, 'Combo Cáp Treo + Buffet Trưa giá rất hợp lý! Buffet trên đỉnh núi với view nhìn xuống Đà Nẵng cực đẹp. Sẽ quay lại lần sau với gia đình.', 'Combo Cáp Treo + Buffet Bà Nà Hills'],
    ['Lê Thanh Mai', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80', 5, 'Tour nhóm nhỏ Bà Nà Hills rất chuyên nghiệp. Xe đẹp, hướng dẫn viên nhiệt tình, không có cảm giác bị dồn theo đám đông. Highly recommend!', 'Tour Bà Nà Hills Nhóm Nhỏ'],
    ['Phạm Quốc Hùng', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80', 5, 'Đặt vé cáp treo online qua Webcake nhanh và tiện lợi. Giá tốt hơn mua tại chỗ, lại có dịch vụ Skip-the-line. Dịch vụ hỗ trợ 24/7 rất responsive.', 'Vé Cáp Treo Bà Nà Hills'],
    ['David Park', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80', 5, 'Dịch vụ tuyệt vời, hướng dẫn viên nhiệt tình và chuyên nghiệp. Tour được tổ chức rất chu đáo, tôi sẽ tiếp tục đặt tour tại Webcake cho chuyến đi tiếp theo.', 'Tour Bali'],
    ['Emily Tran', 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80', 5, 'Chuyến đi Nhật Bản với Webcake thật tuyệt vời! Mọi thứ được sắp xếp hoàn hảo từ khách sạn, xe đưa đón đến bữa ăn. Nhất định sẽ quay lại!', 'Tour Nhật Bản'],
    ['Vũ Thị Lan', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', 5, 'WOW Pass Gold xứng đáng từng đồng! Skip-the-line tiết kiệm được cả tiếng chờ, lại được ưu đãi ăn uống. Bà Nà Hills mà không có WOW Pass thì thiệt thòi lắm.', 'WOW Pass Bà Nà Hills'],
    ['Linda Nguyen', 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&q=80', 4, 'Tour Núi Thần Tài + Bà Nà Hills trong 1 ngày khá nhiều điểm tham quan. Đáng tiền, chỉ hơi mệt một chút nhưng rất xứng đáng. Webcake sắp xếp lịch hợp lý.', 'Tour Núi Thần Tài + Bà Nà Hills'],
  ];

  const insertMany = db.transaction((items) => {
    for (const t of items) insertTest.run(...t);
  });
  insertMany(testimonials);
  console.log('✅ Seeded', testimonials.length, 'testimonials');
}

console.log('✅ Database seeded successfully!');
