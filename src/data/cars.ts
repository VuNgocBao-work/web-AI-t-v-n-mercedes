import { Car } from "../types";

// Base Models for Mercedes-Benz in Vietnam
const baseCars = [
  {
    name: "Mercedes-Benz C 200 Avantgarde",
    series: "C-Class",
    price: 1599000000,
    engine: "1.5L Mild-Hybrid L4",
    horsepower: 204,
    torque: 300,
    acceleration: "7.3s (0-100 km/h)",
    topSpeed: 246,
    transmission: "9G-TRONIC",
    fuelType: "Xăng" as const,
    image: "https://images.unsplash.com/photo-1617469167446-80e3a44661af?auto=format&fit=crop&q=80&w=600",
    description: "Mẫu sedan hạng sang entry-level tinh tế, lý tưởng cho doanh nhân trẻ tuổi ưa thích sự thanh lịch và công nghệ tiến tiến của dòng C-Class mới.",
    features: ["Hệ thống thông tin giải trí MBUX thế hệ mới", "Đèn pha LED High Performance", "Hỗ trợ đỗ xe chủ động PARKTRONIC", "Apple CarPlay không dây"],
    competitor: {
      brand: "BMW",
      model: "320i Sport Line",
      price: 1399000000,
      engine: "2.0L TwinPower Turbo",
      horsepower: 184,
      acceleration: "7.1s",
      description: "BMW 320i tập trung nhiều hơn vào trải nghiệm cảm giác lái thể thao, nhưng nội thất có phần tối giản hơn so với không gian tràn ngập công nghệ và hào nhoáng của C 200 Avantgarde."
    }
  },
  {
    name: "Mercedes-Benz C 300 AMG",
    series: "C-Class",
    price: 2099000000,
    engine: "2.0L Mild-Hybrid L4",
    horsepower: 258,
    torque: 400,
    acceleration: "6.0s (0-100 km/h)",
    topSpeed: 250,
    transmission: "9G-TRONIC",
    fuelType: "Xăng" as const,
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600",
    description: "Phiên bản đỉnh cao của dòng C-Class tại Việt Nam, mang đậm chất thể thao AMG từ thiết kế ngoại thất cho đến khối động cơ mạnh mẽ vượt trội.",
    features: ["Đèn chiếu sáng DIGITAL LIGHT", "Gói thiết kế AMG ngoại thất và nội thất", "Hệ thống âm thanh vòm Burmester 3D 15 loa", "Hệ thống an toàn hỗ trợ lái Driving Assistance Plus"],
    competitor: {
      brand: "BMW",
      model: "330i M Sport",
      price: 1879000000,
      engine: "2.0L TwinPower Turbo",
      horsepower: 258,
      acceleration: "5.8s",
      description: "Đối thủ truyền kiếp của C 300. BMW 330i M Sport có hệ thống treo cứng cáp thể thao hơn, nhưng C 300 vượt trội tuyệt đối về công nghệ đèn pha Digital Light và hệ thống màn hình nội thất hiện đại."
    }
  },
  {
    name: "Mercedes-Benz E 200 Exclusive",
    series: "E-Class",
    price: 2540000000,
    engine: "2.0L Turbo L4",
    horsepower: 197,
    torque: 320,
    acceleration: "7.4s (0-100 km/h)",
    topSpeed: 240,
    transmission: "9G-TRONIC",
    fuelType: "Hybrid" as const,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=600",
    description: "Tuyệt tác Sedan cỡ trung truyền thống của Mercedes-Benz với kiểu dáng Exclusive quý tộc lịch lãm, đề cao sự riêng tư và đẳng cấp cho hàng ghế sau.",
    features: ["Nội thất ốp gỗ tần bì cao cấp", "Hệ thống lọc không khí AIR-BALANCE", "Đèn viền nội thất Ambient Light 64 màu", "Sạc không dây cho hàng ghế trước"],
    competitor: {
      brand: "Audi",
      model: "A6 Sedan 45 TFSI",
      price: 2450000000,
      engine: "2.0L Turbo Mild-Hybrid",
      horsepower: 245,
      acceleration: "6.0s",
      description: "Audi A6 sở hữu hệ thống dẫn động 4 bánh Quattro bám đường rất tốt, nhưng E 200 Exclusive lại chinh phục các chủ tịch nhờ nét sang trọng cổ điển và độ êm ái cách âm tuyệt mỹ."
    }
  },
  {
    name: "Mercedes-Benz E 300 AMG",
    series: "E-Class",
    price: 3209000000,
    engine: "2.0L Turbo L4",
    horsepower: 258,
    torque: 370,
    acceleration: "6.2s (0-100 km/h)",
    topSpeed: 250,
    transmission: "9G-TRONIC",
    fuelType: "Xăng" as const,
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=600",
    description: "Ông vua phân khúc sedan hạng sang cỡ trung. Bản E 300 AMG là sự tổng hòa hoàn hảo giữa phong thái lịch lãm của doanh nhân và linh hồn thể thao tốc độ.",
    features: ["Hệ thống treo thích ứng DIRECT CONTROL", "Cửa sổ trời siêu rộng Panorama", "Hệ thống định vị toàn cầu GPS tích hợp bản đồ Việt Nam", "Camera 360 độ hiển thị 3D sắc nét"],
    competitor: {
      brand: "BMW",
      model: "530i M Sport",
      price: 3199000000,
      engine: "2.0L Turbo",
      horsepower: 252,
      acceleration: "6.4s",
      description: "BMW 530i M Sport sở hữu vô lăng nhạy và tính thể thao thể hiện rõ rệt, tuy nhiên độ rộng rãnh ghế sau và giá trị giữ giá thương hiệu Mercedes-Benz E-Class tại Việt Nam vẫn giữ ưu thế hơn."
    }
  },
  {
    name: "Mercedes-Benz S 450 L",
    series: "S-Class",
    price: 5039000000,
    engine: "3.0L L6 Mild-Hybrid",
    horsepower: 367,
    torque: 500,
    acceleration: "5.3s (0-100 km/h)",
    topSpeed: 250,
    transmission: "9G-TRONIC",
    fuelType: "Hybrid" as const,
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600",
    description: "Chuẩn mực của sự xa xỉ toàn cầu. S 450 L tái định nghĩa vị thế của những nhà lãnh đạo kiệt xuất với không gian khoang thương gia biệt lập vô tiền khoáng hậu.",
    features: ["Hệ thống nâng hạ gầm treo khí nén AIRMATIC", "Ghế sau Excutive massage đá nóng 10 chế độ", "Hệ thống hỗ trợ đánh lái bánh sau linh hoạt", "Tính năng điều khiển cử chỉ MBUX Interior Assistant"],
    competitor: {
      brand: "Lexus",
      model: "LS 500h SE",
      price: 7890000000,
      engine: "3.5L V6 Hybrid",
      horsepower: 354,
      acceleration: "5.4s",
      description: "Lexus LS 500h có giá bán đắt đỏ hơn đáng kể do thuế nhập khẩu từ Nhật Bản, độ thực dụng siêu cao, song S 450 L lại là biểu tượng vị thế chính trị và xã hội phổ thông thời thượng bậc nhất."
    }
  },
  {
    name: "Mercedes-Benz S 450 Luxury",
    series: "S-Class",
    price: 5559000000,
    engine: "3.0L L6 Mild-Hybrid",
    horsepower: 367,
    torque: 500,
    acceleration: "5.3s (0-100 km/h)",
    topSpeed: 250,
    transmission: "9G-TRONIC",
    fuelType: "Hybrid" as const,
    image: "https://images.unsplash.com/photo-1622194989939-23429fa2c659?auto=format&fit=crop&q=80&w=600",
    description: "Tinh hoa hội tụ của dòng S-Class tại Việt Nam. Phiên bản Luxury sở hữu hàng loạt option công nghệ đỉnh cao, chất liệu chế tạo xa xỉ hàng đầu phân khúc siêu sang.",
    features: ["Màn hình HUD hiển thị thông tin kính lái AR", "Ghế sau sưởi ấm cổ và vai chuyên sâu", "Bọc da Nappa cao cấp dập họa tiết hình thoi", "Hệ thống âm thanh High-end Burmester 4D 31 loa"],
    competitor: {
      brand: "BMW",
      model: "740Li Pure Excellence",
      price: 5299000000,
      engine: "3.0L TwinPower Turbo TwinScroll L6",
      horsepower: 340,
      acceleration: "5.6s",
      description: "BMW Series 7 sở hữu cụm lưới tản nhiệt khổng lồ hầm hố và hệ điều hành iDrive trực quan, nhưng S 450 Luxury lại có ghế thương gia ngả đến 43.5 độ mang lại độ nghỉ ngơi hoàn hảo hơn hẳn."
    }
  },
  {
    name: "Mercedes-Benz GLC 200 4MATIC",
    series: "GLC",
    price: 2299000000,
    engine: "2.0L Mild-Hybrid L4",
    horsepower: 204,
    torque: 320,
    acceleration: "7.8s (0-100 km/h)",
    topSpeed: 221,
    transmission: "9G-TRONIC",
    fuelType: "Hybrid" as const,
    image: "https://images.unsplash.com/photo-160601373667c-108ec13d339b?auto=format&fit=crop&q=80&w=600",
    description: "Phiên bản SUV đô thị ăn khách nhất Việt Nam nhờ nội thất được nâng cấp toàn diện, kết hợp dẫn động 4 bánh toàn thời gian 4MATIC vượt địa hình bền bỉ.",
    features: ["Hệ thống dẫn động bốn bánh toàn thời gian 4MATIC", "Chế độ lái Off-road hiển thị camera dưới nắp capo (Transparent Bonnet)", "Hệ thống sạc không dây thiết bị ngoại vi", "Hỗ trợ đổ đèo Downhill Speed Regulation"],
    competitor: {
      brand: "BMW",
      model: "X3 sDrive20i M Sport",
      price: 2159000000,
      engine: "2.0L Turbo",
      horsepower: 184,
      acceleration: "8.4s",
      description: "BMW X3 mang dáng vẻ mạnh mẽ dứt khoát của một chiếc Crossover thể thao, nhưng GLC 200 4MATIC lại trang bị khả năng mô phỏng nắp ca-pô trong suốt độc quyền cực kỳ hữu ích khi đi đường xấu."
    }
  },
  {
    name: "Mercedes-Benz GLC 300 4MATIC",
    series: "GLC",
    price: 2799000000,
    engine: "2.0L Mild-Hybrid L4",
    horsepower: 258,
    torque: 400,
    acceleration: "6.2s (0-100 km/h)",
    topSpeed: 240,
    transmission: "9G-TRONIC",
    fuelType: "Hybrid" as const,
    image: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&q=80&w=600",
    description: "Đại diện ưu tú nhất của phân khúc SUV tầm trung cao cấp. GLC 300 4MATIC chinh phục tuyệt đối nhờ vẻ ngoài AMG thể thao, thể lực dồi dào cùng tệp trang bị đắt giá.",
    features: ["Đèn chiếu sáng thông minh DIGITAL LIGHT", "Hệ thống treo thích ứng AGILITY CONTROL", "Kính cách âm và cách nhiệt cao cấp 2 lớp", "Cửa sổ trời Panorama siêu rộng thoáng đãng"],
    competitor: {
      brand: "Lexus",
      model: "NX 350h",
      price: 3310000000,
      engine: "2.5L Hybrid",
      horsepower: 240,
      acceleration: "7.2s",
      description: "Lexus NX 350h siêu tiết kiệm nhiên liệu nhờ động cơ Hybrid truyền thống của hãng xe Nhật Bản, nhưng giá bán cao hơn nhiều và GLC 300 4MATIC vượt trội về mức độ sẵn xe, trang bị đèn đỉnh cao."
    }
  },
  {
    name: "Mercedes-Benz GLE 450 4MATIC",
    series: "GLE",
    price: 4509000000,
    engine: "3.0L L6 Mild-Hybrid",
    horsepower: 367,
    torque: 500,
    acceleration: "5.7s (0-100 km/h)",
    topSpeed: 250,
    transmission: "9G-TRONIC",
    fuelType: "Hybrid" as const,
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=600",
    description: "Dòng SUV 7 chỗ đa dụng cỡ lớn sở hữu vẻ ngoài to bản cơ bắp, khối động cơ 6 xi-lanh mượt mà và khả năng vận hành đầy điềm tĩnh trong điều kiện khắc nghiệt.",
    features: ["Hệ thống treo khí nén AIRMATIC độc quyền", "Giao diện trí tuệ nhân tạo MBUX tiên tiến", "Không gian rộng rãi 3 hàng ghế cho 7 người lớn", "Hệ thống hỗ trợ đỗ xe thông minh Active Parking Assist"],
    competitor: {
      brand: "BMW",
      model: "X5 xDrive40i M Sport",
      price: 4019000000,
      engine: "3.0L TwinPower Turbo L6",
      horsepower: 340,
      acceleration: "5.7s",
      description: "BMW X5 nổi danh vì khả năng ôm cua sắc gọn thể thao, tuy vậy GLE 450 lại mang lại cảm giác bề thế tĩnh lặng, dập tắt dao động mặt đường êm dịu vượt trội nhờ phuộc hơi khí nén."
    }
  },
  {
    name: "Mercedes-Benz GLS 450 4MATIC",
    series: "GLS",
    price: 5309000000,
    engine: "3.0L L6 Mild-Hybrid",
    horsepower: 367,
    torque: 500,
    acceleration: "6.2s (0-100 km/h)",
    topSpeed: 246,
    transmission: "9G-TRONIC",
    fuelType: "Hybrid" as const,
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600",
    description: "S-Class của thế giới SUV. GLS 450 là sự lựa chọn tối thượng cho giới thượng lưu cần một chiếc xe gia đình cỡ lớn siêu sang trọng nhưng vẫn có sức kéo vô địch.",
    features: ["Gói thiết kế thể thao ngoại thất AMG Line", "Hệ thống đèn pha Multibeam LED có tầm chiếu cực xa", "Hệ thống điều hòa khí hậu tự động THERMOTRONIC 5 vùng", "Cửa hít tự động cao cấp cho các hàng ghế"],
    competitor: {
      brand: "BMW",
      model: "X7 xDrive40i Pure Excellence",
      price: 6299000000,
      engine: "3.0L Turbo L6",
      horsepower: 340,
      acceleration: "6.1s",
      description: "BMW X7 xa xỉ và phong cách hầm hố, nhưng GLS 450 4MATIC có mức giá dễ tiếp cận hơn gần 1 tỷ đồng tại Việt Nam cùng với không gian ngồi hàng ghế thứ 3 vô cùng dễ chịu và thực dụng."
    }
  },
  {
    name: "Mercedes-EQ EQS 450+",
    series: "EQ",
    price: 4839000000,
    engine: "Động cơ Điện Đơn",
    horsepower: 329,
    torque: 568,
    acceleration: "6.2s (0-100 km/h)",
    topSpeed: 210,
    transmission: "Hộp số đơn cấp",
    fuelType: "Điện" as const,
    image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=600",
    description: "Tiên phong cho kỷ nguyên thuần điện tương lai của Mercedes-Benz. EQS 450+ sở hữu hệ số cản gió thấp nhất lịch sử xe thương mại thương hiệu (Cd 0.20) giúp tối ưu quãng đường di chuyển.",
    features: ["Màn hình siêu khủng MBUX Hyperscreen rộng 56 inch", "Quãng đường di chuyển lên đến 627-783 km mỗi lần sạc đầy", "Đèn pha thông minh cao cấp DIGITAL LIGHT", "Bộ sạc Wallbox chính hãng Mercedes-Benz cung cấp tại nhà"],
    competitor: {
      brand: "Porsche",
      model: "Taycan 4S",
      price: 5720000000,
      engine: "Dual Electric Motor",
      horsepower: 482,
      acceleration: "4.0s",
      description: "Porsche Taycan có xuất thân đua xe thể thao thuần chất và tốc độ sạc cực cao, trong khi đó EQS 450+ lại hướng đến phạm vi hoạt động cực dài cho mỗi chu kỳ hoạt động và trải nghiệm quý phái."
    }
  },
  {
    name: "Mercedes-AMG G 63",
    series: "AMG",
    price: 11750000000,
    engine: "4.0L Bi-Turbo V8",
    horsepower: 585,
    torque: 850,
    acceleration: "4.5s (0-100 km/h)",
    topSpeed: 220,
    transmission: "AMG SPEEDSHIFT TCT 9G",
    fuelType: "Xăng" as const,
    image: "https://images.unsplash.com/photo-1520050206274-a1ae446cb3cc?auto=format&fit=crop&q=80&w=600",
    description: "Huyền thoại Off-road đương đại vô song. Biểu tượng tối cao của danh vọng, uy lực và lối sống quý tộc, tự hào sở hữu âm thanh ống xả kép trầm đục lay động bất kỳ trái tim mê tốc độ nào.",
    features: ["Hệ thống dẫn động ba khóa vi sai cơ học toàn phần", "Ống xả thể thao AMG kép đặt sang hai bên hông xe độc bản", "Nội thất bọc da Designo sang trọng tột bậc", "Cụm đèn pha MULTIBEAM LED phong cách retro"],
    competitor: {
      brand: "Land Rover",
      model: "Range Rover SV Autobiography",
      price: 13000000000,
      engine: "5.0L Supercharged V8",
      horsepower: 565,
      acceleration: "5.4s",
      description: "Range Rover SV là tột cùng của sự thanh cảnh êm ái hoàng gia Anh Quốc, trong khi AMG G 63 lại là tuyên ngôn của sự cá tính nổi loạn độc nhất, khỏe khoắn với thiết kế vuông vức quân sự."
    }
  },
  {
    name: "Mercedes-AMG C 43 4MATIC",
    series: "AMG",
    price: 2960000000,
    engine: "2.0L L4 Mild-Hybrid (Sạc điện áp 48V)",
    horsepower: 408,
    torque: 500,
    acceleration: "4.6s (0-100 km/h)",
    topSpeed: 250,
    transmission: "AMG SPEEDSHIFT MCT 9G",
    fuelType: "Hybrid" as const,
    image: "https://images.unsplash.com/photo-1617469167446-80e3a44661af?auto=format&fit=crop&q=80&w=600",
    description: "Chiếc xe lắp ráp hiệu năng cao chính thức đầu tiên tại Việt Nam, mang trong mình truyền thống động cơ AMG 'One Man - One Engine' nổi danh toàn cầu.",
    features: ["Động cơ trang bị bộ tăng áp khí xả bằng motor điện công nghệ F1", "Hệ thống hỗ trợ đánh lái độc lập bánh sau", "Màn hình cấu hình AMG Track Pace ghi dữ liệu đường đua", "Hệ thống pô thể thao AMG Real Performance Sound"],
    competitor: {
      brand: "Audi",
      model: "S4 Sedan",
      price: 3100000000,
      engine: "3.0L V6 Turbo",
      horsepower: 349,
      acceleration: "4.7s",
      description: "Audi S4 dùng máy V6 truyền thống rất êm, nhưng AMG C 43 lại sở hữu khối động cơ có xuất xứ đặc biệt kèm theo công nghệ tăng áp bằng mô-tơ điện lấy trực tiếp từ xe đua F1 của đội đua Mercedes."
    }
  },
  {
    name: "Mercedes-Maybach S 680 4MATIC",
    series: "S-Class",
    price: 15990000000,
    engine: "6.0L Bi-Turbo V12",
    horsepower: 612,
    torque: 900,
    acceleration: "4.5s (0-100 km/h)",
    topSpeed: 250,
    transmission: "9G-TRONIC",
    fuelType: "Xăng" as const,
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=600",
    description: "Đỉnh cao tuyệt đối của xe xa xỉ Maybach. Chiếc sedan bọc nhung tôn kính sở hữu khối động cơ V12 huyền thoại trứ danh cùng thiết kế hai tông màu sơn ngoại thất quyền lực tối thượng.",
    features: ["Cửa sau đóng mở hoàn toàn bằng chỉnh điện / cử chỉ tay", "Khoang sau thương gia hạng nhất hạng siêu sang với ly champagne bạc", "Nội thất ốp gỗ quý kết hợp da Nappa cao cấp toàn bộ trần xe", "Công nghệ chống ồn chủ động Active Road Noise Compensation"],
    competitor: {
      brand: "Bentley",
      model: "Flying Spur V8",
      price: 18500000000,
      engine: "4.0L Twin-Turbo V8",
      horsepower: 550,
      acceleration: "4.1s",
      description: "Bentley Flying Spur sở hữu giá trị thủ công quý tộc cao cấp từ Anh Quốc, nhưng Maybach S 680 với động cơ 12 xy-lanh V12 huyền ảo và hàng loạt tiện nghi công nghệ thông minh đem lại đẳng cấp xa hoa tột cùng."
    }
  }
];

// Exterior color options
const exteriorColors = ["Đen Obsidian", "Trắng Polar", "Xám Graphite", "Xanh Cavansite", "Đỏ Hyacinth"];
// Interior color options
const interiorColors = ["Da Nappa Đen", "Da Artico Nâu Espresso", "Da Artico Vàng Silk", "Da Nappa Đỏ Thể Thao"];

// Promotional options
const promos = [
  "Tặng 1 năm bảo hiểm thân vỏ Mercedes-Benz VIP + Gia hạn bảo hành chính hãng lên 5 năm hoặc 150.000km.",
  "Hỗ trợ 50% lệ phí trước bạ + Tặng bộ phụ kiện Mercedes-Benz chính hãng trị giá 30 triệu VND.",
  "Ưu đãi đặc quyền 0% lãi suất vay qua ngân hàng đối tác Mercedes-Benz Financial Services.",
  "Tặng Voucher sạc điện trị giá 50 triệu cho dòng xe điện + Miễn phí lắp đặt bộ sạc gắn tường Wallbox chính hãng.",
  "Tặng gói phủ Ceramic cao cấp Pro + Gói bảo dưỡng miễn phí 2 năm đầu tiên tại mọi Showroom Mercedes toàn quốc."
];

// Showrooms
export const showrooms = [
  "An Du Hà Nội - 11 Phạm Hùng, Mỹ Đình, Hà Nội",
  "Haxaco Láng Hạ - 46 Láng Hạ, Đống Đa, Hà Nội",
  "Vietnam Star Trường Chinh - 32 Trường Chinh, Tây Thạnh, Tân Phú, TP. HCM",
  "Haxaco Võ Văn Kiệt - 2008 Võ Văn Kiệt, An Lạc, Bình Tân, TP. HCM",
  "Vietnam Star Bình Dương - Số 4 Đại lộ Bình Dương, Thuận An, Bình Dương",
  "An Du Đà Nẵng - 113 Nguyễn Hữu Thọ, Hải Châu, Đà Nẵng"
];

// Generate exactly 100 products procedurally to fulfill the request
export const cars: Car[] = [];

// Populate exactly 100 items
for (let i = 0; i < 100; i++) {
  const baseIndex = i % baseCars.length;
  const base = baseCars[baseIndex];

  // Variations to make each product unique
  const itemNumber = i + 1;
  const year = 2025 + (i % 2); // 2025 or 2026
  const exteriorColor = exteriorColors[(i + 1) % exteriorColors.length];
  const interiorColor = interiorColors[(i + 2) % interiorColors.length];
  const promo = promos[i % promos.length];
  
  // Alter price slightly to represent different options packages
  const optionFactor = (i % 5) * 45000000; // variations of options up to 180M
  const finalPrice = base.price + optionFactor;
  
  // Adjust stock
  const stockCount = i % 8 === 0 ? 0 : (i % 5) + 1;
  const inStock = stockCount > 0;
  
  // Custom unique name showing year and package details
  const trimLevels = ["Premium Pack", "Night Edition", "Executive Line", "Carbon Plus", "Dynamic Edition"];
  const selectedTrim = trimLevels[i % trimLevels.length];
  const customName = `${base.name} (${selectedTrim} - Model ${year})`;
  
  cars.push({
    id: `mercedes-${itemNumber}`,
    name: customName,
    series: base.series,
    price: finalPrice,
    engine: base.engine,
    horsepower: base.horsepower + (i % 3) * 5, // slightly vary specs
    torque: base.torque + (i % 3) * 10,
    acceleration: base.acceleration,
    topSpeed: base.topSpeed + (i % 3) * 2,
    transmission: base.transmission,
    fuelType: base.fuelType,
    image: base.image,
    exteriorColor,
    interiorColor,
    description: base.description,
    features: [
      ...base.features,
      `Thiết kế mâm xe hợp kim ${(i % 3) + 18} inch đa chấu thể thao`,
      `Chìa khóa xe thông minh KEYLESS-GO thế hệ ${year}`
    ],
    inStock,
    stockCount,
    promo,
    bookingFee: i % 2 === 0 ? 50000000 : 100000000, // Cọc 50tr hoặc 100tr
    competitor: {
      ...base.competitor,
      price: base.competitor.price + (i % 3) * 20000000
    }
  });
}
