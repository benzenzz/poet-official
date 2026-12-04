// Edit seasonal facts here, then run: node tools/build-site.mjs.
// Sources: Website Flow (17 Oct 2026); campaign dossier, pages noted below.
export const pending = 'Đang cần cập nhật';
// Home visual reference only. These are NOT verified campaign/API figures.
// Keep separate from season's confirmed facts and never feed payment reporting.
export const homepageFundraisingPreview = Object.freeze({
  source: 'Original prototype supplied 20 October 2026',
  raised: 78450000, individuals: 248, businesses: 14
});
export const season = {
  id: 'season-6', name: 'Mùa 6', year: '2026–2027', title: 'Công Viên Niềm Vui',
  art: 'season-6/lettering/cong-vien-niem-vui.webp',
  location: 'Ea Kiết, Đắk Lắk', beneficiaries: 300, targetAmount: 121950000,
  timeframe: '09/2026 – 01/2027', trip: '22–24/01/2027',
  // UI-018 (projects): campaign block. Dates drive the countdown; numbers come from the home fundraising source.
  park: 'Công viên Niềm vui', spirit: 'Niềm vui đơn thuần', spiritLine: 'chơi vui, chơi khoẻ ngay trong sân trường.',
  campaignSummary: 'Bên cạnh việc học, sức khoẻ tinh thần của các em nhỏ vùng khó khăn cũng cần được nuôi dưỡng đúng cách. Mùa này, POET mang một “công viên” nhỏ đến điểm trường để các em được chơi thật vui và thật khoẻ.',
  scale: {value: '300 học sinh cấp 1', detail: 'Đa số là con em đồng bào H’Mông'},
  // UI-020 (projects): plan block. Stations and the two-day schedule shown on the projects page.
  plan: {
    title: 'Kế hoạch xây dựng<br>Công viên Niềm vui',
    lead: 'Không chỉ mang đến những phần quà ý nghĩa, POET sẽ tổ chức một ngày hội chạy trạm ngay tại sân trường. Các em được khám phá, vui chơi an toàn và mở rộng thế giới quan.',
    stations: [
      {tone: 'coral', icon: 'briefcase', name: 'Trạm hướng nghiệp & thực tế',
       text: 'Giới thiệu và hướng dẫn các em tìm hiểu về các nhóm ngành nghề trong xã hội qua bài giảng sinh động kết hợp thực hành trực tiếp.'},
      {tone: 'yellow', icon: 'smile', name: 'Trạm trò chơi gắn kết',
       text: 'Không gian vui nhộn với những trò chơi dân gian và hiện đại, giúp các em làm quen bạn mới, thoả sức cười đùa và lưu giữ kỷ niệm tuổi thơ.'},
      {tone: 'blue', icon: 'flag', name: 'Trạm vận động & thể lực',
       text: 'Nơi các em chạy nhảy, rèn luyện thể lực vừa sức và cổ vũ đồng đội trong không khí hào hứng, năng động.'},
      {tone: 'green', icon: 'gift', name: 'Trạm đổi quà yêu thương',
       text: 'Hoàn thành thử thách ở các trạm, mỗi em nhận phiếu để đổi những món quà nhỏ xinh bất ngờ mà mình yêu thích.'},
      {tone: 'coral', icon: 'clapperboard', name: 'Trạm chiếu phim thiếu nhi',
       text: 'Rạp chiếu phim mini giữa núi rừng Tây Nguyên, để các em vừa thư giãn vừa thưởng thức những câu chuyện nhân văn giàu cảm xúc.'},
      {tone: 'yellow', icon: 'book-open', name: 'Thư viện ước mơ',
       text: 'Góc đọc sách yên bình với hàng trăm đầu truyện tranh, sách khoa học thường thức được POET chọn riêng cho lứa tuổi cấp 1.'}
    ],
    schedule: [
      {day: 'Ngày 1', title: 'Hoạt động chính & lửa trại', items: [
        {time: '04:00 – 07:00', text: 'Đến điểm trường, vận chuyển đồ đạc và tập kết quà'},
        {time: '08:00 – 11:00', text: 'Lắp đặt 17 quạt lớp học, trang trí sân khấu và dựng trạm'},
        {time: '14:30 – 15:30', text: 'Lễ trao quà: 300 phần học phẩm, đồng phục và văn nghệ thiếu nhi', kind: 'key'},
        {time: '15:30 – 17:00', text: 'Mở 6 – 8 trạm vui chơi ngoài trời, chiếu phim và thư viện', kind: 'key'},
        {time: '21:00 – 22:30', text: 'Đốt lửa trại và diễn kịch truyền cảm hứng cùng các em', kind: 'night'}
      ]},
      {day: 'Ngày 2', title: 'Tổng kết & bàn giao', items: [
        {time: '07:30 – 10:00', text: 'Hoàn thiện góc trò chơi sân trường và bàn giao lớp học mới'},
        {time: '10:00 – 11:00', text: 'Lễ ký kết bàn giao cho Ban Giám hiệu nhà trường', kind: 'key'},
        {time: '12:00', text: 'Đoàn tình nguyện viên lên đường trở về TP. Hồ Chí Minh'}
      ]}
    ]
  },
  prepStart: '2026-08-21', tripStart: '2027-01-22', tripEnd: '2027-01-24',
  headline: 'Trao nụ cười, dựng sân\u00a0chơi',
  summary: 'Cùng tạo thêm không gian vui chơi, vận động và học hỏi cho 300 em học sinh tại điểm trường thuộc Trường Tiểu học & Trung học cơ sở Hoàng Văn Thụ, xã Ea Kiết, tỉnh Đắk Lắk.',
  narrative: [
    'Sau một thời gian chuẩn bị cho mùa hoạt động mới, POET chính thức lựa chọn Điểm trường thuộc Trường Tiểu học & Trung học cơ sở Hoàng Văn Thụ, xã Ea Kiết, tỉnh Đắk Lắk làm điểm đến cho mùa POET 2026–2027.',
    'Cũng qua chuyến tiền trạm ấy, POET nhận ra rằng điều kiện cơ sở vật chất, không gian để các em vui chơi, vận động vẫn còn khá hạn chế. Vì vậy, POET dự định tổ chức “Công viên niềm vui” tại điểm trường — các góc vui chơi, trải nghiệm và vận động; đồng thời cải thiện không gian sinh hoạt tại trường, để mỗi ngày đến trường của các em có thêm nhiều niềm vui và những kỷ niệm đáng nhớ.',
    'Hành trình gây quỹ của POET được xây dựng qua chuỗi hoạt động xuyên suốt, bao gồm quỹ Big Joy Little Joy, bộ sưu tập Young Joy Collection và các chương trình kêu gọi tài trợ, quyên góp từ cộng đồng. POET sẽ thực hiện chuyến đi thực tế Final Trip đến điểm trường để trực tiếp trao tặng những món quà ý nghĩa và cùng các em nhỏ hòa mình vào các hoạt động giao lưu đầy thú vị tại sân chơi.'
  ],
  destinationPhotos: [], // Add only approved, identified Mùa 6 school photos.
  school: 'Trường Tiểu học & Trung học cơ sở Hoàng Văn Thụ',
  schoolNote: 'Điểm trường Tiểu học Mạc Thị Bưởi cũ',
  schoolContext: [
    'Điểm trường đón các em học sinh tiểu học, đa số là người H’Mông. Sân rải đá trở nên lầy, trơn vào mùa mưa; thiết bị vui chơi hiện có đã hư hỏng.',
    'Trường đã được hỗ trợ thêm lớp học, điện mặt trời và nước lọc. POET muốn góp tiếp một phần để việc học và giờ ra chơi của các em an toàn hơn.'
  ],
  // The existing donation API is global. No campaign-scoped progress is supplied.
  // Baked fallback for the public sheet's "Tiến độ" %; fundraising-live.mjs replaces it at load.
  progressPercent: 4.51, raised: null, individuals: null, businesses: null,
  budgetIntro: {
    title: 'Ngân sách<br>gây quỹ Mùa 6',
    lead: 'Mỗi khoản dưới đây được tính từ khảo sát nhu cầu thực tế tại điểm trường Ea Kiết. POET công khai từng khoản để mọi người và nhà&nbsp;tài&nbsp;trợ cùng theo dõi.'
  },
  // Thành tiền = qty × price. Tổng phải bằng targetAmount (build-site kiểm tra).
  budget: [
    {name:'Quạt treo tường cho các phòng học', note:'Làm mát lớp học những ngày nắng gắt Tây Nguyên', qty:17, unit:'cái', price:350000, color:'#f4b3a9'},
    {name:'Xe đạp mới cho học sinh ở xa, hoàn cảnh đặc biệt', note:'Giúp các em rút ngắn quãng đường vượt đồi đến trường', qty:6, unit:'chiếc', price:2000000, color:'#5fb08a'},
    {name:'Dụng cụ học tập: bút gel, bút chì, gôm, thước kẻ', note:'Đủ trang bị cho 300 em học sinh cấp 1', qty:300, unit:'phần', price:70000, color:'#6aa7bf'},
    {name:'Vở trắng 5 ô ly: 10 quyển, định lượng 120 gsm', note:'Giấy chống loá, dùng được cả năm học', qty:300, unit:'phần', price:100000, color:'#f7bc3c'},
    {name:'Áo đồng phục mới: áo có cổ, ấm áp, chỉn chu', note:'Tạo cảm giác gắn kết và giữ ấm cho các em', qty:300, unit:'áo', price:150000, color:'#ef8a7d'},
    {name:'Góc trò chơi sân trường: cầu tuột & đồ chơi vận động', note:'Thay cầu tuột đã gãy hỏng, tạo sân chơi an toàn', qty:2, unit:'gói', price:1500000, color:'#a5cbd9'},
    {name:'Tổ chức hoạt động tại trường: trạm trò chơi, văn nghệ, chiếu phim', note:'Vật phẩm trò chơi, quà thưởng, rạp phim mini và lửa trại', qty:1, unit:'gói', price:5000000, color:'#fad57f'}
  ]
};
// Thẻ "Hành trình Mùa 6" dùng chung cho trang chủ và trang Dự án. **đậm** được render thành <strong>.
export const campaignStory = {
  eyebrow: 'Điểm trường Ea Kiết · Đắk Lắk',
  intro: [
    `Bước vào mùa hoạt động mới, **POET 2026 - 2027** chính thức chọn dừng chân tại **Điểm trường thuộc ${season.school}, xã Ea Kiết, tỉnh Đắk Lắk**.`,
    'Nhận thấy rằng điều kiện cơ sở vật chất, không gian để các em vui chơi, vận động vẫn còn khá hạn chế, POET khởi động hoạt động gây quỹ đầu tiên mang tên **Big Joy Little Joy**. Hành trình gây quỹ của POET được xây dựng qua chuỗi hoạt động xuyên suốt (Tháng 10/2026 - Tháng 01/2027) bao gồm:'
  ],
  activities: [
    'Quỹ **Big Joy Little Joy**',
    'Kêu gọi tài trợ và kêu gọi quyên góp từ cộng đồng',
    'Bộ sưu tập **Young Joy Collection** (Đang trong quá trình thực hiện)',
    'Chuyến đi cuối cùng đến điểm trường (Dự kiến: Tháng 01/2027)'
  ]
};

// Dossier p10. Planned dates. start = ngày bắt đầu chặng, dùng để tính bé Hoa đang ở đâu (UI-011)
export const journeyIntro = {
  eyebrow: 'Lộ trình Big Joy Little Joy',
  title: 'Ba chặng,<br>cùng một điểm đến.',
  text: 'Kế hoạch 3 giai đoạn từ 09/2026 đến 01/2027, đi cùng các Little Joy từ ngày đầu tới chuyến trao quà.',
  nowLabel: 'Bé Hoa đang ở'
};
export const journey = [
  { name: 'Onboard', date: '09/2026', start: '2026-09-01', note: 'Little Joy tham gia cùng POET, trở thành một phần của hành trình tạo nên Big Joy.' },
  { name: 'Collect The Little Joys', date: '10–12/2026', start: '2026-10-01', note: 'Little Joy đóng góp một phần doanh thu và cùng POET lan tỏa Little Joy đến cộng đồng.' },
  { name: 'Joy, Delivered', date: season.trip, start: '2027-01-22', note: 'Những đóng góp nhỏ cùng nhau tạo thành Big Joy: Công viên Niềm Vui dành cho cộng đồng.' }
];
export const activities = [
  {title:`POET ${season.year}`,tag:season.name,description:`Cùng xây ${season.title} cho ${season.beneficiaries} em học sinh tại Ea Kiết.`,art:'season',photo:'playground-joy',focus:'50% 42%',href:'du-an/#dang-thuc-hien',meta:season.timeframe},
  {title:'Big Joy Little Joy',tag:'Thương hiệu đồng hành',description:'Những đóng góp nhỏ, từ công việc mỗi ngày, cùng tạo nên niềm vui lớn.',art:'bjl-j',photo:'big-joy-little-joy',focus:'50% 55%',href:'dong-hanh/#doanh-nghiep',meta:'10 cột mốc đồng hành'},
  {title:'Hội Chợ Mùi Xuân',tag:'Merch Collection',description:'Tết đôi khi bắt đầu từ một mùi hương. Bộ lô tô Mùi Xuân và set lì xì Hội, sản phẩm gây quỹ của POET.',art:'collection',photo:'hoi-cho-mui-xuan',focus:'50% 40%',href:'hoi-cho-mui-xuan/',meta:'Pre-order từ 29.11.2026'},
];
// One project collection powers Home, the completed-project tab and detail routes.
// Volunteer tab notice (UI-014). open=false: Mùa 6 đã đóng đơn, mời theo dõi Facebook.
export const recruitment = {
  open: false,
  seasonLabel: 'Mùa 7',
  closedLabel: 'Mùa 6 · đã đóng đơn',
  applicationUrl: null,
  deadline: null,
  // POET TikTok videos (@poet.npo), id only. Thumbnails use existing photos: TikTok oEmbed no longer returns thumbnail_url.
  // TikTok videos on @poet.npo. title, views, likes, duration are optional; fill them from the TikTok app (empty ones are hidden).
  videos: [
    {id: '7691974748988869895', photo: 'community-day', title: null, views: null, likes: null, duration: null},
    {id: '7692724969809120530', photo: 'school-friends', title: null, views: null, likes: null, duration: null},
    {id: '7692340261279616274', photo: 'playground-joy', title: null, views: null, likes: null, duration: null},
    {id: '7696858799683964167', photo: 'big-joy-little-joy', title: null, views: null, likes: null, duration: null}
  ],
  notice: {
    kicker: 'Thông báo tuyển quân',
    closed: {
      title: 'Hẹn bạn<br><span>ở mùa sau nhé!</span>',
      text: 'Đơn tuyển tình nguyện viên Mùa 6 đã đóng mất rồi. POET vẫn luôn chờ những đồng đội mới cho hành trình Mùa 7. Theo dõi Facebook POET để nhận thông tin tuyển quân sớm nhất nha!',
      cta: 'Theo dõi Facebook POET'
    },
    open: {
      title: 'Đăng ký làm<br><span>tình nguyện viên POET</span>',
      text: 'Đơn tuyển tình nguyện viên đang mở. Đọc kỹ thông tin và gửi đơn trước hạn nhé!',
      cta: 'Đăng ký ngay'
    }
  }
};
// Approved previews: POET WEBSITE_ĐẶC BIỆT ĐỌC KĨ.md, image 34.
// The 42.2m fundraising total belongs to Mùa 5, not to the concert alone.
export const highlights = [
  {id:'vet-nut',title:'Đêm nhạc acoustic gây quỹ “Vết Nứt”',tag:'Mùa 5 · TP. Hồ Chí Minh',description:'Với sự tham gia của 120 khán giả và 5 nhà tài trợ, chương trình đã lan tỏa thông điệp tích cực về sức khỏe tinh thần, tạo sân chơi cho các nghệ sĩ trẻ và góp quỹ cải thiện chất lượng học tập tại Trường Tiểu học Mỹ Thạnh Bắc (Đức Huệ, Long An).',metrics:['120 khán giả','5 nhà tài trợ'],source:'Nội dung hoạt động do POET cung cấp; Tiền Phong, 19/07/2022',pending:'Bài viết chi tiết và ảnh chọn lọc đang chờ hoàn thiện.'},
  {id:'go-ngai',title:'Chương trình thiện nguyện tại Trường Tiểu học Mỹ Thạnh Bắc',tag:'Mùa 5 · Mỹ Thạnh Bắc, Long An',description:'POET trao tặng 30 suất đồ dùng học tập, 10 suất học bổng, 5 xe đạp, 3 quạt treo tường và 3 tủ nhôm đựng tài liệu cho 3 lớp học tại điểm trường. Các em còn cùng tham gia hoạt động vui chơi chạy trạm với chủ đề bảo vệ môi trường.',metrics:['30 suất đồ dùng học tập','10 suất học bổng','5 xe đạp'],source:'Nội dung hoạt động do POET cung cấp; Hồ sơ POET, trang 4',pending:'Bài viết chi tiết và ảnh chọn lọc đang chờ hoàn thiện.'}
];
export const projectStories = highlights.map(item=>({...item,season:'Mùa 5',status:'completed',year:item.id==='vet-nut'?2022:null,
  href:`du-an/${item.id}/`,cover:`story-${item.id}`,gallery:[`story-${item.id}`],
  photoCaption:item.id==='vet-nut'?'Các bạn tham gia đêm nhạc — ảnh từ album Vết Nứt của POET.':'Các thành viên tại chuyến đi — ảnh từ album Final Trip của POET.',
  paragraphs:[item.description],
  sources:item.id==='vet-nut'?[{title:'Tiền Phong · 19/07/2022',url:'https://tienphong.vn/ban-tre-gap-sao-huong-ung-dem-nhac-chua-lanh-gay-quy-thien-nguyen-post1454826.tpo'}]:[],
  album:item.id==='vet-nut'?'https://drive.google.com/drive/folders/1E4uZ1FYLX3H3x6YzxEtiGgbcaRdO0iSv':'https://drive.google.com/drive/folders/1qQuLoEB6SYtZSqAtHzARUNReY_G2mLXl'
}));
export const impact = [ // Season 5 only, dossier p4; never cumulative totals.
  [42200000,'đồng gây quỹ'],[35,'thành viên'],[30,'người thụ hưởng'],[5,'nguồn lực đồng hành']
];
// About intro stats (UI-006): cumulative across seasons. The KOL/KOC count is illustrative until POET confirms it.
export const reach = [
  {value:300, suffix:'K+', title:'Lượt tiếp cận',     text:'trên mạng xã hội',   tone:'coral'},
  {value:60,  suffix:'K+', title:'Lượt tương tác',    text:'từ cộng đồng',       tone:'green'},
  {value:20,  suffix:'+',  title:'KOL/KOC đồng hành', text:'cùng lan toả dự án', tone:'blue'} // TODO: số minh hoạ, thay bằng số thật từ POET
];

// About “Sứ mệnh của POET”: card copy approved in the ABOUT-002 brief/prototype; photos user-supplied (ASSET_STATUS.md).
export const mission = {
  title:'Sứ mệnh của POET',
  items:[
    {number:'01',audience:'Cho các em',tone:'coral',title:'Học đủ đầy, cả vật chất lẫn tinh thần',points:['Sửa chữa, bổ sung cơ sở vật chất thiết yếu cho trường','Tặng dụng cụ học tập, xe đạp cho học sinh khó khăn','Hoạt động “học là chơi, chơi là học” để các em vui và hiểu mình hơn'],image:'mission-children',position:'50% 38%',alt:'Các em nhỏ cười, giơ tay hình chữ V trong một hoạt động của POET.'},
    {number:'02',audience:'Cho tình nguyện viên',tone:'green',title:'Sân chơi để học hỏi và lớn lên',text:'Được định hướng rõ, giao việc đúng thế mạnh và đủ nguồn lực, để vừa làm tốt vừa học thêm qua mỗi chuyến đi.',image:'mission-volunteers',position:'50% 50%',alt:'Tay các tình nguyện viên POET cùng cầm những tấm thiệp giấy kraft vẽ tay trên bàn.'},
    {number:'03',audience:'Cho cộng đồng',tone:'blue',title:'Lan toả giá trị tích cực',text:'Chỉn chu, công khai, minh bạch và kết nối mọi người cùng góp sức.',image:'mission-community',position:'50% 30%',alt:'Ảnh tập thể thành viên POET mặc áo “(dân) YOUNG (chơi) JOY”, cùng làm hình trái tim bằng tay.'}
  ]
};

export const media = [ // Original titles/dates from the URLs explicitly supplied by Flow.
  {publication:'Tiền Phong',date:'2022-07-19',title:'Bạn trẻ gấp sao, hưởng ứng đêm nhạc ‘chữa lành’ gây quỹ thiện nguyện',description:'Bài viết về đêm nhạc “Vết Nứt” và hoạt động gấp sao gây quỹ của POET.',url:'https://tienphong.vn/ban-tre-gap-sao-huong-ung-dem-nhac-chua-lanh-gay-quy-thien-nguyen-post1454826.tpo'},
  {publication:'Tiền Phong',date:'2022-12-17',title:'Sáng tạo để lan tỏa nhiệt huyết tận hiến',description:'Câu chuyện về cách các bạn trẻ thiết kế những hoạt động cộng đồng, trong đó có POET.',url:'https://tienphong.vn/sang-tao-de-lan-toa-nhiet-huyet-tan-hien-post1494246.tpo'},
  {publication:'Hoa Học Trò',date:'2022-12-13',title:'Những “thủ lĩnh” Gen Z năng nổ sáng tạo hoạt động Đoàn, lan tỏa nhiệt huyết tận hiến',description:'Góc nhìn về các dự án thiện nguyện do người trẻ khởi xướng và phát triển.',url:'https://hoahoctro.tienphong.vn/nhung-thu-linh-gen-z-nang-no-sang-tao-hoat-dong-doan-lan-toa-nhiet-huyet-tan-hien-post1494482.tpo'},
  {publication:'Tiền Phong',date:'2021-10-17',title:'Một tuần trải nghiệm đa lĩnh vực của các bạn gen Z',description:'Bài viết về “Tuần lễ training”, dự án giúp các bạn gen Z học kỹ năng ở nhiều lĩnh vực do tổ chức xã hội Poet17 (tên cũ của POET) thực hiện.',url:'https://svvn.tienphong.vn/mot-tuan-trai-nghiem-da-linh-vuc-cua-cac-ban-gen-z-post1385605.tpo'}
];
export const pressLogos = [
  {name:'Hoa Học Trò',image:'press/hoa-hoc-tro.png',width:172,height:111,displayWidth:56,href:media[2].url},
  {name:'Báo Tiền Phong',image:'press/tien-phong.png',width:390,height:83,displayWidth:108,href:media[0].url}
];
export const contacts = {email:'poet.npo@gmail.com',people:[
  {name:'Đỗ Hoài Phương',role:'Chủ nhiệm Câu lạc bộ',phone:'0903872278'},
  {name:'Lê Phương Minh',role:'Trưởng Ban Đối ngoại',phone:'0815852427'}
]};
export const socials = [
  ['Facebook','https://www.facebook.com/poetorganization'],['Instagram','https://www.instagram.com/poet.npo/'],
  ['Threads','https://www.threads.com/@poet.npo'],['TikTok','https://www.tiktok.com/@poet.npo']
];
// BJLJ tiers and benefit cells transcribed from the supplied source PDF.
// Rows with unresolved phase or tier placement remain in the data map but are not rendered.
export const tiers = [
  {amount:1,name:'BABY STEP',tagline:'Bước đầu tiên để thương hiệu có mặt trong hành trình.',tripTickets:0,phases:[
    ['Bài công bố chung sự tham gia của Little Joy trên Facebook và Instagram theo từng tuần.','Bài collab Little Joy x POET trên Facebook và Threads.','Cung cấp hình ảnh chuyến tiền trạm.','Quyền sử dụng hình ảnh tiền trạm trong 12 tháng theo phạm vi hai bên thống nhất.','Cập nhật tiến độ gây quỹ và quyền lợi qua nhóm chat và email.'],
    [],
    ['Chứng nhận ghi nhận sự đồng hành của Little Joy.','Ưu tiên trở thành đối tác CSR trong các chương trình tiếp theo.','Ưu đãi gói đồng hành trong các chương trình tiếp theo.','Cơ hội đồng sáng tạo hoạt động cộng đồng cùng POET.']]},
  {amount:3,name:'SPARK',tagline:'Nhắc tên thương hiệu trong hành trình lan toả.',tripTickets:0,phases:[
    ['Nhắc đến trong phần bình luận các bài cập nhật cột mốc 30, 50 và 100 triệu đồng trên Facebook và Instagram.','1 bài creator collab Little Joy x POET trên Threads.'],
    [],[]]},
  {amount:5,name:'GROW',tagline:'Được giới thiệu bằng video trên kênh nội dung của POET.',tripTickets:0,phases:[
    ['1 video TikTok 30 giây của POET có nhắc đến Little Joy.','2 bài creator collab Little Joy x POET trên Threads.','1 video 20–30 giây do team POET thực hiện, lồng ghép sản phẩm tự nhiên trên kênh Creator team POET.'],
    [],[]]},
  {amount:10,name:'RISE',tagline:'Có bài công bố riêng và bộ nội dung sản phẩm đầy đủ hơn.',tripTickets:0,phases:[
    ['Bài công bố riêng sự tham gia của Little Joy trên Facebook và Instagram.','1 bài giới thiệu nổi bật trên Facebook POET.','1 bài collab TikTok/creator thêm.','3 video unboxing từ Creator POET đăng trên kênh Creator.','Bộ ảnh sản phẩm và trải nghiệm khoảng 10 tấm, trong phạm vi TP. Hồ Chí Minh.','1 video KOC dưới 30 giây giới thiệu và trải nghiệm sản phẩm.'],
    [],['Little Joy xuất hiện trong bài recap chuyến đi chung trên Facebook và Instagram POET.']]},
  {amount:15,name:'SHINE',tagline:'Thêm video unboxing POET và quyền dùng hình ảnh chuyến đi.',tripTickets:0,phases:[
    ['1 video POET unboxing túi quà, trong đó sản phẩm của Little Joy được giới thiệu trên kênh POET.','1 video KOC dưới 30 giây giới thiệu và trải nghiệm sản phẩm.','Tăng lên 3 bài creator collab trên Threads.'],
    [],['Cung cấp hình ảnh không gian và hoạt động tại chuyến đi.','Cung cấp source video chuyến đi.','Quyền sử dụng hình ảnh và video chuyến đi trong 12 tháng kể từ ngày POET gửi tư liệu.']]},
  {amount:20,name:'TURNING POINT',tagline:'Bắt đầu có nội dung KOC dài và bài recap riêng sau chuyến đi.',tripTickets:0,phases:[
    ['1 video tối đa 60 giây do KOC thực hiện và đăng trên kênh KOC.','Tổng 3 video 20–30 giây do team POET thực hiện, lồng ghép sản phẩm trên kênh Creator team POET.'],
    [],['1 bài recap riêng chuyến đi trên Facebook và Instagram POET.']]},
  {amount:25,name:'THRIVE',tagline:'Mở rộng nội dung video và quyền lợi hiện diện sau chuyến đi.',tripTickets:1,phases:[
    ['Tổng 2 video TikTok 30 giây của POET có nhắc đến Little Joy.','1 video tối đa 60 giây do KOC thực hiện.','Tổng 3 video 20–30 giây do team POET thực hiện.'],
    ['1 vé tham gia chuyến đi thiện nguyện, gồm ăn uống, di chuyển và ở.'],
    ['Little Joy xuất hiện trong bài recap chuyến đi chung và riêng trên Facebook và Instagram POET.','Nhắc đến Little Joy trong IG Story của POET tại chuyến đi.']]},
  {amount:30,name:'SPREAD',tagline:'Đại diện thương hiệu cùng tham gia trao tặng và kể câu chuyện.',tripTickets:1,phases:[
    ['Tổng 2 video do KOC thực hiện.','Tổng 3 bài creator collab trên Threads.'],
    ['1 vé tham gia chuyến đi thiện nguyện, gồm ăn uống, di chuyển và ở.','Đại diện Little Joy chia sẻ câu chuyện đồng hành trên sân khấu trong 2 phút.','Tham gia trao tặng và bàn giao thành quả.'],
    ['Xuất hiện 5 giây trong video recap chuyến đi chung.','Bộ ảnh thương hiệu và sản phẩm tại chuyến đi khoảng 10 tấm.']]},
  {amount:35,name:'AMPLIFY',tagline:'Tăng số người đại diện tham gia và mức độ lan tỏa sau chuyến đi.',tripTickets:2,phases:[
    ['Tổng 2 video do KOC thực hiện.','Tổng 3 bài creator collab trên Threads.'],
    ['2 vé tham gia chuyến đi thiện nguyện, gồm ăn uống, di chuyển và ở.','Đại diện Little Joy chia sẻ câu chuyện đồng hành trên sân khấu trong 2 phút.','Tham gia trao tặng và bàn giao thành quả.'],
    ['Nhắc đến Little Joy riêng trên IG Story của POET; mỗi story tối đa 10 giây.','Tiếp tục được hiện diện trong nội dung recap chung và riêng của POET.']]},
  {amount:40,name:'TRIUMPH',tagline:'Được hiện diện đầy đủ nhất trong toàn bộ hành trình.',tripTickets:3,phases:[
    ['Tổng 3 video TikTok 30 giây của POET có nhắc đến Little Joy.','Tổng 5 video tối đa 60 giây do KOC thực hiện.','Tổng 5 video 20–30 giây do team POET thực hiện.','Tổng 5 bài creator collab Little Joy x POET trên Threads.','3 video unboxing KOC trên kênh KOC.'],
    ['3 vé tham gia chuyến đi thiện nguyện, gồm ăn uống, di chuyển và ở.','Đại diện tham gia trao tặng và chia sẻ câu chuyện đồng hành.','Cơ hội để người thụ hưởng trải nghiệm sản phẩm của Little Joy.'],
    ['1 video recap riêng chuyến đi 30 giây trên kênh POET.','1 bộ ảnh thương hiệu và sản phẩm tại chuyến đi khoảng 10 tấm.']]}
];

// Source-derived BJLJ mapping. Unresolved rows remain stored for traceability and are not rendered.
export const bjlBenefits = [
  {"id":"BJLJ-01","description":"Bài công bố riêng sự tham gia của Little Joy trên FB của POET","section":"TRƯỚC SỰ KIỆN POP UP BIG JOY / FACEBOOK","category":"FACEBOOK","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","-","-","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"-×3 → ✓×7","delivery":"Số lượng: 1 bài. Từ cuối tháng 10, linh hoạt theo lịch đăng tải bài của POET.","condition":null,"page":"1","unresolved":false,"auditNote":"Số lượng: 1 bài. Từ cuối tháng 10, linh hoạt theo lịch đăng tải bài của POET."},
  {"id":"BJLJ-02","description":"Bài công bố chung sự tham gia của các Little Joy trên FB của POET theo từng tuần","section":"TRƯỚC SỰ KIỆN POP UP BIG JOY / FACEBOOK","category":"FACEBOOK","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["✓","✓","✓","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"✓×10","delivery":"Cập nhật theo tuần (1 tuần/bài).","condition":null,"page":"1","unresolved":false,"auditNote":"Cập nhật theo tuần; rendered source appears to say “(1 tuần/bài)”. The PDF text layer omits the opening parenthesis."},
  {"id":"BJLJ-03","description":"Bài giới thiệu nổi bật về Little Joy trên FB của POET","section":"TRƯỚC SỰ KIỆN POP UP BIG JOY / FACEBOOK","category":"FACEBOOK","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","-","-","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"-×3 → ✓×7","delivery":"Số lượng: 1 bài. Từ cuối tháng 10, linh hoạt theo lịch đăng tải bài của POET.","condition":null,"page":"1","unresolved":false,"auditNote":"Số lượng: 1 bài. Từ cuối tháng 10, linh hoạt theo lịch đăng tải bài của POET."},
  {"id":"BJLJ-04","description":"Nhắc đến trong phần bình luận của các bài đăng cập nhật cột mốc chiến dịch (mỗi 30tr - 50tr - 100tr)","section":"TRƯỚC SỰ KIỆN POP UP BIG JOY / FACEBOOK","category":"FACEBOOK","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","✓","✓","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"- → ✓×9","delivery":"1 bài đăng cho mỗi cột mốc 30tr - 50tr - 100tr; linh hoạt theo lịch đăng tải bài của POET.","condition":null,"page":"1","unresolved":false,"auditNote":"1 bài đăng cho mỗi cột mốc 30tr - 50tr - 100tr; linh hoạt theo lịch đăng tải bài của POET."},
  {"id":"BJLJ-05","description":"Bài công bố riêng sự tham gia của Little Joy trên IG của POET","section":"TRƯỚC SỰ KIỆN POP UP BIG JOY / INSTAGRAM","category":"INSTAGRAM","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","-","-","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"-×3 → ✓×7","delivery":"Số lượng: 1 bài. Từ cuối tháng 10, linh hoạt theo lịch đăng tải bài của POET.","condition":null,"page":"1","unresolved":false,"auditNote":"Số lượng: 1 bài. Từ cuối tháng 10, linh hoạt theo lịch đăng tải bài của POET."},
  {"id":"BJLJ-06","description":"Bài công bố chung sự tham gia của các Little Joy trên IG của POET theo từng tuần","section":"TRƯỚC SỰ KIỆN POP UP BIG JOY / INSTAGRAM","category":"INSTAGRAM","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["✓","✓","✓","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"✓×10","delivery":"Cập nhật theo tuần (1 tuần/bài).","condition":null,"page":"1","unresolved":false,"auditNote":"Cập nhật theo tuần; rendered source appears to say “(1 tuần/bài)”. The PDF text layer omits the opening parenthesis."},
  {"id":"BJLJ-07","description":"Nhắc đến trong phần bình luận của các bài đăng cập nhật cột mốc chiến dịch (mỗi 30tr - 50tr - 100tr)","section":"TRƯỚC SỰ KIỆN POP UP BIG JOY / INSTAGRAM","category":"INSTAGRAM","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","✓","✓","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"- → ✓×9","delivery":"Mỗi cột mốc 30tr - 50tr - 100tr, linh hoạt theo lịch đăng tải bài của POET (1 bài/cột mốc).","condition":null,"page":"1","unresolved":false,"auditNote":"Mỗi cột mốc 30tr - 50tr - 100tr, linh hoạt theo lịch đăng tải bài của POET (1 bài/cột mốc)."},
  {"id":"BJLJ-08","description":"Số lượng video TikTok của POET có nhắc đến Little Joy; khuyến khích Little Joy cùng tham gia xây dựng nội dung","section":"TRƯỚC SỰ KIỆN POP UP BIG JOY / TIKTOK","category":"TIKTOK","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","-","-","1 video 30s","1 video 30s","1 video 30s","2 video 30s","2 video 30s","2 video 30s","3 video 30s"],"rawTierValues":"-×3 → 1 video 30s ×3 → 2 video 30s ×3 → 3 video 30s ×1","delivery":"Từ tháng 11, linh hoạt theo lịch đăng tải bài của POET.","condition":null,"page":"1","unresolved":false,"auditNote":"Số lượng theo tier được ghi trong các ô; từ tháng 11, linh hoạt theo lịch đăng tải bài của POET."},
  {"id":"BJLJ-09","description":"Video POET thực hiện nội dung unboxing túi quà, trong đó sản phẩm của Little Joy được đưa vào và giới thiệu trong video, đăng tải trên kênh POET","section":"TRƯỚC SỰ KIỆN POP UP BIG JOY / TIKTOK","category":"TIKTOK","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","-","-","-","✓","✓","✓","✓","✓","✓"],"rawTierValues":"-×4 → ✓×6","delivery":"Số lượng: 1 video đăng trên kênh của POET. Từ cuối tháng 12, linh hoạt theo lịch đăng tải bài của POET.","condition":null,"page":"1","unresolved":false,"auditNote":"Số lượng: 1 video đăng trên kênh của POET. Từ cuối tháng 12, linh hoạt theo lịch đăng tải bài của POET."},
  {"id":"BJLJ-10","description":"Video do KOC thực hiện, giới thiệu và trải nghiệm sản phẩm của Little Joy đăng trên kênh của KOC","section":"TRƯỚC SỰ KIỆN POP UP BIG JOY / UGC (User Generated Content)","category":"UGC (User Generated Content)","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","-","-","-","-","1 video ≤ 60s","1 video ≤ 60s","2 video ≤ 60s","2 video ≤ 60s","5 video ≤ 60s"],"rawTierValues":"-×5 → 1 video ≤ 60s ×2 → 2 video ≤ 60s ×2 → 5 video ≤ 60s","delivery":"Từ tháng 11, linh hoạt theo lịch đăng tải bài của POET.","condition":null,"page":"1","unresolved":false,"auditNote":"Từ tháng 11, linh hoạt theo lịch đăng tải bài của POET."},
  {"id":"BJLJ-11","description":"Video do team POET thực hiện, trong đó sản phẩm của Little Joy được lồng ghép tự nhiên vào nội dung, đăng lên kênh của Creator team POET","section":"TRƯỚC SỰ KIỆN POP UP BIG JOY / UGC (User Generated Content)","category":"UGC (User Generated Content)","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","-","1 video 20-30s","1 video 20-30s","1 video 20-30s","3 video 20-30s","3 video 20-30s","3 video 20-30s","3 video 20-30s","5 video 20-30s"],"rawTierValues":"-×2 → 1 video 20-30s ×3 → 3 video 20-30s ×4 → 5 video 20-30s","delivery":"Từ tháng 11, linh hoạt theo lịch đăng tải bài của POET.","condition":null,"page":"1","unresolved":false,"auditNote":"Từ tháng 11, linh hoạt theo lịch đăng tải bài của POET. PDF text extraction separates the duration punctuation; rendered table indicates a 20-30s range."},
  {"id":"BJLJ-12","description":"Video KOL/KOC thực hiện nội dung unboxing túi quà, trong đó sản phẩm của Little Joy được đưa vào và giới thiệu trong video","section":"TRƯỚC SỰ KIỆN POP UP BIG JOY / UGC (User Generated Content)","category":"UGC (User Generated Content)","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","-","-","3 video từ Creator POET, đăng tải trên kênh Creator","3 video từ Creator POET, đăng tải trên kênh Creator","3 video từ Creator POET, đăng tải trên kênh Creator","3 video từ KOC, đăng tải trên kênh KOC","3 video từ KOC, đăng tải trên kênh KOC","3 video từ KOC, đăng tải trên kênh KOC","3 video từ KOC, đăng tải trên kênh KOC"],"rawTierValues":"-×3 → 3 video từ Creator POET, đăng tải trên kênh Creator ×3 → 3 video từ KOC, đăng tải trên kênh KOC ×4","delivery":"Từ cuối tháng 12, linh hoạt theo lịch đăng tải bài của POET.","condition":null,"page":"1","unresolved":false,"auditNote":"Từ cuối tháng 12, linh hoạt theo lịch đăng tải bài của POET. Source assigns Creator POET to RISE–TURNING POINT and KOC to THRIVE–TRIUMPH."},
  {"id":"BJLJ-13","description":"Bộ ảnh sản phẩm & trải nghiệm: - Địa điểm/trải nghiệm chỉ trong phạm vi Tp. HCM - Sản phẩm áp dụng cho các Little Joy trên toàn Việt Nam","section":"TRƯỚC SỰ KIỆN POP UP BIG JOY / BỘ ẢNH SẢN PHẨM","category":"BỘ ẢNH SẢN PHẨM","phase":null,"phaseText":"NEEDS APPROVAL (likely TRƯỚC CHUYẾN ĐI)","tierValues":["-","BLANK","BLANK","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"- → BLANK → BLANK → ✓×7","delivery":"1 bộ ảnh khoảng 10 tấm. Dự kiến trong vòng 2–3 tuần kể từ thời điểm Little Joy đạt đủ mức đồng hành tương ứng.","condition":null,"page":"1","unresolved":true,"auditNote":"1 bộ ảnh khoảng 10 tấm. Dự kiến trong vòng 2–3 tuần kể từ thời điểm Little Joy đạt đủ mức đồng hành tương ứng. Location restriction: Tp. HCM. Product applicability: Little Joy toàn Việt Nam. Delivery date depends on when the tier is reached."},
  {"id":"BJLJ-14","description":"Cung cấp bộ hình ảnh ghi lại chuyến tiền trạm, bao gồm các hoạt động, địa điểm và trải nghiệm trong hành trình","section":"Continued BỘ ẢNH SẢN PHẨM section","category":"BỘ ẢNH SẢN PHẨM","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["✓","✓","✓","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"✓×10","delivery":null,"condition":null,"page":"2","unresolved":false,"auditNote":"Delivery timing is not stated in this row. The item concerns the pre-trip reconnaissance visit."},
  {"id":"BJLJ-15","description":"Quyền sử dụng hình ảnh từ chuyến tiền trạm cho mục đích truyền thông của Little Joy trong thời hạn 12 tháng kể từ ngày kết thúc chuyến tiền trạm, theo phạm vi sử dụng được hai bên thống nhất","section":"Continued BỘ ẢNH SẢN PHẨM section","category":"BỘ ẢNH SẢN PHẨM","phase":null,"phaseText":"NEEDS APPROVAL (likely TRƯỚC CHUYẾN ĐI)","tierValues":["✓","✓","✓","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"✓×10","delivery":null,"condition":null,"page":"2","unresolved":true,"auditNote":"12-month usage period starts from the end of the reconnaissance visit; use is subject to the scope agreed by both parties. Timeline cell reads “Kể từ 3 5 ngày thời điểm Little Joy hoàn tất thanh toán đợt 1”; the separator and missing “sau” are unclear in the PDF text layer."},
  {"id":"BJLJ-16","description":"Cập nhật tiến độ gây quỹ và quyền lợi thông qua nhóm chat và email","section":"CẬP NHẬT THÔNG TIN","category":"CẬP NHẬT THÔNG TIN","phase":null,"phaseText":"NEEDS APPROVAL (ongoing)","tierValues":["✓","✓","✓","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"✓×10","delivery":"Cập nhật hằng tuần, kể từ thời điểm Little Joy hoàn tất thanh toán đợt 1.","condition":null,"page":"2","unresolved":true,"auditNote":"Cập nhật hằng tuần, kể từ thời điểm Little Joy hoàn tất thanh toán đợt 1. No end date is stated, so the benefit may span phases."},
  {"id":"BJLJ-17","description":"Quyền lợi vé miễn phí tham gia Pop-up Event","section":"TRONG SỰ KIỆN POP UP BIG JOY / THAM GIA SỰ KIỆN","category":"THAM GIA SỰ KIỆN","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI (Pop-up precedes the school trip in the listed dates)","tierValues":["-","1 vé","1 vé","2 vé","2 vé","2 vé","3 vé","3 vé","3 vé","4 vé"],"rawTierValues":"- → 1 vé ×2 → 2 vé ×3 → 3 vé ×3 → 4 vé","delivery":null,"condition":"Các quyền lợi được áp dụng kể từ khi Little Joy hoàn tất thanh toán đủ mức đồng hành tương ứng.","page":"2","unresolved":false,"auditNote":"General Pop-up benefits apply after Little Joy completes payment at the corresponding sponsorship level."},
  {"id":"BJLJ-18","description":"Quyền ưu tiên độc quyền theo ngành hàng (tùy tình hình triển khai thực tế)","section":"TRONG SỰ KIỆN POP UP BIG JOY / THAM GIA SỰ KIỆN","category":"THAM GIA SỰ KIỆN","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","-","-","-","-","-","-","-","-","✓"],"rawTierValues":"-×9 → ✓","delivery":null,"condition":"Các quyền lợi được áp dụng kể từ khi Little Joy hoàn tất thanh toán đủ mức đồng hành tương ứng.","page":"2","unresolved":false,"auditNote":"Eligibility is conditional on actual implementation circumstances. General Pop-up payment condition applies."},
  {"id":"BJLJ-19","description":"Hỗ trợ sản xuất quầy hàng cho Little Joy tại Pop-up; + Kích thước: 1 quầy hàng tiêu chuẩn; + Phạm vi sản xuất: thiết kế cơ bản quầy hàng (trao đổi thêm mong muốn với Little Joy); + Sản xuất dưới ngân sách 1tr; + Thiết kế riêng: phần phát sinh ngoài phạm vi sản xuất, Little Joy tự chi trả","section":"TRONG SỰ KIỆN POP UP BIG JOY / THAM GIA SỰ KIỆN","category":"THAM GIA SỰ KIỆN","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","-","-","-","-","-","-","-","-","✓"],"rawTierValues":"-×9 → ✓","delivery":null,"condition":"Các quyền lợi được áp dụng kể từ khi Little Joy hoàn tất thanh toán đủ mức đồng hành tương ứng.","page":"2","unresolved":false,"auditNote":"One standard booth. Basic booth design; discuss requests with Little Joy. Production budget under 1tr. Little Joy pays additional costs for custom design outside scope. General Pop-up payment condition applies."},
  {"id":"BJLJ-20","description":"Cung cấp không gian quầy hàng cho Little Joy tại Pop-up","section":"TRONG SỰ KIỆN POP UP BIG JOY / THAM GIA SỰ KIỆN","category":"THAM GIA SỰ KIỆN","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","-","5m2","5m2","5m2","5m2","8m2","8m2","8m2","8m2"],"rawTierValues":"-×2 → 5m2 ×4 → 8m2 ×4","delivery":null,"condition":"Các quyền lợi được áp dụng kể từ khi Little Joy hoàn tất thanh toán đủ mức đồng hành tương ứng.","page":"2","unresolved":false,"auditNote":"General Pop-up payment condition applies. Units are transcribed as printed, “m2”."},
  {"id":"BJLJ-21","description":"Phát voucher của Little Joy kèm vé tham dự Pop-up","section":"TRONG SỰ KIỆN POP UP BIG JOY / THAM GIA SỰ KIỆN","category":"THAM GIA SỰ KIỆN","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["✓","✓","✓","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"✓×10","delivery":null,"condition":"Các quyền lợi được áp dụng kể từ khi Little Joy hoàn tất thanh toán đủ mức đồng hành tương ứng.","page":"2","unresolved":false,"auditNote":"General Pop-up payment condition applies."},
  {"id":"BJLJ-22","description":"Ưu tiên lựa chọn vị trí quầy","section":"TRONG SỰ KIỆN POP UP BIG JOY / THAM GIA SỰ KIỆN","category":"THAM GIA SỰ KIỆN","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","-","-","-","-","-","-","✓","✓","✓"],"rawTierValues":"-×7 → ✓×3","delivery":null,"condition":"Các quyền lợi được áp dụng kể từ khi Little Joy hoàn tất thanh toán đủ mức đồng hành tương ứng.","page":"2","unresolved":false,"auditNote":"General Pop-up payment condition applies."},
  {"id":"BJLJ-23","description":"Logo Little Joy xuất hiện trên ấn phẩm trong khu vực Pop-up","section":"TRONG SỰ KIỆN POP UP BIG JOY / THAM GIA SỰ KIỆN","category":"THAM GIA SỰ KIỆN","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["BLANK","BLANK","BLANK","1/5 so với kích thước logo POET","1/5 so với kích thước logo POET","1/5 so với kích thước logo POET","1/2 so với kích thước logo POET","1/2 so với kích thước logo POET","1/2 so với kích thước logo POET","Bằng kích thước logo POET"],"rawTierValues":"BLANK×3 → 1/5 so với kích thước logo POET ×3 → 1/2 so với kích thước logo POET ×3 → Bằng kích thước logo POET","delivery":null,"condition":"Các quyền lợi được áp dụng kể từ khi Little Joy hoàn tất thanh toán đủ mức đồng hành tương ứng.","page":"2","unresolved":false,"auditNote":"First three tier cells are blank, not dashes. General Pop-up payment condition applies."},
  {"id":"BJLJ-24","description":"Little Joy xuất hiện trong nội dung bài viết recap chung Pop-up trên Facebook","section":"TRONG SỰ KIỆN POP UP BIG JOY / FACEBOOK","category":"FACEBOOK","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","✓","✓","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"- → ✓×9","delivery":"Số lượng: 1 bài. Trong vòng 5–7 ngày kể từ khi Pop-up kết thúc.","condition":null,"page":"2","unresolved":false,"auditNote":"Số lượng: 1 bài. Trong vòng 5-7 ngày kể từ khi Pop-up kết thúc."},
  {"id":"BJLJ-25","description":"Little Joy xuất hiện trong nội dung bài viết recap Pop-up trên Instagram","section":"TRONG SỰ KIỆN POP UP BIG JOY / INSTAGRAM","category":"INSTAGRAM","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","✓","✓","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"- → ✓×9","delivery":"Số lượng: 1 bài. Trong vòng 5–7 ngày kể từ khi Pop-up kết thúc.","condition":null,"page":"2","unresolved":false,"auditNote":"Số lượng: 1 bài. Trong vòng 5-7 ngày kể từ khi Pop-up kết thúc."},
  {"id":"BJLJ-26","description":"Little Joy xuất hiện trong nội dung bài viết recap Pop-up riêng trên Instagram","section":"TRONG SỰ KIỆN POP UP BIG JOY / INSTAGRAM","category":"INSTAGRAM","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","-","-","-","-","-","✓","✓","✓","✓"],"rawTierValues":"-×6 → ✓×4","delivery":null,"condition":null,"page":"2","unresolved":false,"auditNote":"Pop-up recap; no separate quantity is visible in this row. The nearby delivery note is within 5-7 days after Pop-up; confirm whether its shared cell applies to this separate post too."},
  {"id":"BJLJ-27","description":"Nhắc đến Little Joy riêng trên Instagram Story của POET","section":"TRONG SỰ KIỆN POP UP BIG JOY / INSTAGRAM","category":"INSTAGRAM","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","-","-","-","-","1 story","1 story","2 story","2 story","3 story"],"rawTierValues":"-×5 → 1 story ×2 → 2 story ×2 → 3 story","delivery":"Ngay tại Pop-up, dự kiến 20–21/12/2026.","condition":null,"page":"2","unresolved":false,"auditNote":"Ngay tại Pop-up, dự kiến 20-21/12/2026."},
  {"id":"BJLJ-28","description":"Nhắc đến Little Joy chung trên Instagram Story của POET","section":"TRONG SỰ KIỆN POP UP BIG JOY / INSTAGRAM","category":"INSTAGRAM","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":null,"rawTierValues":"NEEDS APPROVAL: source has four leading dashes and one “1 story” entry, but the tier column for that entry and the remaining blank cells cannot be assigned confidently from the source view","delivery":"Ngay tại Pop-up, dự kiến 20–21/12/2026.","condition":null,"page":"2","unresolved":true,"auditNote":"The nearby timing is the Pop-up date, dự kiến 20-21/12/2026. Confirm the single tier value and whether blank cells are intentional."},
  {"id":"BJLJ-29","description":"Little Joy xuất hiện trong video recap Pop-up chung của POET","section":"TRONG SỰ KIỆN POP UP BIG JOY / TIKTOK","category":"TIKTOK","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","-","5s /video","5s /video","10s/video","10s/video","10s/video","10s/video","10s/video","10s/video"],"rawTierValues":"-×2 → 5s /video ×2 → 10s/video ×6","delivery":"Trong vòng 5–7 ngày kể từ khi Pop-up kết thúc.","condition":null,"page":"2","unresolved":false,"auditNote":"Trong vòng 5-7 ngày kể từ khi Pop-up kết thúc."},
  {"id":"BJLJ-30","description":"Little Joy xuất hiện trong video recap Pop-up riêng của POET","section":"TRONG SỰ KIỆN POP UP BIG JOY / TIKTOK","category":"TIKTOK","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","-","-","-","-","-","1 video 30s","1 video 30s","1 video 30s","1 video 30s"],"rawTierValues":"-×6 → 1 video 30s ×4","delivery":"Trong vòng 5–7 ngày kể từ khi Pop-up kết thúc.","condition":null,"page":"2","unresolved":false,"auditNote":"Trong vòng 5-7 ngày kể từ khi Pop-up kết thúc."},
  {"id":"BJLJ-31","description":"Video do team POET thực hiện, trong đó sản phẩm của Little Joy được lồng ghép tự nhiên vào nội dung, đăng lên kênh của creator team POET","section":"Continued UGC (User Generated Content) section","category":"UGC (User Generated Content)","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","-","-","1 video ≤ 30s","1 video ≤ 30s","1 video ≤ 30s","1 video ≤ 30s","2 video ≤ 30s","2 video ≤ 30s","5 video ≤ 30s"],"rawTierValues":"-×3 → 1 video ≤ 30s ×4 → 2 video ≤ 30s ×2 → 5 video ≤ 30s","delivery":"Từ tháng 12, linh hoạt theo lịch đăng tải bài của POET.","condition":null,"page":"3","unresolved":false,"auditNote":"Từ tháng 12, linh hoạt theo lịch đăng tải bài của POET."},
  {"id":"BJLJ-32","description":"Cung cấp hình ảnh về thương hiệu / sản phẩm của Little Joy tại Pop-up","section":"BỘ ẢNH SẢN PHẨM","category":"BỘ ẢNH SẢN PHẨM","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","-","-","-","-","✓","✓","✓","✓","✓"],"rawTierValues":"-×5 → ✓×5","delivery":"1 bộ ảnh khoảng 5–10 tấm tuỳ vào sản phẩm của Little Joy. Dự kiến trong vòng 7 ngày kể từ thời điểm diễn ra Pop-up.","condition":null,"page":"3","unresolved":false,"auditNote":"1 bộ ảnh khoảng 5-10 tấm tuỳ vào sản phẩm của Little Joy. Dự kiến trong vòng 7 ngày kể từ thời điểm diễn ra Pop-up; the timing cell appears shared with the adjacent Pop-up imagery/footage rows, confirm the intended scope."},
  {"id":"BJLJ-33","description":"Cung cấp hình ảnh về không gian và hoạt động tại Pop-up","section":"BỘ ẢNH SẢN PHẨM","category":"BỘ ẢNH SẢN PHẨM","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","✓","✓","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"- → ✓×9","delivery":null,"condition":null,"page":"3","unresolved":false,"auditNote":"The nearby timing cell says dự kiến trong vòng 7 ngày kể từ thời điểm diễn ra Pop-up; confirm whether it applies to this row."},
  {"id":"BJLJ-34","description":"Cung cấp source video (raw footage) ghi lại các hoạt động tại Pop-up","section":"BỘ ẢNH SẢN PHẨM","category":"BỘ ẢNH SẢN PHẨM","phase":0,"phaseText":"TRƯỚC CHUYẾN ĐI","tierValues":["-","✓","✓","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"- → ✓×9","delivery":null,"condition":null,"page":"3","unresolved":false,"auditNote":"The nearby timing cell says dự kiến trong vòng 7 ngày kể từ thời điểm diễn ra Pop-up; confirm whether it applies to this row."},
  {"id":"BJLJ-35","description":"Quyền sử dụng hình ảnh từ Pop-up cho mục đích truyền thông của Little Joy trong thời hạn 12 tháng kể từ ngày nhận ảnh, theo phạm vi sử dụng được hai bên thống nhất","section":"BỘ ẢNH SẢN PHẨM","category":"BỘ ẢNH SẢN PHẨM","phase":null,"phaseText":"NEEDS APPROVAL (likely TRƯỚC CHUYẾN ĐI)","tierValues":["-","✓","✓","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"- → ✓×9","delivery":null,"condition":null,"page":"3","unresolved":true,"auditNote":"12-month use from receipt, within the scope agreed by both parties. Timeline text layer reads “Kể từ 3 5 ngày thời điểm Little Joy hoàn tất thanh toán đợt 1”; confirm interval and how this payment-based delivery aligns with the Pop-up and trip dates."},
  {"id":"BJLJ-36","description":"Vé mời tham gia chuyến đi thiện nguyện (gồm chi phí ăn uống, di chuyển, ở)","section":"CHUYẾN ĐI TỚI ĐIỂM TRƯỜNG / THAM GIA CHUYẾN ĐI","category":"THAM GIA CHUYẾN ĐI","phase":1,"phaseText":"TRONG CHUYẾN ĐI","tierValues":["-","-","-","-","-","-","-","1 người","2 người","3 người"],"rawTierValues":"-×7 → 1 người → 2 người → 3 người","delivery":"Dự kiến 22–24/01/2027.","condition":"Các quyền lợi được áp dụng kể từ khi Little Joy hoàn tất thanh toán đủ mức đồng hành tương ứng.","page":"3","unresolved":false,"auditNote":"Dự kiến 22-24/01/2027. Rights apply after full payment at the corresponding sponsorship level."},
  {"id":"BJLJ-37","description":"Đại diện Little Joy chia sẻ câu chuyện đồng hành tại chương trình","section":"CHUYẾN ĐI TỚI ĐIỂM TRƯỜNG / THAM GIA CHUYẾN ĐI","category":"THAM GIA CHUYẾN ĐI","phase":1,"phaseText":"TRONG CHUYẾN ĐI","tierValues":["-","-","-","-","-","-","-","Đại diện từ Little Joy có đóng góp cao nhất sẽ chia sẻ trên sân khấu trong 2 phút","Đại diện từ Little Joy có đóng góp cao nhất sẽ chia sẻ trên sân khấu trong 2 phút","Đại diện từ Little Joy có đóng góp cao nhất sẽ chia sẻ trên sân khấu trong 2 phút"],"rawTierValues":"-×7 → merged source value across SPREAD–TRIUMPH: “Đại diện từ Little Joy có đóng góp cao nhất sẽ chia sẻ trên sân khấu trong 2 phút”","delivery":"Dự kiến 22–24/01/2027.","condition":"Các quyền lợi được áp dụng kể từ khi Little Joy hoàn tất thanh toán đủ mức đồng hành tương ứng.","page":"3","unresolved":false,"auditNote":"Two-minute stage sharing by the Little Joy representative with the highest contribution. Dự kiến 22-24/01/2027; full-payment condition applies."},
  {"id":"BJLJ-38","description":"Tham gia trao tặng, bàn giao thành quả của chương trình","section":"CHUYẾN ĐI TỚI ĐIỂM TRƯỜNG / THAM GIA CHUYẾN ĐI","category":"THAM GIA CHUYẾN ĐI","phase":1,"phaseText":"TRONG CHUYẾN ĐI","tierValues":["-","-","-","-","-","-","-","✓","✓","✓"],"rawTierValues":"-×7 → ✓×3","delivery":"Dự kiến 22–24/01/2027.","condition":"Các quyền lợi được áp dụng kể từ khi Little Joy hoàn tất thanh toán đủ mức đồng hành tương ứng.","page":"3","unresolved":false,"auditNote":"At the school program; expected trip dates 22-24/01/2027. Full-payment condition applies."},
  {"id":"BJLJ-39","description":"Cơ hội để người thụ hưởng trải nghiệm sản phẩm của Little Joy trong khuôn khổ chương trình","section":"CHUYẾN ĐI TỚI ĐIỂM TRƯỜNG / THAM GIA CHUYẾN ĐI","category":"THAM GIA CHUYẾN ĐI","phase":1,"phaseText":"TRONG CHUYẾN ĐI","tierValues":["-","-","-","-","-","-","-","-","-","✓"],"rawTierValues":"-×9 → ✓","delivery":"Dự kiến 22–24/01/2027.","condition":"Các quyền lợi được áp dụng kể từ khi Little Joy hoàn tất thanh toán đủ mức đồng hành tương ứng.","page":"3","unresolved":false,"auditNote":"At the school program. Full-payment condition applies."},
  {"id":"BJLJ-40","description":"Little Joy xuất hiện trong nội dung bài viết recap chuyến đi cuối trên Facebook của POET","section":"CHUYẾN ĐI TỚI ĐIỂM TRƯỜNG / FACEBOOK","category":"FACEBOOK","phase":2,"phaseText":"SAU CHUYẾN ĐI","tierValues":["-","-","-","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"-×3 → ✓×7","delivery":"Số lượng: 1 bài. Từ sau chuyến đi cuối, linh hoạt theo lịch đăng tải bài của POET.","condition":null,"page":"3","unresolved":false,"auditNote":"The Facebook recap block states Số lượng: 1 bài and Từ sau chuyến đi cuối, linh hoạt theo lịch đăng tải bài của POET. Confirm whether the single quantity applies to both Facebook recap rows."},
  {"id":"BJLJ-41","description":"Little Joy xuất hiện trong nội dung bài viết recap riêng chuyến đi cuối trên Facebook của POET","section":"CHUYẾN ĐI TỚI ĐIỂM TRƯỜNG / FACEBOOK","category":"FACEBOOK","phase":2,"phaseText":"SAU CHUYẾN ĐI","tierValues":["-","-","-","-","-","✓","✓","✓","✓","✓"],"rawTierValues":"-×5 → ✓×5","delivery":"Từ sau chuyến đi cuối, linh hoạt theo lịch đăng tải bài của POET.","condition":null,"page":"3","unresolved":false,"auditNote":"Same nearby Facebook recap delivery block; no separate quantity is visible in this row. Confirm whether it is included in the shared “1 bài”."},
  {"id":"BJLJ-42","description":"Little Joy xuất hiện trong nội dung bài viết recap Pop-up trên Instagram của POET","section":"CHUYẾN ĐI TỚI ĐIỂM TRƯỜNG / INSTAGRAM","category":"INSTAGRAM","phase":2,"phaseText":"SAU CHUYẾN ĐI; NEEDS APPROVAL on item/event reference","tierValues":["-","-","-","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"-×3 → ✓×7","delivery":"Từ sau chuyến đi cuối, linh hoạt theo lịch đăng tải bài của POET.","condition":null,"page":"3","unresolved":true,"auditNote":"The Instagram block says after the final trip, flexible by POET’s posting schedule. The item wording says recap Pop-up while its current section and timing refer to the school trip."},
  {"id":"BJLJ-43","description":"Little Joy xuất hiện trong nội dung bài viết recap Pop-up riêng lẻ trên Instagram của POET","section":"CHUYẾN ĐI TỚI ĐIỂM TRƯỜNG / INSTAGRAM","category":"INSTAGRAM","phase":2,"phaseText":"SAU CHUYẾN ĐI; NEEDS APPROVAL on item/event reference","tierValues":["-","-","-","-","-","✓","✓","✓","✓","✓"],"rawTierValues":"-×5 → ✓×5","delivery":"Từ sau chuyến đi cuối, linh hoạt theo lịch đăng tải bài của POET.","condition":null,"page":"3","unresolved":true,"auditNote":"The Instagram block says after the final trip, flexible by POET’s posting schedule. The item wording says recap Pop-up while its current section and timing refer to the school trip. No separate quantity is visible in this row."},
  {"id":"BJLJ-44","description":"Nhắc đến Little Joy riêng trên Instagram Story của POET","section":"CHUYẾN ĐI TỚI ĐIỂM TRƯỜNG / INSTAGRAM","category":"INSTAGRAM","phase":1,"phaseText":"TRONG CHUYẾN ĐI; NEEDS APPROVAL on unit","tierValues":["-","-","-","-","-","-","-","1 video ≤ 10s","2 video ≤ 10s","3 video ≤ 10s"],"rawTierValues":"-×7 → 1 video ≤ 10s → 2 video ≤ 10s → 3 video ≤ 10s","delivery":"Ngay tại chuyến đi cuối, dự kiến 22–24/01/2027.","condition":null,"page":"3","unresolved":true,"auditNote":"The item name says Instagram Story; the tier cells say video. Ngay tại chuyến đi cuối, dự kiến 22-24/01/2027."},
  {"id":"BJLJ-45","description":"Nhắc đến Little Joy chung trên IG Story của POET","section":"CHUYẾN ĐI TỚI ĐIỂM TRƯỜNG / INSTAGRAM","category":"INSTAGRAM","phase":1,"phaseText":"TRONG CHUYẾN ĐI; NEEDS APPROVAL on tier cell and unit","tierValues":null,"rawTierValues":"NEEDS APPROVAL: source shows seven leading dashes and a single “1 video ≤ 10s” value in an upper tier cell, but exact column placement and remaining blanks need confirmation","delivery":"Ngay tại chuyến đi cuối, dự kiến 22–24/01/2027.","condition":null,"page":"3","unresolved":true,"auditNote":"The item name says IG Story; the tier cell says video. Nearby date note: chuyến đi cuối, dự kiến 22-24/01/2027."},
  {"id":"BJLJ-46","description":"Little Joy xuất hiện trong video recap chuyến đi cuối chung của POET","section":"CHUYẾN ĐI TỚI ĐIỂM TRƯỜNG / TIKTOK","category":"TIKTOK","phase":2,"phaseText":"SAU CHUYẾN ĐI","tierValues":["-","-","-","-","-","-","5s /video","5s /video","5s /video","-"],"rawTierValues":"-×6 → 5s /video ×3 → -","delivery":"Trong vòng 5–7 ngày kể từ khi chuyến đi cuối kết thúc, linh hoạt theo lịch đăng tải bài của POET.","condition":null,"page":"3","unresolved":false,"auditNote":"Trong vòng 5-7 ngày kể từ khi chuyến đi cuối kết thúc, linh hoạt theo lịch đăng tải bài của POET."},
  {"id":"BJLJ-47","description":"Little Joy xuất hiện trong video riêng lẻ recap chuyến đi cuối của POET","section":"CHUYẾN ĐI TỚI ĐIỂM TRƯỜNG / TIKTOK","category":"TIKTOK","phase":2,"phaseText":"SAU CHUYẾN ĐI","tierValues":["-","-","-","-","-","-","-","-","-","1 video 30s"],"rawTierValues":"-×9 → 1 video 30s","delivery":"Trong vòng 5–7 ngày kể từ khi chuyến đi cuối kết thúc, linh hoạt theo lịch đăng tải bài của POET.","condition":null,"page":"3","unresolved":false,"auditNote":"Same nearby TikTok recap delivery block: within 5-7 days after the final trip ends, flexible by POET’s posting schedule."},
  {"id":"BJLJ-48","description":"Cung cấp hình ảnh về thương hiệu, sản phẩm của Little Joy tại chuyến đi","section":"CHUYẾN ĐI TỚI ĐIỂM TRƯỜNG / BỘ ẢNH SẢN PHẨM","category":"BỘ ẢNH SẢN PHẨM","phase":2,"phaseText":"SAU CHUYẾN ĐI","tierValues":["-","-","-","-","-","-","-","✓","✓","✓"],"rawTierValues":"-×7 → ✓×3","delivery":"Số lượng ảnh: khoảng 10 tấm. Thời gian trả quyền lợi trong vòng 5–7 ngày kể từ khi chuyến đi cuối kết thúc.","condition":"Các quyền lợi được áp dụng kể từ khi Little Joy hoàn tất thanh toán đủ mức đồng hành tương ứng.","page":"3","unresolved":false,"auditNote":"The trip photo block states Số lượng ảnh: khoảng 10 tấm, within 5-7 days after the final trip, and rights apply after full payment at the corresponding level. Confirm which parts of this shared cell apply to each adjacent media row."},
  {"id":"BJLJ-49","description":"Cung cấp hình ảnh về không gian và hoạt động tại chuyến đi","section":"CHUYẾN ĐI TỚI ĐIỂM TRƯỜNG / BỘ ẢNH SẢN PHẨM","category":"BỘ ẢNH SẢN PHẨM","phase":2,"phaseText":"SAU CHUYẾN ĐI","tierValues":["-","-","-","-","✓","✓","✓","✓","✓","✓"],"rawTierValues":"-×4 → ✓×6","delivery":null,"condition":"Các quyền lợi được áp dụng kể từ khi Little Joy hoàn tất thanh toán đủ mức đồng hành tương ứng.","page":"3","unresolved":false,"auditNote":"The nearby trip photo block states about 10 photos and delivery within 5-7 days after the final trip. Confirm shared-cell scope."},
  {"id":"BJLJ-50","description":"Cung cấp source video ghi lại các hoạt động tại chuyến đi","section":"Continued BỘ ẢNH SẢN PHẨM section","category":"BỘ ẢNH SẢN PHẨM","phase":2,"phaseText":"SAU CHUYẾN ĐI","tierValues":["-","-","-","-","✓","✓","✓","✓","✓","✓"],"rawTierValues":"-×4 → ✓×6","delivery":"Thời gian trả quyền lợi trong vòng 5–7 ngày kể từ khi chuyến đi cuối kết thúc.","condition":"Các quyền lợi được áp dụng kể từ khi Little Joy hoàn tất thanh toán đủ mức đồng hành tương ứng.","page":"4","unresolved":false,"auditNote":"The page 4 delivery block states delivery within 5-7 days after the final trip and that benefits apply after full payment at the corresponding level."},
  {"id":"BJLJ-51","description":"Quyền sử dụng hình ảnh từ chuyến đi cuối cho mục đích truyền thông của Little Joy trong thời hạn 12 tháng kể từ ngày POET gửi hình ảnh và video, theo phạm vi sử dụng được hai bên thống nhất","section":"Continued BỘ ẢNH SẢN PHẨM section","category":"BỘ ẢNH SẢN PHẨM","phase":2,"phaseText":"SAU CHUYẾN ĐI","tierValues":["-","-","-","-","✓","✓","✓","✓","✓","✓"],"rawTierValues":"-×4 → ✓×6","delivery":"Thời hạn sử dụng 12 tháng kể từ ngày POET gửi hình ảnh và video. Thời gian trả quyền lợi trong vòng 5–7 ngày kể từ khi chuyến đi cuối kết thúc.","condition":"Các quyền lợi được áp dụng kể từ khi Little Joy hoàn tất thanh toán đủ mức đồng hành tương ứng.","page":"4","unresolved":false,"auditNote":"12-month usage period starts when POET sends images and video; scope is agreed by both parties. Page 4 repeats the 5-7 day post-trip delivery and full-payment condition in the shared media block."},
  {"id":"BJLJ-52","description":"Ưu tiên trở thành đối tác CSR các chương trình tiếp theo","section":"HỢP TÁC DÀI HẠN","category":"HỢP TÁC DÀI HẠN","phase":2,"phaseText":"SAU CHUYẾN ĐI","tierValues":["✓","✓","✓","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"✓×10","delivery":"Sau khi hoàn tất nghĩa vụ đồng hành của chương trình.","condition":null,"page":"4","unresolved":false,"auditNote":"Sau khi hoàn tất nghĩa vụ đồng hành của chương trình."},
  {"id":"BJLJ-53","description":"Ưu đãi những gói đồng hành những chương trình tiếp theo","section":"HỢP TÁC DÀI HẠN","category":"HỢP TÁC DÀI HẠN","phase":2,"phaseText":"SAU CHUYẾN ĐI","tierValues":["✓","✓","✓","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"✓×10","delivery":"Sau khi hoàn tất nghĩa vụ đồng hành của chương trình.","condition":null,"page":"4","unresolved":false,"auditNote":"Sau khi hoàn tất nghĩa vụ đồng hành của chương trình."},
  {"id":"BJLJ-54","description":"Cơ hội đồng sáng tạo hoạt động cộng đồng cùng POET","section":"HỢP TÁC DÀI HẠN","category":"HỢP TÁC DÀI HẠN","phase":2,"phaseText":"SAU CHUYẾN ĐI","tierValues":["✓","✓","✓","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"✓×10","delivery":"Sau khi hoàn tất nghĩa vụ đồng hành của chương trình.","condition":null,"page":"4","unresolved":false,"auditNote":"Sau khi hoàn tất nghĩa vụ đồng hành của chương trình."},
  {"id":"BJLJ-55","description":"Chứng nhận ghi nhận sự đồng hành của Little Joy cùng chương trình","section":"GHI NHẬN","category":"GHI NHẬN","phase":2,"phaseText":"SAU CHUYẾN ĐI","tierValues":["✓","✓","✓","✓","✓","✓","✓","✓","✓","✓"],"rawTierValues":"✓×10","delivery":"Sau khi hoàn tất nghĩa vụ đồng hành của chương trình.","condition":null,"page":"4","unresolved":false,"auditNote":"Sau khi hoàn tất nghĩa vụ đồng hành của chương trình."}
];

// Partner page, tier section (UI-012)
export const tierIntro = {
  eyebrow: 'Mức đồng hành Little Joy',
  title: 'Hành trình niềm vui<br><span>bắt đầu.</span>',
  text: 'Hành trình tài trợ linh hoạt với <b>10 cột mốc từ 1.000.000 đến 40.000.000 VNĐ</b>.',
  phases: [
    ['01 / Trước chuyến đi', 'Lan tỏa trên mạng xã hội'],
    ['02 / Chuyến đi · ' + season.trip.replace(/\//g, '.'), 'Để niềm vui đi xa'],
    ['03 / Sau khi đồng hành', 'Ghi nhận và hợp tác dài hạn']
  ]
};

// Higher tiers replace earlier benefits when the offer changes, such as a ticket count increasing.
export const tierReplaced = {};

// Partner page, sponsor panel + contact (UI-013)
export const sponsorIntro = {
  eyebrow: 'Nhà tài trợ',
  title: 'Cùng tạo điều kiện<br><span>cho những giờ ra chơi.</span>',
  text: 'Hỗ trợ hiện kim hoặc nguồn lực thiết thực cho Công viên niềm vui. POET trao đổi từng đề xuất theo nhu cầu điểm trường và khả năng của đơn vị.',
  cash: { title: 'Tài trợ hiện kim', text: 'Góp sức cho dự toán Mùa 6: vật phẩm học tập, đồng phục, góc trò chơi và hoạt động tại trường.', figureLabel: 'Dự toán Mùa 6' },
  kind: { title: 'Tài trợ hiện vật', text: 'Những nhu cầu đang có trong kế hoạch của điểm trường:', items: ['Quạt treo tường', 'Xe đạp', 'Dụng cụ học tập', 'Vở', 'Áo đồng phục', 'Góc trò chơi'] },
  cta: 'Trao đổi cơ hội tài trợ',
  stepsTitle: 'Bắt đầu như thế nào?',
  steps: [
    ['Chia sẻ đề xuất', 'Nguồn lực, ngân sách hoặc ý tưởng của đơn vị.'],
    ['Cùng đối chiếu', 'POET đối chiếu nhu cầu điểm trường, thống nhất phạm vi và cách tiếp nhận.'],
    ['Ghi nhận & tổng kết', 'Thống nhất cách cập nhật, ghi nhận và tổng kết phù hợp.']
  ],
  note: 'Hình thức ghi nhận, quyền lợi và quy trình cụ thể được hai bên xác nhận trước khi thực hiện.'
};
export const contactIntro = {
  eyebrow: 'Liên hệ trực tiếp',
  title: 'Đồng hành <span>cùng POET</span>',
  text: 'Chia sẻ ý tưởng, sản phẩm hoặc cách bạn muốn đồng hành. Ban Đối ngoại sẽ phản hồi và cùng bạn chọn phương án phù hợp.',
  formTitle: 'Gửi lời nhắn kết nối',
  formText: 'Xem lại bản nháp trước khi gửi. POET chỉ nhận khi bạn chủ động gửi email.',
  privacy: 'Thông tin chỉ dùng để soạn email trên máy bạn, không được lưu lại.'
};
// UI-022 (projects): "Chọn cách bạn cùng POET gieo mầm". Individual cards reuse individualWays; business and volunteer cards are below.
export const projectWays = {
  eyebrow: 'Mỗi hành động đều có ý nghĩa',
  // Non-breaking space keeps “cười” from ending up alone on the last line.
  title: 'Cùng POET viết tiếp câu chuyện trao nụ cười',
  business: [
    {icon: 'store', title: 'Thương hiệu đồng hành',
     text: 'Trở thành một “Little Joy” trong chiến dịch Big Joy Little Joy: góp một phần doanh thu sản phẩm để cùng xây Công viên Niềm vui.',
     cta: 'Tìm hiểu Big Joy Little Joy', href: 'dong-hanh/#doanh-nghiep'},
    {icon: 'handshake', title: 'Nhà tài trợ',
     text: 'Hỗ trợ hiện kim hoặc nguồn lực thiết thực cho Công viên Niềm vui. POET trao đổi từng đề xuất theo nhu cầu điểm trường và khả năng của đơn vị.',
     cta: 'Trao đổi cơ hội tài trợ', href: 'dong-hanh/#doanh-nghiep'}
  ],
  volunteer: [
    {icon: 'megaphone', status: 'Hẹn bạn mùa sau', title: 'Tuyển quân Mùa 7',
     text: 'Đơn tuyển tình nguyện viên Mùa 6 đã đóng. Theo dõi Facebook POET để nhận thông tin tuyển quân Mùa 7 sớm nhất nha!',
     cta: 'Theo dõi Facebook POET', href: 'social:facebook'}
  ]
};
// UI-023 (projects): "Một khoảng sân" story. Text is Demi's copy; [brackets] mark the highlighted phrase (rendered as <mark>).
export const projectStory = {
  title: ['Một khoảng sân.', 'Để niềm vui có chỗ lớn lên.'],
  place: `${season.school} · ${season.location}`,
  hero: {id: 'du-an-hero', alt: 'Các em học sinh cười đùa cùng nhau trên sân trường.'},
  heroDone: {id: 'du-an-da-hoan-thanh'},
  steps: [
    {photo: 'story-ngoai-cua-lop', alt: 'Cặp sách và áo các em để ngoài cửa lớp của điểm trường.', crop: 'c0',
     text: 'Ở điểm trường Ea Kiết, ngoài cửa lớp…'},
    {photo: 'story-thiet-bi-hu', alt: 'Bộ thiết bị vui chơi cũ trên khoảng sân đất của điểm trường.', crop: 'c0', hl: 'coral',
     text: '…khoảng sân vẫn [lầy trơn mỗi mùa mưa], những thiết bị vui chơi đã hư hỏng.'},
    {photo: 'cau-truot-mua-6', alt: 'Các em nhỏ cười trong ống chui của cầu trượt.', crop: 'c3', hl: 'yellow', long: true,
     text: 'POET muốn góp tiếp một phần nhỏ vào câu chuyện ấy: [một khoảng sân an toàn hơn], để sau tiếng trống tan tiết, các em được chạy nhảy, được chơi cùng bạn.'},
    {photo: 'story-lon-len', alt: 'Hai em nhỏ chơi cùng nhau giữa giờ ra chơi.', crop: 'c0', hl: 'mint', long: true,
     text: 'Bởi có những điều lớn lên trong giờ học và cũng có những điều [lớn lên khi một đứa trẻ được vui chơi].'}
  ]
};
// UI-024 (projects): detail pages of the two completed Mùa 5 projects. Keyed by the project id; photos are provisional until Demi sends the right ones. Copy is Demi's, unedited.
export const projectDetails = {
  'vet-nut': {
    meta: {place: 'TP. Hồ Chí Minh', date: '16.07.2022'},
    hero: {photo: 'vn-hero', pos: '50% 40%'},
    lead: 'Với sự tham gia của 120 khán giả và 5 nhà tài trợ, chương trình đã thành công lan tỏa thông điệp tích cực về sức khỏe tinh thần đến cộng đồng, đêm nhạc cũng đã tạo nên một sân chơi để các nghệ sĩ trẻ thể hiện đam mê âm nhạc của mình. Ý nghĩa hơn cả, đây còn là hoạt động gây quỹ cho Dự án cải thiện chất lượng học tập tại Trường tiểu học Mỹ Thạnh Bắc (Đức Huệ, Long An).',
    stats: [
      {value: '120', label: 'khán giả', tone: 'coral'},
      {value: '5', label: 'nhà tài trợ', tone: 'yellow'},
      {value: '2 tháng', label: 'chuẩn bị', tone: 'green'},
      {value: '30tr+', label: 'từ nhà hảo tâm', tone: 'blue'}
    ],
    quote: {
      photo: 'vn-quote',
      text: '…dùng âm nhạc để chạm tới đứa trẻ bên trong của mỗi người, đặc biệt là những bạn trẻ ở độ tuổi vừa trưởng thành với nhiều tâm sự khó giãi bày.',
      name: 'Lê Phương Minh',
      role: 'Trưởng Ban tổ chức đêm nhạc, giải thích cho chủ đề “Vết Nứt”'
    },
    steps: [
      {when: '2 tháng chuẩn bị', photo: 'vn-khan-gia',
       text: '“Vết Nứt” là đêm nhạc gây quỹ diễn ra trong khuôn khổ của POET 2022. Sau 2 tháng dày công chuẩn bị, từ khâu liên hệ nhà tài trợ tới thuê địa điểm và lên bài truyền thông, “Vết Nứt” đã thành công diễn ra vào ngày 16/07/2022.'},
      {when: 'Trên sân khấu', photo: 'vn-san-khau',
       text: 'Đêm nhạc có sự xuất hiện của các nghệ sĩ trẻ, với phong cách đa dạng như Nguyên Đán, Helen, Minh Trung, Nhữ Thùy Dương,... Ngoài ra, còn có sự góp mặt của nghệ sĩ Mer, tác giả của bài hát mang giai điệu vui tươi “Giấc mơ rất thơ”.',
       chips: ['Nguyên Đán', 'Helen', 'Minh Trung', 'Nhữ Thùy Dương', 'Mer'], chipIcon: 'music'},
      {when: 'Những ngôi sao giấy', photo: 'vn-ngoi-sao',
       text: 'Cũng trong khuôn khổ của “Vết Nứt”, các bạn khán giả đã cùng nhau tham gia hoạt động xếp sao giấy. Những ngôi sao sau khi xếp xong, sẽ được bỏ ngay ngắn vào trong một hũ thuỷ tinh, và được chuyển đến tận tay các em nhỏ trong chuyến đi cuối của dự án.'},
      {when: 'Về tới điểm trường', photo: '3348058578846830',
       text: 'Toàn bộ lợi nhuận của đêm nhạc cùng với số tiền hơn 30 triệu đồng nhận được từ các nhà hảo tâm đã được dùng vào Dự án cải thiện điều kiện học tập của em ở trường tiểu học Mỹ Thạnh Bắc (Đức Huệ, Long An).'}
    ],
    gallery: ['3348058835513471', '3348058678846820', '3348058328846855', '3348058605513494', '3348057892180232'],
    hideGallery: true, // tạm ẩn phần Khoảnh khắc theo yêu cầu của chị Demi
    next: 'go-ngai'
  },
  'go-ngai': {
    meta: {place: 'Mỹ Thạnh Bắc, Long An', date: '25 – 26.07.2022'},
    tagline: '“Mùa Hè Yêu Thương”',
    hero: {photo: 'mtb-hero', pos: '50% 50%'},
    lead: 'POET đã có cơ hội trao tặng 30 suất đồ dùng học tập, 10 suất học bổng, 5 xe đạp, 3 quạt treo tường và 3 tủ nhôm đựng tài liệu cho 3 lớp học tại điểm trường. Bên cạnh đó, POET còn tổ chức hoạt động vui chơi chạy trạm với chủ đề bảo vệ môi trường nhằm giúp đỡ các em học sinh có thêm những kiến thức bổ ích trong cuộc sống.',
    stats: null,
    steps: [
      {when: '25 – 26.07.2022', photo: 'mtb-1',
       text: 'Từ 25 – 26/07/2022, POET đã thành công tổ chức chặng cuối cùng của Dự án cải thiện điều kiện học tập của em ở trường tiểu học Mỹ Thạnh Bắc (Đức Huệ, Long An), mang tên “Mùa Hè Yêu Thương”.'},
      {when: 'Từ đâu có quỹ', photo: 'mtb-2',
       text: 'Dự án được hiện thực hóa thông qua hai hình thức gây quỹ chính là 1. Dự án Quyên góp – “Thư viện bỏ hoang”, và 2. Đêm nhạc “Vết Nứt”, cùng với hiện kim từ nhà tài trợ chương trình.'},
      {when: 'Cùng thầy cô', photo: 'mtb-3',
       text: 'Bên cạnh đó, những đóng góp thiết thực của tập thể giáo viên tại điểm trường tiểu học Mỹ Thạnh Bắc đã giúp POET 2022 hoàn thành tốt nhất những mục tiêu được đề ra.'},
      {when: 'Quà đến tay các em', photo: 'mtb-4',
       text: 'Các vật phẩm được trao đến cho các em học sinh bao gồm:',
       chips: ['Sách vở và tập trắng', 'Dụng cụ học tập (bút màu, thước kẻ,…)', 'Tủ sách', 'Học bổng và xe đạp dành cho các em có hoàn cảnh đặc biệt khó khăn'], chipIcon: 'check'},
      {when: 'Chạy trạm', photo: 'mtb-5',
       text: 'POET còn tổ chức hoạt động vui chơi chạy trạm với chủ đề bảo vệ môi trường nhằm giúp đỡ các em học sinh có thêm những kiến thức bổ ích trong cuộc sống.'}
    ],
    gallery: ['mtb-g1', 'mtb-g2', 'mtb-g3', 'mtb-g4', 'mtb-g5', 'mtb-g6', 'mtb-g7', 'mtb-g8'],
    next: 'vet-nut'
  }
};
// Partner page, individual tab (UI-008)
export const individualWays = {
  title: 'Góp một phần,<br>theo cách của bạn.',
  open: {
    icon: 'qr-code',
    title: 'Chuyển khoản trực tiếp qua VietQR',
    text: 'Ủng hộ tự nguyện, tuỳ tâm vào số tài khoản thiện nguyện chính thức của CLB.',
    checks: ['Mọi đóng góp đều có sao kê để đối chiếu', 'Quét mã bằng app ngân hàng, không cần tạo tài khoản'],
    cta: 'Nhận mã QR chuyển khoản',
    note: 'Từ 10.000 đ'
  },
  soon: [
    {id:'collection', icon:'shopping-bag', tone:'blue', status:'Đang pre-order', title:'Merch Collection: Hội Chợ Mùi Xuân', text:'Lì xì 39k, lô tô 149k, combo 179k. Sản phẩm gây quỹ của POET.', cta:'Xem bộ sưu tập', href:'hoi-cho-mui-xuan/', image:'merch/combo-lineup-square', imageW:1200, imageH:1200, imageAlt:'Hộp Lô Tô Mùi Xuân đặt trên hàng năm bao lì xì Hội Chợ Mùi Xuân.'}
  ]
};
// Partner page, message wall (UI-009)
export const messageWall = {
  eyebrow: 'Những lời nhắn gửi',
  title: 'Tường lời nhắn yêu thương',
  sub: 'Nơi những câu chuyện được lan toả, niềm vui được sẻ chia.',
  boardSign: 'POET Community',
  writeCta: 'Viết lời nhắn', closeCta: 'Đóng khung viết',
  formTitle: 'Viết lời nhắn lên giấy nhắn POET',
  sendCta: 'Dán lên tường',
  formNote: 'Lời nhắn sẽ được POET xem qua trước khi hiện trên tường. Vui lòng không ghi số điện thoại, địa chỉ cụ thể.',
  searchPlaceholder: 'Tìm theo tên…',
  sortNew: 'Mới nhất', sortAmount: 'Ủng hộ nhiều nhất',
  empty: 'Chưa có lời nhắn công khai. Bạn có thể gửi lời nhắn cùng lượt ủng hộ của mình.',
  noMatch: 'Chưa thấy lời nhắn nào khớp tên này.',
  loadError: 'Chưa tải được tường lời nhắn. Bạn thử lại nhé.',
  soonNote: 'Tính năng gửi lời nhắn tự do sắp mở. Bạn có thể gửi lời nhắn kèm lượt ủng hộ ở mục phía trên nhé.',
  soonLink: 'Tới mục ủng hộ',
  // Order matters: saved notes pick a paper and icon by hash index.
  papers: [['yellow','Giấy vàng'],['mint','Giấy xanh bạc hà'],['peach','Giấy cam đào'],['blue','Giấy xanh dương'],['pink','Giấy hồng']],
  // Hand-drawn Công viên Niềm vui icons, assets/icons/hand-drawn/<id>.webp
  glyphs: [['xe-rua','Xe rùa'],['cap-sach','Cặp sách'],['cau-tuot','Cầu tuột'],['dep-lao','Dép lào']]
};
// Free-form wall notes have no backend yet (UI-009); false removes the composer from the page.
export const WALL_COMPOSER_ENABLED = true;
// Partner page, business tab intro (UI-010)
export const businessIntro = {
  eyebrow: 'Doanh nghiệp cùng POET · Mùa 6',
  title: 'Chiến dịch gây quỹ<br>Big Joy Little Joy',
  text: 'Thương hiệu và doanh nghiệp có thể đồng hành cùng POET theo hai cách: trở thành <b>Thương hiệu đồng hành</b> (Little Joy) góp một phần doanh thu, hoặc <b>Nhà tài trợ</b> cho chương trình.',
  quote: 'Vì POET tin rằng, những niềm vui nhỏ khi được trao đi cùng nhau, sẽ trở thành một niềm vui thật lớn.',
  switchLabel: 'Chọn hình thức:'
};
