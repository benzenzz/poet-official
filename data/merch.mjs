// Hội Chợ Mùi Xuân merch page.
// Sources: "Merch Collection materials/Copywriting MÙI XUÂN.docx" (scent names, set contents),
// the mockups in "MOCKUP/" (what each product shows, the note inside each envelope)
// the campaign posters in "Ig/" (product names, prices, pre-order date, envelope names)
// and "CONCEPT HỘI CHỢ _MÙI_ XUÂN (2).md" (combo and closing lines).
export const merch = {
  title: 'Hội Chợ Mùi Xuân',
  leadIntro: 'Trước khi vào Hội, hãy hít một hơi thật sâu.',
  lead: 'Bởi Tết đôi khi bắt đầu đâu đó từ một mùi hương.',
  sub: 'Bộ sưu tập gây quỹ của POET: Set Lì Xì Hội và Bộ Lô Tô Mùi Xuân.',
  preorder: 'Chính thức mở bán từ 18.12.2026',
  // POET's pre-order post on Facebook: every product tile and envelope opens it.
  preorderUrl: 'https://www.facebook.com/share/p/1JU8yZHN1T/',
  prices: [['Set lì xì', '39k', 'li-xi'], ['Bộ lô tô', '149k', 'lo-to'], ['Combo', '179k', 'combo']],
  scentsTitle: '9 mùi của niềm vui',
  scentsIntro: 'Là mùi hoa nơi góc sân, mùi nếp thơm từ nồi bánh, mùi trà bên khay mứt hay mùi khói bếp vương trên mái nhà. Có những điều tưởng chừng rất nhỏ, nhưng khi bắt gặp lại đủ sức đánh thức cả một mùa xuân trong ký ức.',
  // Order follows the docx; art pairs each scent with one of the nine "9 MÙI ELEMENT" illustrations.
  scents: [
    {name: 'Sắc hoa đầu mùa', scent: 'Hương hoa ngày Tết', art: 'el-cay-dao'},
    {name: 'Hương nếp tròn đầy', scent: 'Bánh chưng, bánh dày', art: 'el-banh-chung'},
    {name: 'Mứt ngọt, trà thơm', scent: 'Khay mứt và ấm trà nóng đầu năm', art: 'el-tea-and-mut'},
    {name: 'Lộc đỏ đầu năm', scent: 'Bao lì xì và lời chúc may mắn', art: 'el-li-xi-envelopes'},
    {name: 'Mâm cơm đoàn viên', scent: 'Bữa cơm gia đình', art: 'el-mam-co'},
    {name: 'Áo mới mẹ mua', scent: 'Mùi đồ mới mẹ mua cho', art: 'el-ao-dai'},
    {name: 'Khói bếp than hồng', scent: 'Bếp lửa ngày Tết', art: 'el-noi-banh'},
    {name: 'Mưa xuân ghé ngõ', scent: 'Mưa bụi và lộc non', art: 'el-hoa-mai'},
    {name: 'Ngũ quả ngọt lành', scent: 'Mâm ngũ quả đầu năm', art: 'el-fruit-tray'}
  ],
  // Heads the envelope slogans; wording from the concept doc's "01. SET HỘI".
  slogansTitle: '5 lì xì, 5 lời chúc',
  slogansIntro: 'Mỗi bao lì xì là một trò chơi tuổi thơ, gửi một lời chúc đầu năm. Lì xì không chỉ là món quà trao may mắn, mà còn là lời nhắn để người nhận bước vào năm mới vui vẻ, cởi mở và tự tin hơn.',
  loTo: {
    name: 'Bộ Lô Tô Mùi Xuân',
    price: '149k',
    inside: [
      ['16 vé dò số', 'Tám cặp vé, mỗi cặp gắn với một mùi hương trong tám mùi đầu tiên.'],
      ['1 bộ số', 'Mùi hương thứ chín, lấy cảm hứng từ mâm ngũ quả.'],
      ['Lời ngỏ và hướng dẫn chơi', 'Lời cảm ơn từ POET và cách chơi lô tô Mùi Xuân.']
    ]
  },
  liXi: {
    name: 'Set Lì Xì Hội',
    price: '39k',
    inside: [
      ['5 bao lì xì', 'Xúc xắc xúc xẻ, Cà kê dê ngỗng, Oh i want, Dung dăng dung dẻ, Bịt mắt bắt Yeah.'],
      ['5 tờ note', 'Mỗi bao kèm một tờ, cùng hình với bao.']
    ],
    // The phrase printed on each envelope (Ig posters); the slogan band below the scent strip sets them large.
    // wish: each envelope's "Thông điệp" from the concept doc's "01. SET HỘI", shown under its phrase.
    envelopes: [
      {name: 'Xúc xắc xúc xẻ', color: 'red', wish: 'Chúc bạn luôn “rủng rỉnh” trong việc xin lộc đầu năm.'},
      {name: 'Cà kê dê ngỗng', color: 'green', wish: 'Tết đến, bỏ lại những giờ làm việc bận rộn và tất bật, chúc bạn sẽ có những khoảng thời gian quý giá để trò chuyện, tán gẫu, hỏi han gia đình và những người thân yêu.'},
      {name: 'Oh i want', color: 'yellow', wish: 'Chơi chữ từ “ô ăn quan”: chúc bạn luôn đạt được những điều mình muốn.'},
      {name: 'Dung dăng dung dẻ', color: 'pink', wish: 'Chúc bạn luôn bước đi thong thả, tự tin, vững vàng trên con đường riêng của mình.'},
      {name: 'Bịt mắt bắt Yeah', color: 'blue', wish: 'Vì tương lai là những ẩn số, nên mình cứ chọn bắt lấy niềm vui.'}
    ]
  },
  // The whole set opens the stage: name and price from the Ig/4 poster, the line from the concept doc's
  // "03. COMBO" (set names as on the page), the saving from the collection note.
  // The combo is named after the collection (concept doc "03. COMBO HỘI CHỢ MÙI XUÂN"); "Gọi Tết xưa về" is the lô tô box's
  // own line (the box also sells alone), so it is not the combo's headline. parts: what the box shows when it peeks open.
  combo: {words: ['Combo', 'Hội Chợ', 'Mùi Xuân'], name: 'Combo Hội Chợ Mùi Xuân', parts: ['Set Lì Xì Hội', 'Bộ Lô Tô Mùi Xuân'], price: '179k', note: 'Nếu Set Hội là lời mời cùng nhau vui chơi, Set Mùi Xuân là lời mời dừng lại để cảm nhận, thì Hội Chợ Mùi Xuân là nơi cả hai gặp nhau.'},
  collection: {
    title: 'Bộ sưu tập',
    // Product mockups only, shown as they are in MOCKUP/, from the whole combo down to the details. [image, name, price or note, alt]
    items: [
      ['combo-lineup', 'Combo Hội Chợ Mùi Xuân', '179k', 'Trọn bộ combo: hộp lô tô, túi vải, vé dò số và năm bao lì xì.'],
      ['box-front', 'Bộ Lô Tô Mùi Xuân', '149k', 'Hộp lô tô đỏ “Gọi Tết xưa về” cạnh hộp mở có túi vải và sổ nhỏ.'],
      ['lixi-five-flat', 'Set Lì Xì Hội', '39k', 'Năm bao lì xì Hội: đỏ, vàng, xanh lá, hồng và xanh dương.'],
      ['lixi-with-note', 'Bao lì xì và tờ note', 'Trong set lì xì', 'Bao lì xì Xúc xắc xúc xẻ, mặt sau có thơ chúc Tết, cạnh tờ note Xuân Đinh Mùi 2027.'],
      ['lo-to-tickets', 'Vé dò số', 'Trong bộ lô tô', 'Bốn tờ vé dò số Mùi Xuân nhiều màu, trải ngang.'],
      ['bag-and-numbers-white', 'Túi vải và bộ số', 'Trong bộ lô tô', 'Túi vải dây rút và các cục số vuông nhiều màu.'],
      ['combo-loi-ngo', 'Lời ngỏ combo', 'Trong combo', 'Thẻ lời ngỏ của combo: mặt trước đỏ in “Hội Chợ Mùi Xuân” với dê, gà và ngỗng quanh bàn trà, mặt sau là lời ngỏ của POET.'],
      ['guide-booklets', 'Sổ đi kèm trong hộp', 'Trong bộ lô tô', 'Hai cuốn sổ nhỏ in minh họa Mùi Xuân, mở ra trên nền trắng.']
    ]
  },
  // The campaign shoot in the Ig/ folder's order: posters 2–4, the two frames of 6, then IMG_6829 and IMG_6852. [image, alt]
  shootLabel: 'Ảnh chụp chiến dịch',
  // Ig/1, the campaign cover: stays put while the rest of the shoot slides in beside it.
  shootCover: ['poster-cover', 'Poster Hội Chợ Mùi Xuân: sáu bạn trẻ trước cửa nhà cầm vé lô tô, bao lì xì và đầu lân quanh hai két nước vàng, chữ “Mở bán 18.12.2026”.'],
  shoot: [
    ['poster-li-xi-hoi', 'Poster Set Lì Xì Hội 39k: nhiều bàn tay cầm năm bao lì xì quanh hai két nước vàng, chữ “Hội” ở giữa.'],
    ['poster-lo-to', 'Poster Bộ Lô Tô 149k: hộp “Gọi Tết xưa về” mở trên két nước, mọi người đặt cục số lên vé dò.'],
    ['poster-combo', 'Poster Combo Lô Tô + Lì Xì 179k: hộp lô tô, túi vải và ba bao lì xì trên két nước, hai bạn cụng ly.'],
    ['photo-street-table', 'Năm bạn trẻ chơi lô tô quanh hai két nước vàng trên vỉa hè.'],
    ['photo-street-lion', 'Một bạn đội đầu lân ngồi cạnh hai ghế nhựa xanh, vàng, cầm hai bao lì xì.'],
    ['photo-friends-lo-to', 'Năm bạn trẻ quanh bàn, cầm vé lô tô, sổ nhỏ và túi vải, cười rạng rỡ.'],
    ['photo-table-play', 'Một nhóm bạn bật cười quanh bàn lô tô, cục số bay lên giữa bàn đầy vé và bao lì xì.']
  ],
  // The four tickets cut from MOCKUP/SET COMBO/VÉ LÔ TÔ.png, inks repainted to the print values (assets/merch/ve-lo-to-*-print), which rise out of the box.
  tickets: ['blue', 'pink', 'green', 'yellow'],
  // Lô tô counters from MOCKUP/BO GÓC_CỜ LÔ TÔ.pdf (assets/merch/co-lo-to-N) for the closing playground.
  counters: [38, 52, 71, 21, 83, 22, 89, 5, 13, 7, 24, 90],
  // The closing words from the concept doc's "03. COMBO": its tagline, then its last line.
  close: {cta: 'Mua ngay!', tagline: 'Bịt&nbsp;mắt bắt&nbsp;mùi,<br>mở&nbsp;hội là&nbsp;vui!', text: 'Bởi Tết không chỉ nằm trong những gì ta nhớ, mà còn nằm trong những niềm vui ta đang cùng nhau tạo ra.'}
};
