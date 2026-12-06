export type PilgrimPlace = 'Núi Bà Đen' | 'Chùa Tam Chúc' | 'Chùa Gò Kén' | 'Yên Tử';

export type PilgrimTag = 'Hành hương' | 'Lễ Phật' | 'Cảnh chùa' | 'Ban đêm';

export interface PilgrimPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  place: PilgrimPlace;
  tag: PilgrimTag;
  orientation: 'portrait' | 'landscape';
}

export interface PilgrimVideo {
  id: string;
  src: string;
  poster: string;
  title: string;
  description: string;
  /** Bỏ trống nếu chưa biết địa điểm: video chỉ hiện ở mục Tất cả. */
  place?: PilgrimPlace;
  portrait: boolean;
}

export const PILGRIM_PLACES: ('Tất cả' | PilgrimPlace)[] = [
  'Tất cả',
  'Núi Bà Đen',
  'Chùa Tam Chúc',
  'Chùa Gò Kén',
  'Yên Tử',
];

const base = '/phat-tu-di-chua';

/** Ảnh và video do chính chủ ứng dụng chụp trong các chuyến đi chùa. */
export const PILGRIM_PHOTOS: PilgrimPhoto[] = [
  {
    id: 'pt-01',
    place: 'Yên Tử',
    src: `${base}/p01.jpg`,
    alt: 'Người hành hương dang tay trên bậc đá dài dẫn lên chùa, hai bên là cờ Phật giáo và lan can rồng đá',
    title: 'Bậc đá lên chùa ngày xuân',
    caption: 'Hàng trăm bậc đá, hai bên cờ Phật giáo rợp màu: mỗi bước lên là một bước chậm lại.',
    tag: 'Hành hương',
    orientation: 'portrait',
  },
  {
    id: 'pt-02',
    place: 'Yên Tử',
    src: `${base}/p02.jpg`,
    alt: 'Phật tử mặc áo mưa leo bậc đá dưới băng rôn chào mừng hội xuân Yên Tử',
    title: 'Dưới mưa xuân vẫn lên chùa',
    caption: 'Áo mưa, bước chân đều, ai cũng lặng lẽ cùng nhau đi lên.',
    tag: 'Hành hương',
    orientation: 'portrait',
  },
  {
    id: 'pt-03',
    place: 'Yên Tử',
    src: `${base}/p03.jpg`,
    alt: 'Sân chùa lát gạch đỏ ướt mưa, mái ngói cổ, đèn lồng đỏ và phật tử đang đi lễ',
    title: 'Sân chùa sau cơn mưa',
    caption: 'Hương trầm, đèn lồng đỏ và hoa cúc vàng trước hiên chánh điện.',
    tag: 'Cảnh chùa',
    orientation: 'landscape',
  },
  {
    id: 'pt-04',
    place: 'Yên Tử',
    src: `${base}/p04.jpg`,
    alt: 'Cổng chùa lớn treo biển Hội Xuân Yên Tử 2025, hai bên là câu đối vàng',
    title: 'Cổng vào hội xuân',
    caption: 'Bước qua cổng, tiếng ồn bên ngoài như dịu lại.',
    tag: 'Cảnh chùa',
    orientation: 'portrait',
  },
  {
    id: 'pt-05',
    place: 'Chùa Gò Kén',
    src: `${base}/p05.jpg`,
    alt: 'Một phật tử đứng chắp tay lễ trước tượng Quán Thế Âm bên lư hương và hoa sen',
    title: 'Lễ Phật trước tượng Quán Thế Âm',
    caption: 'Nén hương nhỏ trước tôn tượng lớn: lời nguyện thầm gửi đến Bồ Tát.',
    tag: 'Lễ Phật',
    orientation: 'portrait',
  },
  {
    id: 'pt-06',
    place: 'Chùa Tam Chúc',
    src: `${base}/p06.jpg`,
    alt: 'Mái chùa nhiều tầng cong vút soi bóng bên hồ nước rộng dưới trời xanh',
    title: 'Mái chùa cong bên hồ',
    caption: 'Những tầng mái cong như cánh sen vươn ra mặt nước.',
    tag: 'Cảnh chùa',
    orientation: 'portrait',
  },
  {
    id: 'pt-07',
    place: 'Chùa Tam Chúc',
    src: `${base}/p07.jpg`,
    alt: 'Ngôi chùa lớn nhiều tầng mái đen giữa hồ nước, cờ đỏ và cờ Phật giáo bay trước chùa',
    title: 'Ngôi chùa giữa mặt hồ',
    caption: 'Núi, nước và mái chùa hòa vào nhau thành một bức tranh yên tĩnh.',
    tag: 'Cảnh chùa',
    orientation: 'landscape',
  },
  {
    id: 'pt-08',
    place: 'Chùa Gò Kén',
    src: `${base}/p08.jpg`,
    alt: 'Phật tử chắp tay trước tượng Phật nằm bằng đá trắng và các vị đệ tử quỳ hai bên',
    title: 'Chắp tay trước tượng Phật nằm',
    caption: 'Hình ảnh Đức Phật nhập Niết Bàn nhắc ta nhớ về vô thường.',
    tag: 'Lễ Phật',
    orientation: 'landscape',
  },
  {
    id: 'pt-09',
    place: 'Chùa Gò Kén',
    src: `${base}/p09.jpg`,
    alt: 'Phật tử chắp tay trước bảo tháp nhiều tầng mái cong',
    title: 'Chắp tay trước bảo tháp',
    caption: 'Tháp nhiều tầng vươn lên trời, người đứng dưới chân tháp chỉ cần một nụ cười hiền.',
    tag: 'Lễ Phật',
    orientation: 'portrait',
  },
  {
    id: 'pt-10',
    place: 'Chùa Gò Kén',
    src: `${base}/p10.jpg`,
    alt: 'Tượng Quán Thế Âm trắng đứng trên đài sen và rồng, soi bóng xuống hồ nước',
    title: 'Quán Thế Âm trên đài sen',
    caption: 'Tượng trắng giữa trời xanh, cầu nhỏ dẫn đến chân đài sen.',
    tag: 'Cảnh chùa',
    orientation: 'portrait',
  },
  {
    id: 'pt-11',
    place: 'Chùa Gò Kén',
    src: `${base}/p11.jpg`,
    alt: 'Rồng trắng uốn quanh đài sen dưới tượng Quán Thế Âm nhìn từ một phía khác',
    title: 'Rồng bên đài sen',
    caption: 'Nhìn từ phía khác, từng lớp vảy rồng và cánh sen hiện ra rất tỉ mỉ.',
    tag: 'Cảnh chùa',
    orientation: 'portrait',
  },
  {
    id: 'pt-12',
    place: 'Chùa Gò Kén',
    src: `${base}/p12.jpg`,
    alt: 'Sân chùa có cây xanh, bồn cây cảnh, phật tử ngồi nghỉ và bảo tháp phía xa',
    title: 'Sân chùa buổi trưa',
    caption: 'Bóng cây, cây cảnh và những dải lụa cầu bình an đung đưa trong gió.',
    tag: 'Cảnh chùa',
    orientation: 'portrait',
  },
  {
    id: 'pt-13',
    place: 'Núi Bà Đen',
    src: `${base}/p13.jpg`,
    alt: 'Bậc đá dài đi xuống giữa rừng cây, có lan can xanh và du khách phía dưới',
    title: 'Xuống núi sau buổi lễ',
    caption: 'Đi xuống cũng cần chánh niệm như khi đi lên.',
    tag: 'Hành hương',
    orientation: 'portrait',
  },
  {
    id: 'pt-14',
    place: 'Núi Bà Đen',
    src: `${base}/p14.jpg`,
    alt: 'Nhiều phật tử cùng đi lên các bậc đá giữa rừng cây',
    title: 'Cùng nhau lên núi',
    caption: 'Người đi trước, người đi sau, đường lên chùa chưa bao giờ vắng.',
    tag: 'Hành hương',
    orientation: 'portrait',
  },
  {
    id: 'pt-15',
    place: 'Núi Bà Đen',
    src: `${base}/p15.jpg`,
    alt: 'Ban đêm, tượng lớn trên núi được chiếu sáng phía trên đài hoa sen, vườn hoa nhiều màu phía trước',
    title: 'Đêm bên tượng lớn trên núi',
    caption: 'Vườn hoa rực rỡ dưới chân đài, tượng đứng lặng lẽ giữa trời đêm.',
    tag: 'Ban đêm',
    orientation: 'portrait',
  },
  {
    id: 'pt-16',
    place: 'Núi Bà Đen',
    src: `${base}/p16.jpg`,
    alt: 'Quảng trường ban đêm, đông phật tử hướng về tượng lớn trên đài nhiều tầng sáng đèn',
    title: 'Quảng trường đêm hành lễ',
    caption: 'Hàng trăm người cùng đứng yên, cùng nhìn về một hướng.',
    tag: 'Ban đêm',
    orientation: 'portrait',
  },
  {
    id: 'pt-17',
    place: 'Núi Bà Đen',
    src: `${base}/p17.jpg`,
    alt: 'Quảng trường rộng lát đá dưới chân đài nhiều tầng, tượng Phật Tây Bổ Đà Sơn màu đen cao đứng trên đỉnh, phật tử đi lại giữa trời xanh',
    title: 'Quảng trường dưới chân tượng',
    caption: 'Trời xanh không một gợn mây, người hành hương chậm bước dưới chân đài sen nhiều tầng.',
    tag: 'Cảnh chùa',
    orientation: 'portrait',
  },
  {
    id: 'pt-18',
    place: 'Núi Bà Đen',
    src: `${base}/p18.jpg`,
    alt: 'Một phật tử đứng chắp tay giữa quảng trường, phía sau là tượng Phật Tây Bổ Đà Sơn màu đen cao trên đài nhiều tầng',
    title: 'Chắp tay trước tượng Phật Tây Bổ Đà Sơn',
    caption: 'Một lời nguyện thầm giữa quảng trường rộng, ngước nhìn tôn tượng trên đỉnh núi.',
    tag: 'Lễ Phật',
    orientation: 'portrait',
  },
  {
    id: 'pt-19',
    place: 'Núi Bà Đen',
    src: `${base}/p19.jpg`,
    alt: 'Triền cỏ xanh với luống hoa đỏ và hàng cây cảnh uốn lượn, tượng Phật Tây Bổ Đà Sơn màu đen đứng trên đài phía xa',
    title: 'Vườn hoa dưới chân đài',
    caption: 'Hoa đỏ nở rộ trên triền cỏ, tượng đứng lặng lẽ phía trên.',
    tag: 'Cảnh chùa',
    orientation: 'portrait',
  },
  {
    id: 'pt-20',
    place: 'Núi Bà Đen',
    src: `${base}/p20.jpg`,
    alt: 'Lối đi lát đá giữa những luống hoa vàng và đỏ, cối xay gió phía xa và cánh đồng trải rộng dưới chân núi',
    title: 'Lối hoa nhìn xuống đồng bằng',
    caption: 'Từ lưng chừng núi nhìn xuống, đồng bằng trải rộng dưới mây trắng.',
    tag: 'Hành hương',
    orientation: 'portrait',
  },
  {
    id: 'pt-21',
    place: 'Núi Bà Đen',
    src: `${base}/p21.jpg`,
    alt: 'Khóm hoa đỏ nở sát ống kính, phía trên là tượng Phật Tây Bổ Đà Sơn màu đen đứng trên đài sen nhiều tầng',
    title: 'Hoa đỏ nhìn lên tượng',
    caption: 'Một khóm hoa nhỏ, một tôn tượng lớn: cùng hướng về bầu trời xanh.',
    tag: 'Cảnh chùa',
    orientation: 'portrait',
  },
];

export const PILGRIM_VIDEOS: PilgrimVideo[] = [
  {
    id: 'pv-01',
    src: `${base}/v1.mp4`,
    poster: `${base}/v1-poster.jpg`,
    title: 'Chùa Tam Chúc: hành lang nhìn ra hồ',
    description: 'Đứng trên hành lang mái cong, nhìn mặt hồ rộng và dãy núi xa trong gió chiều.',
    place: 'Chùa Tam Chúc',
    portrait: true,
  },
  {
    id: 'pv-02',
    src: `${base}/v2.mp4`,
    poster: `${base}/v2-poster.jpg`,
    title: 'Chùa Tam Chúc: đường ra ngôi chùa bên hồ',
    description: 'Đi bộ trên lối đá ven hồ, cờ Phật giáo và cờ đỏ bay trước ngôi chùa lớn.',
    place: 'Chùa Tam Chúc',
    portrait: false,
  },
  {
    id: 'pv-03',
    src: `${base}/v3.mp4`,
    poster: `${base}/v3-poster.jpg`,
    title: 'Dãy kinh luân dát vàng',
    description: 'Hành lang gỗ dài với hàng kinh luân (bánh xe pháp). Người đi qua nhẹ tay quay từng chiếc.',
    portrait: true,
  },
  {
    id: 'pv-04',
    src: `${base}/v4.mp4`,
    poster: `${base}/v4-poster.jpg`,
    title: 'Đêm bên tượng Phật Di Lặc',
    description: 'Tượng Phật Di Lặc tươi cười giữa ánh đèn nhiều màu và những vòi nước nhảy múa về đêm.',
    portrait: false,
  },
  {
    id: 'pv-05',
    src: `${base}/v5.mp4`,
    poster: `${base}/v5-poster.jpg`,
    title: 'Quảng trường dưới chân tượng',
    description: 'Đi bộ trên quảng trường rộng, tượng Phật Tây Bổ Đà Sơn hiện dần trên đỉnh đài nhiều tầng.',
    place: 'Núi Bà Đen',
    portrait: true,
  },
  {
    id: 'pv-06',
    src: `${base}/v6.mp4`,
    poster: `${base}/v6-poster.jpg`,
    title: 'Từ quảng trường lên đài sen',
    description: 'Màn sương mát trước đài, rồi tượng Phật Tây Bổ Đà Sơn hiện rõ giữa trời xanh.',
    place: 'Núi Bà Đen',
    portrait: true,
  },
  {
    id: 'pv-07',
    src: `${base}/v7.mp4`,
    poster: `${base}/v7-poster.jpg`,
    title: 'Sương mát bên chân đài',
    description: 'Du khách nghỉ chân trong làn sương mịn, tượng đứng phía sau.',
    place: 'Núi Bà Đen',
    portrait: true,
  },
  {
    id: 'pv-08',
    src: `${base}/v8.mp4`,
    poster: `${base}/v8-poster.jpg`,
    title: 'Trụ nước dưới ô trời',
    description: 'Dòng nước chảy dọc trụ đen giữa không gian ốp gỗ, ánh trời lọt qua ô tròn phía trên.',
    place: 'Núi Bà Đen',
    portrait: true,
  },
  {
    id: 'pv-09',
    src: `${base}/v9.mp4`,
    poster: `${base}/v9-poster.jpg`,
    title: 'Hoa đỏ dưới chân tượng',
    description: 'Những đóa hoa đỏ đung đưa, tượng Phật Tây Bổ Đà Sơn đứng trên nền trời xanh.',
    place: 'Núi Bà Đen',
    portrait: true,
  },
];
