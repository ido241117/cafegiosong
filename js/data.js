/* Nội dung quán – chép từ bảng menu (img/menu-board.jpg), kể cả các món viết tay dán thêm.
   Giá tính theo nghìn đồng. hot: món có dấu "like" trên bảng = món gợi ý. */
window.GS_DATA = {
  menu: [
    {
      id: "caphe", name: "Cà Phê", en: "Coffee",
      items: [
        { vi: "Cà Phê Đen", en: "Black Coffee", price: 30 },
        { vi: "Cà Phê Sữa", en: "Vietnamese Milk Coffee", price: 39 },
        { vi: "Bạc Xỉu", en: "Vietnamese White Coffee", price: 39 },
        { vi: "Cà Phê Muối Kem Béo", en: "Salted Cream Coffee", price: 42 },
        { vi: "Cà Phê Sữa Kem Phô Mai", en: "Cream Cheese Coffee", price: 45 },
        { vi: "Cà Phê Sữa Dừa Kem Dừa", en: "Coconut Milk Coffee", price: 55, hot: true },
        { vi: "Sữa Tươi Trân Châu Đường Đen", en: "Brown Sugar Boba Milk", price: 40, isNew: true }
      ]
    },
    {
      id: "tra", name: "Trà", en: "Tea",
      items: [
        { vi: "Trà Bá Tước Me", en: "Earl Grey Tamarind Tea", price: 45, hot: true },
        { vi: "Trà Olong Mơ Chanh Muối", en: "Apricot & Preserved Lemon Oolong", price: 45, hot: true },
        { vi: "Trà Olong Táo Xanh", en: "Green Apple Oolong Tea", price: 45 },
        { vi: "Trà Olong Ổi Hồng", en: "Pink Guava Oolong Tea", price: 45 },
        { vi: "Trà Olong Kem Phô Mai", en: "Cream Cheese Oolong Tea", price: 45 },
        { vi: "Trà Bá Tước Chanh Dây", en: "Earl Grey Passion Fruit Tea", price: 45 },
        { vi: "Trà Đào", en: "Peach Iced Tea", price: 45 },
        { vi: "Trà Vải", en: "Lychee Iced Tea", price: 45 },
        { vi: "Trà Lipton", en: "Lipton Tea", price: 35 },
        { vi: "Trà Lai", en: "Mixed Tea and Coffee", price: 35 },
        { vi: "Trà Đường", en: "Sweet Tea", price: 30 }
      ]
    },
    {
      id: "matcha", name: "Matcha – Cacao", en: "Matcha & Cocoa",
      items: [
        { vi: "Matcha Latte", en: "Matcha Latte", price: 45 },
        { vi: "Matcha Latte Dừa", en: "Matcha Coconut Latte", price: 49 },
        { vi: "Cacao Đá", en: "Iced Cocoa", price: 45 },
        { vi: "Cacao Kem Phô Mai", en: "Cream Cheese Cacao", price: 59, hot: true },
        { vi: "Trà Sữa Trân Châu", en: "Boba Milk Tea", price: 39, isNew: true }
      ]
    },
    {
      id: "nuocep", name: "Nước Ép", en: "Juice",
      items: [
        { vi: "Nước Ép Dưa Hấu", en: "Watermelon Juice", price: 42 },
        { vi: "Nước Ép Cam", en: "Orange Juice", price: 42 },
        { vi: "Nước Ép Ổi", en: "Guava Juice", price: 42 }
      ]
    },
    {
      id: "suachua", name: "Sữa Chua & Soda", en: "Yogurt & Soda",
      items: [
        { vi: "Sữa Chua Xoài", en: "Mango Yogurt", price: 45 },
        { vi: "Sữa Chua Trái Cây Tươi", en: "Fresh Fruit Yogurt", price: 45, isNew: true },
        { vi: "Soda Táo Xanh", en: "Green Apple Soda", price: 39 },
        { vi: "Soda Mơ Chanh Muối", en: "Apricot & Preserved Lemon Soda", price: 39 }
      ]
    },
    {
      id: "khac", name: "Khác", en: "Other Drinks",
      items: [
        { vi: "Coca-Cola, Pepsi, Sting", en: "Soft Drinks", price: 35 },
        { vi: "Fanta, Sprite", en: "Soft Drinks", price: 35 },
        { vi: "Dừa Lạnh", en: "Chilled Coconut Water", price: 35 },
        { vi: "Đá Chanh", en: "Iced Lemonade", price: 30 },
        { vi: "Nước Suối", en: "Bottled Water", price: 29 }
      ]
    }
  ],

  // Các góc trong quán
  spaces: [
    { img: "riverside-crowd.jpg", title: "Bờ kè ven sông", text: "Dãy bàn dọc lan can, nhìn thẳng ra cây cầu vòm đổi màu mỗi tối. Chỗ được giành nhiều nhất quán." },
    { img: "storefront-night.jpg", title: "Lối cẩm tú cầu", text: "Lối đi lát gỗ xuyên qua vườn cẩm tú cầu dẫn tới quầy pha chế dưới bảng neon." },
    { img: "wooden-deck.jpg", title: "Sàn gỗ & nhà chòi", text: "Ghế xếp, hàng rào cọc gỗ và những chòi chim nhỏ, hợp ngồi ngả lưng nghe gió." },
    { img: "bar-windriver.jpg", title: "Quầy Windriver", text: "Góc bar mái ngói, vách gỗ ghép và cửa chớp xanh kiểu phố cổ." },
    { img: "garden-night.jpg", title: "Sân đèn dây", text: "Sân sỏi rộng dưới tán cây quấn đèn, hợp đi nhóm đông hoặc ngồi khuya." },
    { img: "hydrangea-garden.jpg", title: "Gốc cây hoa", text: "Cây lớn treo cẩm tú cầu xanh, bàn gỗ thấp kê trên nền sỏi đen." }
  ],

  // Một ngày ở quán – mỗi khung giờ một ảnh
  moments: [
    { key: "sang", label: "Sáng", time: "6:00 – 11:00", img: "drinks-garden.jpg", title: "Nắng sớm dưới giàn hoa giấy", text: "Ly trà mơ, matcha trân châu và bạc xỉu trên bàn gỗ cũ, che dù vàng." },
    { key: "chieu", label: "Chiều", time: "15:00 – 18:00", img: "river-rainbow.jpg", title: "Sau mưa, cầu vồng trên sông", text: "Đèn dây bắt đầu sáng, mặt sông ánh hồng, gió thổi mát cả dãy bàn." },
    { key: "toi", label: "Tối", time: "18:00 – 23:00", img: "riverside-crowd.jpg", title: "Cầu vòm lên đèn", text: "Giờ đông nhất: bạn bè, gia đình ngồi kín bờ kè ngắm cầu đổi màu." },
    { key: "khuya", label: "Khuya", time: "23:00 – 6:00", img: "riverside-chairs.jpg", title: "Quán vẫn mở", text: "Một trái dừa, vài chiếc ghế đỏ, tiếng sóng vỗ kè. Chúng tôi là 24 giờ." }
  ],

  gallery: [
    { img: "storefront-night.jpg", cap: "Bảng neon Tiệm cà phê Gió Sông" },
    { img: "drinks-garden.jpg", cap: "Trà mơ, matcha trân châu, bạc xỉu" },
    { img: "river-rainbow.jpg", cap: "Cầu vồng sau mưa" },
    { img: "riverside-chairs.jpg", cap: "Dừa lạnh bên lan can" },
    { img: "hydrangea-garden.jpg", cap: "Cây cẩm tú cầu" },
    { img: "wooden-deck.jpg", cap: "Sàn gỗ và chòi chim" },
    { img: "bar-windriver.jpg", cap: "Quầy bar Windriver" },
    { img: "garden-night.jpg", cap: "Sân đèn dây" },
    { img: "riverside-crowd.jpg", cap: "Bờ kè lúc tối" },
    { img: "menu-board.jpg", cap: "Bảng menu ở quầy" }
  ]
};
