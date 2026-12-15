export interface EtiquetteRule {
  id: 'torii' | 'temizuya' | 'worship' | 'photo';
  stepNo: string;
  title_en: string;
  title_jp: string;
  subtitle_en: string;
  subtitle_jp: string;
  steps_en: string[];
  steps_jp: string[];
  speakText: string;
}

export interface TravelPhrase {
  id: string;
  category_en: string;
  category_jp: string;
  english: string;
  japanese: string;
  romaji: string;
  note_en: string;
  note_jp: string;
}

export const ETIQUETTE_RULES: EtiquetteRule[] = [
  {
    id: 'torii',
    stepNo: '01',
    title_en: 'Torii Gate Bowing',
    title_jp: '鳥居での一礼と参道の歩き方',
    subtitle_en: 'Crossing from the everyday world into sacred ground',
    subtitle_jp: '神域への境界を敬意をもってくぐる作法',
    steps_en: [
      'Pause slightly to the side before passing under the Torii gate and offer one light bow toward the main sanctuary.',
      'Walk along the left or right edge of the approach path—avoid the exact center (Seichu), which is reserved for the kami (deities).',
      'When exiting back through the Torii, turn toward the shrine once more and bow in gratitude.',
    ],
    steps_jp: [
      '鳥居をくぐる前に参道の端で立ち止まり、衣服を整えて本殿に向かって軽く一礼します。',
      '参道の中央は「正中（せいちゅう）」と呼ばれ神様の通り道とされるため、左右どちらかの端を歩きます。',
      '参拝を終えて鳥居を出た後も、社殿の方へ振り返って感謝の一礼をすると丁寧です。',
    ],
    speakText: '鳥居の前で一礼します',
  },
  {
    id: 'temizuya',
    stepNo: '02',
    title_en: 'Temizuya Water Purification',
    title_jp: '手水舎（てみずや）での清め方',
    subtitle_en: 'Four-step cleansing ritual using a single scoop of water',
    subtitle_jp: '柄杓一杯の水で心身を清める手順',
    steps_en: [
      'Hold the ladle in your right hand, scoop clean water, and pour a little over your left hand.',
      'Switch the ladle to your left hand and rinse your right hand.',
      'Transfer back to your right hand, cup water into your left palm, and gently rinse your mouth (never touch your lips directly to the ladle).',
      'Rinse your left hand once more, then tilt the ladle vertically so the remaining water cleans the handle before returning it face down.',
    ],
    steps_jp: [
      '右手で柄杓（ひしゃく）を持ち、水をくんでまず左手を清めます。',
      '柄杓を左手に持ち替え、同様に右手を清めます。',
      '再び右手に持ち、左手のひらに水を受けて口をそっとすすぎます（柄杓に直接口はつけません）。',
      'もう一度左手を清めた後、柄杓を縦に立てて残りの水で柄を洗い、元の位置に伏せて戻します。',
    ],
    speakText: '手水舎で手と口を清めます',
  },
  {
    id: 'worship',
    stepNo: '03',
    title_en: 'Shrine Clapping (2-2-1 Ritual)',
    title_jp: '二礼二拍手一礼（にれい・にはくしゅ・いちれい）',
    subtitle_en: 'Standard Shinto sanctuary prayer etiquette',
    subtitle_jp: '神社の拝殿前で行う基本の参拝作法',
    steps_en: [
      'Gently place an offering coin (5-yen coins symbolize good fortune / go-en) into the wooden box; ring the bell if present.',
      'Bow deeply twice at a 90-degree angle (2 bows).',
      'Clap your hands twice at chest level with your right hand slightly lower than your left, then align fingertips and pray silently (2 claps).',
      'Lower your hands and finish with one final deep bow (1 bow).',
    ],
    steps_jp: [
      'お賽銭を静かに入れ（投げずにそっと納めます）、鈴がある場合は軽く鳴らします。',
      '背筋を伸ばし、深いお辞儀を2回行います（二礼）。',
      '胸の前で手を合わせ、右手を少し下にずらして2回拍手し、指先を揃えて感謝や祈りを込めます（二拍手）。',
      '最後に手を下ろしてもう一度深くお辞儀をします（一礼）。※お寺では拍手せず静かに合掌します。',
    ],
    speakText: '二礼、二拍手、一礼',
  },
  {
    id: 'photo',
    stepNo: '04',
    title_en: 'Photography & Sacred Interiors',
    title_jp: '撮影禁止（さつえいきんし）と館内マナー',
    subtitle_en: 'Respecting centuries-old timber halls and sacred icons',
    subtitle_jp: '文化財保護と静かな参拝環境を守るマナー',
    steps_en: [
      'Watch carefully for “撮影禁止” (No Photography) and “フラッシュ禁止” (No Flash) signs—inner Buddha halls, painted screens, and shrine sanctuaries prohibit photos.',
      'Keep tripods and selfie sticks packed away; narrow wooden corridors and historic gardens prohibit them to protect guests and timberwork.',
      'Remove shoes where indicated (“土足厳禁”), place them in the provided bag or rack, and wear clean socks inside castles and tatami halls.',
    ],
    steps_jp: [
      '「撮影禁止」「フラッシュ禁止」の掲示がある本堂内部や御神体・障壁画前ではカメラをしまいましょう。',
      '三脚・一脚・自撮り棒は文化財保護や通行の安全のため、多くの世界遺産で持ち込み・使用が禁止されています。',
      '「土足厳禁」の掲示があるお城や書院では靴を脱ぎ、備え付けの袋や下駄箱を利用して静かに見学します。',
    ],
    speakText: 'ここは撮影禁止です',
  },
];

export const TRAVEL_PHRASES: TravelPhrase[] = [
  {
    id: 'ticket-adult',
    category_en: 'Ticketing',
    category_jp: 'チケット購入',
    english: 'One adult ticket, please.',
    japanese: '大人一枚ください',
    romaji: 'Otona ichimai kudasai',
    note_en: 'Useful at castle keeps, temple gates, and museum gardens.',
    note_jp: '拝観券や入場券の窓口で使える定番フレーズです。',
  },
  {
    id: 'ticket-two',
    category_en: 'Ticketing',
    category_jp: 'チケット購入',
    english: 'Two adult tickets, please.',
    japanese: '大人二枚ください',
    romaji: 'Otona nimai kudasai',
    note_en: 'Swap “nimai” (2) for “sanmai” (3) as needed.',
    note_jp: '2名分購入する際の表現です（3名は「三枚」）。',
  },
  {
    id: 'photo-ok',
    category_en: 'Photography',
    category_jp: '写真撮影',
    english: 'May I take a photo here?',
    japanese: 'ここで写真を撮ってもいいですか？',
    romaji: 'Koko de shashin o totte mo ii desu ka?',
    note_en: 'Always ask politely when unsure near temple interiors or craft shops.',
    note_jp: '撮影可能か迷ったときにスタッフへ丁寧に尋ねる表現です。',
  },
  {
    id: 'nearest-station',
    category_en: 'Transit',
    category_jp: '交通・道案内',
    english: 'Excuse me, where is the nearest station?',
    japanese: 'すみません、最寄り駅はどこですか？',
    romaji: 'Sumimasen, moyori-eki wa doko desu ka?',
    note_en: 'Helpful when transferring between heritage districts and JR lines.',
    note_jp: '観光後に最寄り駅へ向かう際に便利な表現です。',
  },
  {
    id: 'taxi-here',
    category_en: 'Transit',
    category_jp: 'タクシー・移動',
    english: 'Please take me to this place.',
    japanese: 'この場所までお願いします',
    romaji: 'Kono basho made onegaishimasu',
    note_en: 'Pair with your Exported Itinerary card showing the Kanji site name.',
    note_jp: '書き出した旅程サマリーの漢字名を見せながら伝えると確実です。',
  },
  {
    id: 'jr-pass-check',
    category_en: 'Transit',
    category_jp: 'JRパス確認',
    english: 'Can I use the JR Pass on this train/bus?',
    japanese: 'これはJRパスで使えますか？',
    romaji: 'Kore wa JR pasu de tsukaemasu ka?',
    note_en: 'Quick confirmation at station gates or local bus terminals.',
    note_jp: '改札やバス乗り場でJRパス対象か確認するときに使えます。',
  },
  {
    id: 'goshuin',
    category_en: 'Shrines & Temples',
    category_jp: '御朱印',
    english: 'May I receive a temple stamp (Goshuin), please?',
    japanese: '御朱印をお願いします',
    romaji: 'Goshuin o onegaishimasu',
    note_en: 'Present your Goshuincho stamp book open to a blank page with ¥300–¥500.',
    note_jp: '御朱印帳の白紙ページを開いて納経所・授与所で渡します。',
  },
  {
    id: 'thank-you',
    category_en: 'Courtesy',
    category_jp: '挨拶・お礼',
    english: 'Thank you very much.',
    japanese: 'ありがとうございます',
    romaji: 'Arigatou gozaimasu',
    note_en: 'Polite everyday gratitude across shrines, stations, and ryokan.',
    note_jp: '社寺や駅・飲食店などあらゆる場面で使える丁寧なお礼です。',
  },
];
