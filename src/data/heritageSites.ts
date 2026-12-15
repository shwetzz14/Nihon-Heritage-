import type { HeritageSite } from '../types/heritage';

export const HERITAGE_SITES: HeritageSite[] = [
  {
    id: 'kyoto-monuments',
    accessionNo: 'PL. I',
    category: 'cultural',
    region: 'kansai',
    inscribedYear: 1994,
    entryFeeJpy: 500,
    isFreeEntry: false,
    imageUrl: '/src/assets/images/hero_kyoto_pavilion_1797269605495.jpg',
    lat: 35.0394,
    lng: 135.7292,
    mapX: 332,
    mapY: 388,
    jrPassCovered: false,
    localFareExtraJpy: 230,
    transit_time_en: '35 min by Kyoto City Bus #205 from JR Kyoto Station',
    transit_time_jp: 'JR京都駅から市バス205系統で約35分（金閣寺道下車）',
    transit_note_en:
      'JR Pass covers the Tokaido Shinkansen to JR Kyoto Station and JR Sagano Line to Emmachi; city buses and subway transfers require a ¥230 flat fare.',
    transit_note_jp:
      '新幹線でJR京都駅、嵯峨野線で円町駅まではJRパス利用可能ですが、社寺へ向かう京都市バス・地下鉄は別途¥230かかります。',
    quiet_hours_en: '06:00 – 08:30 (09:00 at Kinkaku-ji)',
    quiet_hours_jp: '午前6:00〜8:30（金閣寺は9:00開門直後）',
    peak_hours_en: '10:30 – 15:30',
    peak_hours_jp: '午前10:30〜午後3:30',
    photo_tip_en:
      'Arrive right at 09:00 opening for a windless mirror reflection of Kinkaku-ji on Kyoko-chi Pond, or shoot Kiyomizu-dera in soft warm late-afternoon light.',
    photo_tip_jp:
      '金閣寺は午前9時の開門直後が風も穏やかで鏡湖池に映る逆さ金閣を鮮明に撮影できます。清水寺は西日が本堂を染める夕刻が狙い目です。',
    bestSeasonKey: 'autumn',
    seasons: {
      spring: { rating: 5, note_en: 'Weeping sakura & temple gardens in bloom', note_jp: '枝垂れ桜と古刹庭園の華やぎ' },
      summer: { rating: 3, note_en: 'Lush moss gardens; humid midday heat', note_jp: '深緑の苔庭が美しいが日中は蒸し暑い' },
      autumn: { rating: 5, note_en: 'Crimson momiji framing gilded pavilions', note_jp: '紅葉と金閣・清水が織りなす絶景' },
      winter: { rating: 4, note_en: 'Crisp quiet mornings & rare snow dustings', note_jp: '澄んだ静寂と稀に見られる雪化粧' },
    },
    goshuinKanji: '京古都',
    goshuinShape: 'square',
    name_en: 'Historic Monuments of Ancient Kyoto',
    prefecture_en: 'Kyoto & Shiga Prefectures',
    summary_en:
      'Seventeen temples, shrines, and Nijo Castle spanning over a millennium of Japanese wooden architecture and landscape garden artistry.',
    history_en:
      'Founded as Heian-kyo in 794, Kyoto served as Japan’s imperial capital for more than a thousand years. Its seventeen UNESCO component properties—including Kinkaku-ji, Kiyomizu-dera, Ryoan-ji, and Byodo-in—trace the evolution of Zen rock gardens, aristocrat pavilions, and defensive shogunate architecture from the 10th to the 17th centuries.',
    fee_notes_en:
      'Representative fee shown for Kinkaku-ji (¥500). Individual sites across Kyoto range from free shrine precincts to ¥1,300 for Nijo Castle inner palace.',
    nearest_station_en: 'JR Kyoto Station (Shinkansen) / JR Emmachi Station',
    best_season_en: 'Late March – mid-April & mid-November – early December',
    visitor_tips_en: [
      'Arrive at Kiyomizu-dera or Kinkaku-ji right at opening (06:00 / 09:00) to avoid tour bus crowds.',
      'Pair northern temples (Kinkaku-ji, Ryoan-ji, Ninna-ji) along the same Kinukake-no-michi walking corridor.',
      'Use an IC card (Suica / ICOCA) and rail lines rather than city buses during peak autumn foliage weekends.',
    ],
    name_jp: '古都京都の文化財',
    prefecture_jp: '京都府・滋賀県',
    summary_jp:
      '金閣寺や清水寺、二条城など17の社寺・城郭から成り、千年以上にわたる日本の木造建築と庭園芸術の粋を今に伝える文化遺産です。',
    history_jp:
      '794年の平安京遷都以来、千年以上にわたり日本の都として栄えた京都と周辺地域に残る17件の資産で構成されます。平安貴族の浄土庭園から室町時代の枯山水、江戸初期の書院造まで、日本の建築美と庭園文化の変遷を一望できる稀有な遺産群です。',
    fee_notes_jp:
      '目安として鹿苑寺（金閣寺）の参拝料（¥500）を表示しています。各構成資産により無料から¥1,300（二条城・二の丸御殿含む）まで異なります。',
    nearest_station_jp: 'JR京都駅（新幹線）・JR円町駅',
    best_season_jp: '3月下旬〜4月中旬（桜）・11月中旬〜12月上旬（紅葉）',
    visitor_tips_jp: [
      '清水寺は早朝6時開門、金閣寺は9時開門直後の訪問が静かで写真撮影にも最適です。',
      '金閣寺・龍安寺・仁和寺は「きぬかけの路」で結ばれており、半日で効率よく巡れます。',
      '紅葉・桜の最盛期は道路が渋滞しやすいため、地下鉄や嵐電・京阪電車を組み合わせた移動が安心です。',
    ],
  },
  {
    id: 'mount-fuji',
    accessionNo: 'PL. II',
    category: 'cultural',
    region: 'chubu',
    inscribedYear: 2013,
    entryFeeJpy: 0,
    isFreeEntry: true,
    imageUrl: '/src/assets/images/site_mt_fuji_1797269613450.jpg',
    lat: 35.3606,
    lng: 138.7274,
    mapX: 432,
    mapY: 376,
    jrPassCovered: false,
    localFareExtraJpy: 1170,
    transit_time_en: '55 min by Fujikyuko Line from JR Otsuki Station to Kawaguchiko',
    transit_time_jp: 'JR大月駅から富士急行線で約55分（河口湖駅下車）',
    transit_note_en:
      'JR Pass covers Tokyo/Shinjuku to JR Otsuki Station; the private Fujikyuko Line onward to Kawaguchiko costs ¥1,170 one-way (plus limited express surcharge on Fuji Excursion).',
    transit_note_jp:
      '新宿からJR大月駅まではJRパス利用可ですが、大月〜河口湖間の富士急行線（私鉄）は別途片道¥1,170が必要です。',
    quiet_hours_en: '06:00 – 08:30',
    quiet_hours_jp: '午前6:00〜8:30',
    peak_hours_en: '10:30 – 15:00',
    peak_hours_jp: '午前10:30〜午後3:00',
    photo_tip_en:
      'Shoot at sunrise from the northern shore of Lake Kawaguchi (Oishi Park or Nagasaki Park) before morning thermal clouds gather around the summit.',
    photo_tip_jp:
      '山頂に雲が湧きやすい昼前を避け、夜明け直後に河口湖北岸（大石公園・長崎公園付近）から撮影すると澄んだ逆さ富士を狙えます。',
    bestSeasonKey: 'winter',
    seasons: {
      spring: { rating: 4, note_en: 'Snow-capped cone behind lakeside sakura', note_jp: '桜越しに望む残雪の富士山' },
      summer: { rating: 4, note_en: 'Official summit climbing season (Jul–Sep)', note_jp: '山開き・富士登山の公式シーズン' },
      autumn: { rating: 4, note_en: 'First snowfall meets Kawaguchiko maples', note_jp: '初冠雪と河口湖のもみじ回廊' },
      winter: { rating: 5, note_en: 'Crystal-clear skies & classic deep snow cap', note_jp: '空気が澄み渡る最も鮮明な冠雪富士' },
    },
    goshuinKanji: '冨士山',
    goshuinShape: 'octagonal',
    name_en: 'Fujisan, Sacred Place and Source of Artistic Inspiration',
    prefecture_en: 'Yamanashi & Shizuoka Prefectures',
    summary_en:
      'Japan’s iconic 3,776-meter stratovolcano revered as a Shinto deity and immortalized in ukiyo-e woodblock prints and classical poetry.',
    history_en:
      'Inscribed as a Cultural rather than Natural site, Fujisan encompasses 25 component locations including the Five Lakes, Sengen shrines, lava tree molds, and pilgrimage trails. For centuries, mountain ascetics and Edo-period pilgrims climbed its slopes, while artists like Hokusai and Hiroshige turned its symmetrical cone into a global artistic motif.',
    fee_notes_en:
      'Viewing viewpoints, Sengen shrines, and Lake Kawaguchi shores are free year-round. Note: Summer summit climbing trails (July–early September) require a separate ¥4,000 trail conservation & reservation fee.',
    nearest_station_en: 'JR Otsuki Station -> Kawaguchiko Station (Fujikyuko Line)',
    best_season_en: 'December – February (crisp clear views) & July – early September (climbing)',
    visitor_tips_en: [
      'Winter mornings between 06:30 and 09:00 offer the highest probability of cloud-free visibility.',
      'Visit Kitaguchi Hongu Fuji Sengen Shrine to walk the cedar-lined historic pilgrim trailhead for free.',
      'Check live visibility webcams from Kawaguchiko before committing to a day trip from Tokyo.',
    ],
    name_jp: '富士山—信仰の対象と芸術の源泉',
    prefecture_jp: '山梨県・静岡県',
    summary_jp:
      '標高3,776mの端正な独立峰。古くから山岳信仰の対象として崇められ、浮世絵や和歌など日本の芸術文化に深い影響を与えてきました。',
    history_jp:
      '自然遺産ではなく「文化遺産」として登録されており、富士五湖や浅間神社、忍野八海、白糸ノ滝など25の構成資産を含みます。平安期からの修験道や江戸時代の富士講による登拝文化、葛飾北斎らの浮世絵に描かれた芸術的価値が高く評価されています。',
    fee_notes_jp:
      '河口湖畔や浅間神社などの参拝・眺望スポットは入場無料です。※7月〜9月上旬の夏山登山（吉田ルート等）を行う場合は、別途通行料（¥4,000・事前予約制）が必要です。',
    nearest_station_jp: 'JR大月駅 → 富士急行線 河口湖駅',
    best_season_jp: '12月〜2月（空気が澄み冠雪が美しい）・7月〜9月上旬（登山期）',
    visitor_tips_jp: [
      '冬場の午前6時半〜9時頃は雲がかかりにくく、湖面に映る「逆さ富士」に出会える確率が高まります。',
      '北口本宮冨士浅間神社では、樹齢数百年の杉並木と歴史ある登山道の起点（吉田口）を無料で散策できます。',
      '東京から日帰りする場合は、出発前に河口湖のライブカメラで山頂の見え方を確認しておくと確実です。',
    ],
  },
  {
    id: 'himeji-castle',
    accessionNo: 'PL. III',
    category: 'cultural',
    region: 'kansai',
    inscribedYear: 1993,
    entryFeeJpy: 1000,
    isFreeEntry: false,
    imageUrl: '/src/assets/images/site_himeji_castle_1797269610218.jpg',
    lat: 34.8394,
    lng: 134.6939,
    mapX: 294,
    mapY: 394,
    jrPassCovered: true,
    localFareExtraJpy: 0,
    transit_time_en: '15 min straight walk north from JR Himeji Station (Shinkansen)',
    transit_time_jp: 'JR姫路駅（新幹線・在来線）北口から大手前通りを徒歩約15分',
    transit_note_en:
      'Fully covered by JR Pass via Sanyo Shinkansen (Hikari / Sakura) or JR Special Rapid directly to JR Himeji Station; the castle rises in clear sight at the end of Otemae Street.',
    transit_note_jp:
      '山陽新幹線（ひかり・さくら）およびJR新快速でJR姫路駅まで直結し、駅から徒歩圏内のため追加交通費なしでアクセスできます。',
    quiet_hours_en: '08:45 – 10:00 & 15:30 – 16:30',
    quiet_hours_jp: '午前8:45〜10:00・午後3:30〜4:30',
    peak_hours_en: '11:00 – 14:30',
    peak_hours_jp: '午前11:00〜午後2:30',
    photo_tip_en:
      'Golden Hour morning light from Sannomaru Plaza illuminates the white shikkui plaster keep crisply, while Nishinomaru Garden frames the keep through weeping cherry branches.',
    photo_tip_jp:
      '午前中の順光で三の丸広場から見上げると白漆喰の城壁が際立ちます。西の丸庭園からは枝垂れ桜越しに大天守を収める構図が定番です。',
    bestSeasonKey: 'spring',
    seasons: {
      spring: { rating: 5, note_en: '1,000 cherry trees framing the white keep', note_jp: '千本の桜と白鷺城が織りなす春の名景' },
      summer: { rating: 3, note_en: 'Bright blue skies; warm climb inside keep', note_jp: '青空に白壁が映えるが天守内は暑い' },
      autumn: { rating: 4, note_en: 'Crisp skies & crimson Koko-en gardens', note_jp: '好古園の紅葉と澄んだ秋空' },
      winter: { rating: 4, note_en: 'Minimal queues & stark sculptural walls', note_jp: '混雑が少なく端正な城壁をじっくり鑑賞' },
    },
    goshuinKanji: '白鷺城',
    goshuinShape: 'square',
    name_en: 'Himeji-jo (White Heron Castle)',
    prefecture_en: 'Hyogo Prefecture',
    summary_en:
      'Japan’s finest surviving feudal wooden castle complex, celebrated for its luminous white plaster walls and labyrinthine defensive design.',
    history_en:
      'Completed in its present form by Ikeda Terumasa between 1601 and 1609, Himeji-jo miraculously survived both the Meiji-era castle demolitions and World War II bombings. Comprising 83 timber buildings linked by winding baileys and concealed defense chutes, it became one of Japan’s first two UNESCO World Heritage sites in 1993.',
    fee_notes_en:
      'Standard adult castle admission is ¥1,000 (combination ticket with adjacent Koko-en Garden is ¥1,050, offering exceptional value).',
    nearest_station_en: 'JR Himeji Station (Sanyo Shinkansen)',
    best_season_en: 'Late March – early April (cherry blossoms) & October – November',
    visitor_tips_en: [
      'Purchase the ¥1,050 combined ticket to include the nine serene Edo-style gardens of Koko-en next door.',
      'Wear easy-to-remove socks and shoes; visitors remove footwear before ascending the steep six-story wooden main keep.',
      'Morning light illuminates the white shikkui plaster facade most cleanly from the Sannomaru Plaza.',
    ],
    name_jp: '姫路城',
    prefecture_jp: '兵庫県',
    summary_jp:
      '白鷺が羽を広げたような優美な姿から「白鷺城」とも呼ばれ、江戸初期の木造天守群と高度な防御構造をほぼ完全な形で残す名城です。',
    history_jp:
      '1601年から1609年にかけて池田輝政により現在の大天守を含む大規模な城郭が完成しました。明治期の廃城令や第二次世界大戦の空襲を奇跡的に免れ、国宝8棟を含む83の建造物が現存しています。1993年、法隆寺とともに日本初の世界文化遺産に登録されました。',
    fee_notes_jp:
      '大人入場料は¥1,000です。隣接する日本庭園「好古園」との共通券は¥1,050と大変お得です。',
    nearest_station_jp: 'JR姫路駅（山陽新幹線・JR神戸線）',
    best_season_jp: '3月下旬〜4月上旬（桜）・10月〜11月（爽やかな晴天）',
    visitor_tips_jp: [
      '天守閣と隣接する好古園の共通券（¥1,050）を選ぶと、わずか¥50差で美しい池泉回遊式庭園も楽しめます。',
      '大天守内部は土足禁止で急な木造階段を上るため、脱ぎ履きしやすい靴と滑りにくい靴下がおすすめです。',
      '三の丸広場からは午前中の順光で白漆喰の美しい城壁をくっきり撮影できます。',
    ],
  },
  {
    id: 'itsukushima-shrine',
    accessionNo: 'PL. IV',
    category: 'cultural',
    region: 'chugoku',
    inscribedYear: 1996,
    entryFeeJpy: 300,
    isFreeEntry: false,
    imageUrl: '/src/assets/images/site_itsukushima_torii_1797269611537.jpg',
    lat: 34.296,
    lng: 132.3198,
    mapX: 214,
    mapY: 416,
    jrPassCovered: true,
    localFareExtraJpy: 100,
    transit_time_en: '10 min JR West Miyajima Ferry + 12 min seaside walk',
    transit_time_jp: 'JR宮島口駅から徒歩5分 → JR西日本宮島フェリー10分 → 徒歩12分',
    transit_note_en:
      'JR Pass covers both the JR Sanyo Line to Miyajimaguchi and the JR West Miyajima Ferry! Only the ¥100 Miyajima municipal visitor tax is payable at the pier.',
    transit_note_jp:
      'JR山陽本線および「JR西日本宮島フェリー」はJRパスでそのまま乗船できます。桟橋で宮島訪問税（¥100）のみ別途納付します。',
    quiet_hours_en: '06:30 – 08:30 & 17:30 – 19:30',
    quiet_hours_jp: '午前6:30〜8:30・午後5:30〜7:30',
    peak_hours_en: '11:00 – 15:30',
    peak_hours_jp: '午前11:00〜午後3:30',
    photo_tip_en:
      'Catch golden hour sunset from Mikasa-hama Beach at high tide when the vermilion O-Torii glows against indigo Seto Inland Sea silhouettes.',
    photo_tip_jp:
      '満潮と夕暮れが重なる時間帯に御笠浜から望むと、朱塗りの大鳥居が夕陽と瀬戸内の藍色に浮かび上がる幻想的な一枚が撮れます。',
    bestSeasonKey: 'autumn',
    seasons: {
      spring: { rating: 4, note_en: 'Sakura along the waterfront & calm tides', note_jp: '海辺の桜と穏やかな瀬戸内の春潮' },
      summer: { rating: 4, note_en: 'Deep emerald Mt. Misen backdrop & breezes', note_jp: '弥山の深緑と爽やかな海風' },
      autumn: { rating: 5, note_en: 'Momijidani Park blazing crimson maples', note_jp: '紅葉谷公園の真っ赤な楓と朱色の社殿' },
      winter: { rating: 4, note_en: 'Clear crisp reflections & seasonal oysters', note_jp: '澄んだ水面と旬の宮島牡蠣を満喫' },
    },
    goshuinKanji: '厳島社',
    goshuinShape: 'oval',
    name_en: 'Itsukushima Shinto Shrine',
    prefecture_en: 'Hiroshima Prefecture',
    summary_en:
      'A vermilion Heian-period shrine complex built on piers over tidal waters on Miyajima Island, fronted by Japan’s most celebrated floating torii.',
    history_en:
      'Established in the 6th century and expanded to its current palace-style splendor by warlord Taira no Kiyomori in 1168, Itsukushima Shrine was constructed above the sea so pilgrims would not disturb the sacred soil of Mount Misen. Its architecture harmonizes lacquered pavilions directly with the twice-daily rhythm of the Seto Inland Sea tides.',
    fee_notes_en:
      'Shrine corridor admission is ¥300 for adults (¥500 combined with the Treasure Hall). Ferry from Miyajimaguchi is ¥200 each way (covered by JR Pass) plus ¥100 island visitor tax.',
    nearest_station_en: 'JR Miyajimaguchi Station (JR West Ferry Pier)',
    best_season_en: 'October – November (Momijidani autumn maples) & April – May',
    visitor_tips_en: [
      'Check the Miyajima tide table in advance: high tide floats the torii, while low tide lets you walk right up to its camphor-wood pillars.',
      'Stay until sunset or overnight on the island after day-trippers depart to see the illuminated shrine in silence.',
      'Keep paper maps and food tucked away—Miyajima’s free-roaming deer are curious and bold.',
    ],
    name_jp: '厳島神社',
    prefecture_jp: '広島県',
    summary_jp:
      '海上に朱塗りの社殿と大鳥居を配し、背後の弥山原始林と瀬戸内海の潮の満ち引きが一体となった平安時代の寝殿造建築です。',
    history_jp:
      '推古天皇の時代（593年）の創建と伝えられ、1168年に平清盛によって現在の壮麗な海上社殿が造営されました。島そのものを御神体として敬う信仰から陸地を避けて潮間帯に建てられており、満潮時には海に浮かぶ竜宮のような景観を生み出します。',
    fee_notes_jp:
      '昇殿料は大人¥300（宝物館との共通券は¥500）です。JR西日本宮島フェリーはJRパス対象ですが、宮島訪問税（¥100）が別途かかります。',
    nearest_station_jp: 'JR宮島口駅（JR西日本宮島フェリー乗り場）',
    best_season_jp: '10月下旬〜11月下旬（紅葉谷公園の紅葉）・4月〜5月',
    visitor_tips_jp: [
      '事前に宮島の潮見表を確認すると、海に浮かぶ大鳥居（満潮）と足元まで歩ける姿（干潮）の両方を計画的に見られます。',
      '夕方以降は日帰り客が減り、ライトアップされた大鳥居と社殿を静かに鑑賞できます。',
      '島内の鹿は紙や食べ物に近づくことがあるため、パンフレットや軽食はバッグにしまっておきましょう。',
    ],
  },
  {
    id: 'shirakawa-go',
    accessionNo: 'PL. V',
    category: 'cultural',
    region: 'chubu',
    inscribedYear: 1995,
    entryFeeJpy: 0,
    isFreeEntry: true,
    imageUrl: '/src/assets/images/site_shirakawago_village_1797269609441.jpg',
    lat: 36.2578,
    lng: 136.9061,
    mapX: 374,
    mapY: 342,
    jrPassCovered: false,
    localFareExtraJpy: 2600,
    transit_time_en: '50 min Nohi Highway Bus from JR Takayama Station (reservation required)',
    transit_time_jp: 'JR高山駅から濃飛高速バスで約50分（要事前予約）',
    transit_note_en:
      'JR Pass covers the JR Hida Limited Express to Takayama or Hokuriku Shinkansen to Kanazawa; onward mountain highway buses to Shirakawa-go are not covered (~¥2,600 one-way).',
    transit_note_jp:
      'JR高山駅またはJR金沢駅まではJRパス利用可ですが、白川郷行きの高速バス（濃飛・北鉄バス）は対象外のため片道約¥2,600かかります。',
    quiet_hours_en: '07:30 – 09:30 & 16:00 – 17:30',
    quiet_hours_jp: '午前7:30〜9:30・午後4:00〜5:30',
    peak_hours_en: '11:00 – 15:00',
    peak_hours_jp: '午前11:00〜午後3:00',
    photo_tip_en:
      'Climb to Shiroyama Tenshukaku Observatory between 08:30 and 10:00 for clean directional morning light across the thatched roofs and mountain mist.',
    photo_tip_jp:
      '午前8時半〜10時頃に城山天守閣展望台へ上がると、朝霧と斜光に照らされた荻町合掌造り集落の全景を美しく撮影できます。',
    bestSeasonKey: 'winter',
    seasons: {
      spring: { rating: 4, note_en: 'Late April blossoms & flooded mirror paddies', note_jp: '遅咲きの桜と水鏡になる初夏の水田' },
      summer: { rating: 4, note_en: 'Emerald terraced rice fields & alpine breezes', note_jp: '青々とした田園風景と爽やかな山風' },
      autumn: { rating: 4, note_en: 'Golden harvest & crimson mountain valley', note_jp: '黄金色の稲穂と色づく飛騨の山々' },
      winter: { rating: 5, note_en: 'Iconic deep snow blankets & glowing windows', note_jp: '豪雪に包まれる幻想的な合掌造り集落' },
    },
    goshuinKanji: '白川郷',
    goshuinShape: 'square',
    name_en: 'Historic Villages of Shirakawa-go and Gokayama',
    prefecture_en: 'Gifu & Toyama Prefectures',
    summary_en:
      'Remote mountain hamlets renowned for steep thatched-roof gassho-zukuri farmhouses engineered to withstand heavy alpine snowfall.',
    history_en:
      'Set along the Shogawa River valley, the villages of Ogimachi, Ainokura, and Suganuma preserve an extraordinary architectural tradition shaped by extreme winter snow and Edo-period silkworm cultivation. Built without nails using bent timber joinery and bound straw ropes, the steep 60-degree roofs resemble hands pressed together in prayer (gassho).',
    fee_notes_en:
      'Walking through the historic village lanes and Shiroyama Viewpoint is free. Optional entry to preserved farmhouse interiors such as Wada House is ¥400.',
    nearest_station_en: 'JR Takayama Station or JR Kanazawa Station (Highway Bus)',
    best_season_en: 'January – February (snowscape) & May / October (green paddies & autumn peaks)',
    visitor_tips_en: [
      'Reserve Nohi or Hokutetsu highway bus seats online in advance—most routes require seat reservations.',
      'Walk up to the Shiroyama Observatory in the morning for the clearest panoramic photograph of Ogimachi Village.',
      'Remember Shirakawa-go is a living community; stay on public lanes and respect private gardens and doorways.',
    ],
    name_jp: '白川郷・五箇山の合掌造り集落',
    prefecture_jp: '岐阜県・富山県',
    summary_jp:
      '豪雪地帯の厳しい自然と共存する知恵から生まれた急勾配の茅葺き屋根「合掌造り」民家が、今も人々の暮らしとともに残る山村集落です。',
    history_jp:
      '庄川流域の険しい山間に位置する荻町・相倉・菅沼の三集落から成ります。釘を使わずに木材と縄で組み上げられた約60度の急勾配の屋根は、豪雪を落としやすくすると同時に、広い屋根裏で養蚕や煙硝づくりを行うための独自の構造として発展しました。',
    fee_notes_jp:
      '集落内の散策および城山天守閣展望台からの眺望は入場無料です。和田家などの国指定重要文化財民家の内部見学は別途¥400程度かかります。',
    nearest_station_jp: 'JR高山駅 または JR金沢駅（高速バス連絡）',
    best_season_jp: '1月〜2月（雪景色）・5月（水田に映る集落）・10月下旬（紅葉）',
    visitor_tips_jp: [
      '高山・金沢方面からの高速バスは予約制の便が多いため、事前予約をしておくと安心です。',
      '城山展望台へは午前中に上がると逆光になりにくく、合掌造り集落全体をはっきり望めます。',
      '現在も住民の方々が暮らす生活の場ですので、私有地への立ち入りやゴミの持ち帰りに配慮しましょう。',
    ],
  },
  {
    id: 'yakushima',
    accessionNo: 'PL. VI',
    category: 'natural',
    region: 'kyushu',
    inscribedYear: 1993,
    entryFeeJpy: 0,
    isFreeEntry: true,
    imageUrl: '/src/assets/images/site_yakushima_cedars_1797269612458.jpg',
    lat: 30.3446,
    lng: 130.5112,
    mapX: 158,
    mapY: 548,
    jrPassCovered: false,
    localFareExtraJpy: 12100,
    transit_time_en: '2h 30m Toppy High-Speed Ferry from Kagoshima Port (15 min bus from JR Kagoshima-Chuo)',
    transit_time_jp: 'JR鹿児島中央駅から鹿児島港へ15分 → 高速船トッピーで約2時間30分',
    transit_note_en:
      'JR Pass covers the Kyushu Shinkansen to JR Kagoshima-Chuo; the Toppy Jetfoil ferry (~¥12,100 one-way) and island buses are operated separately.',
    transit_note_jp:
      '九州新幹線でJR鹿児島中央駅まではJRパス利用可ですが、鹿児島港からの高速船トッピー（片道約¥12,100）および島内バスは別料金です。',
    quiet_hours_en: '06:30 – 08:30 (early trailhead entry)',
    quiet_hours_jp: '午前6:30〜8:30（早朝入山）',
    peak_hours_en: '10:00 – 14:00',
    peak_hours_jp: '午前10:00〜午後2:00',
    photo_tip_en:
      'Enter Shiratani Unsuikyo right after a light rain around 08:00 when low mist drifts between ancient mossy Yakusugi trunks and shafts of sun pierce the canopy.',
    photo_tip_jp:
      '雨上がりの午前8時頃に白谷雲水峡へ入ると、潤った深緑の苔と霧の間から差し込む柔らかな木漏れ日を捉えられます。',
    bestSeasonKey: 'summer',
    seasons: {
      spring: { rating: 5, note_en: 'Fresh cedar shoots & mountain rhododendrons', note_jp: '芽吹きの新緑とヤクシマシャクナゲ' },
      summer: { rating: 5, note_en: 'Peak lush emerald moss & crystal streams', note_jp: '最も濃密な苔むす森と清冽な渓流' },
      autumn: { rating: 4, note_en: 'Drier hiking skies & crisp ridge views', note_jp: '比較的晴れが多く快適なトレッキング期' },
      winter: { rating: 3, note_en: 'Snow-dusted high peaks; mild coast', note_jp: '山頂部は冠雪するが沿岸部は穏やか' },
    },
    goshuinKanji: '屋久島',
    goshuinShape: 'octagonal',
    name_en: 'Yakushima',
    prefecture_en: 'Kagoshima Prefecture',
    summary_en:
      'A subtropical granite island crowned by mist-veiled peaks and ancient Yakusugi cedar forests over a thousand years old.',
    history_en:
      'Inscribed in 1993 as one of Japan’s first Natural World Heritage sites, Yakushima compresses the entire botanical range of the Japanese archipelago onto a single mountainous island—from coastal coral reefs to alpine bamboo meadows at 1,936 meters. Its granite ravines shelter giant Japanese cedars (Cryptomeria japonica), including the revered Jomon Sugi.',
    fee_notes_en:
      'No mandatory entrance fee for the UNESCO reserve. Visitors are kindly invited to contribute a voluntary ¥500–¥1,000 forest conservation cooperation fee at Shiratani Unsuikyo or Arakawa trailheads.',
    nearest_station_en: 'JR Kagoshima-Chuo Station (Kyushu Shinkansen) -> Toppy Ferry',
    best_season_en: 'April – May (fresh moss & flowers) & October – November (drier hiking days)',
    visitor_tips_en: [
      'Pack full waterproof rain gear regardless of the forecast; Yakushima receives some of the highest rainfall on Earth.',
      'For a scenic half-day hike without the 10-hour Jomon Sugi trek, choose Shiratani Unsuikyo’s Taiko-iwa moss forest loop.',
      'Rent a compact car or verify infrequent island bus timetables before setting out on mountain trails.',
    ],
    name_jp: '屋久島',
    prefecture_jp: '鹿児島県',
    summary_jp:
      '樹齢千年を超える屋久杉の原生林と、亜熱帯から亜寒帯まで垂直に変化する豊かな生態系を擁する「洋上のアルプス」です。',
    history_jp:
      '1993年に白神山地とともに日本初の世界自然遺産に登録されました。九州最高峰の宮之浦岳（1,936m）をはじめ急峻な花崗岩の山々がそびえ、膨大な降水量によって育まれた苔むす森と、縄文杉に代表される長寿の屋久杉群が世界的に高く評価されています。',
    fee_notes_jp:
      '世界自然遺産区域そのものは入場無料です。白谷雲水峡や荒川登山口では、森林環境保全のための任意協力金（¥500〜¥1,000）をお願いしています。',
    nearest_station_jp: 'JR鹿児島中央駅（九州新幹線）→ 鹿児島港・高速船',
    best_season_jp: '4月〜5月（新緑と花）・10月〜11月（比較的晴れが多く歩きやすい）',
    visitor_tips_jp: [
      '「ひと月に35日雨が降る」と言われる多雨地域のため、予報が晴れでも上下セパレートのレインウェアと防水トレッキングシューズが必須です。',
      '往復約10時間の縄文杉コースが難しい場合は、苔むす森を楽しめる白谷雲水峡（3〜4時間）が最適です。',
      '島内バスは本数が限られるため、複数のスポットを巡るならレンタカーの利用が便利です。',
    ],
  },
  {
    id: 'hiroshima-peace-memorial',
    accessionNo: 'PL. VII',
    category: 'cultural',
    region: 'chugoku',
    inscribedYear: 1996,
    entryFeeJpy: 0,
    isFreeEntry: true,
    imageUrl: '/src/assets/images/site_hiroshima_dome_1797318805170.jpg',
    plateVariant: 'hiroshima',
    lat: 34.3955,
    lng: 132.4536,
    mapX: 230,
    mapY: 398,
    jrPassCovered: true,
    localFareExtraJpy: 0,
    transit_time_en: '15 min by JR Meipuru-pu Sightseeing Bus (covered by JR Pass) from JR Hiroshima Station',
    transit_time_jp: 'JR広島駅からJRめいぷる〜ぷバス約15分（JRパス利用可）または路面電車15分',
    transit_note_en:
      'JR Pass covers the Sanyo Shinkansen to JR Hiroshima Station AND the JR Chugoku "Meipuru-pu" loop bus straight to the Peace Park stop. Optional streetcar is ¥220.',
    transit_note_jp:
      '山陽新幹線でJR広島駅まで直結し、駅発のJR観光ループバス「めいぷる〜ぷ」もJRパスで乗車可能です（路面電車利用時は¥220）。',
    quiet_hours_en: '07:00 – 09:00 & 18:00 – 20:30',
    quiet_hours_jp: '午前7:00〜9:00・午後6:00〜8:30',
    peak_hours_en: '10:30 – 15:30',
    peak_hours_jp: '午前10:30〜午後3:30',
    photo_tip_en:
      'Blue hour just after sunset from Motoyasu Bridge captures the softly illuminated Genbaku Dome mirrored in calm river water with serene dignity.',
    photo_tip_jp:
      '日没直後のブルーアワーに元安橋のたもとから撮影すると、穏やかな川面に映るライトアップされたドームの静謐な佇まいを収められます。',
    bestSeasonKey: 'spring',
    seasons: {
      spring: { rating: 5, note_en: 'Peace Park cherry trees line Motoyasu River', note_jp: '元安川沿いに咲く平和記念公園の桜並木' },
      summer: { rating: 4, note_en: 'Solemn Aug 6 Peace Memorial & lantern floating', note_jp: '8月6日の平和記念式典と灯籠流し' },
      autumn: { rating: 4, note_en: 'Pleasant mild weather & crisp dusk reflections', note_jp: '穏やかな気候と夕暮れの川面リフレクション' },
      winter: { rating: 4, note_en: 'Quiet contemplative atmosphere year-round', note_jp: '静謐な雰囲気の中でじっくり見学可能' },
    },
    goshuinKanji: '平和祈',
    goshuinShape: 'oval',
    name_en: 'Hiroshima Peace Memorial (Genbaku Dome)',
    prefecture_en: 'Hiroshima Prefecture',
    summary_en:
      'The preserved skeletal dome of the former Prefectural Industrial Promotion Hall, standing as a solemn global monument for nuclear abolition and peace.',
    history_en:
      'Designed by Czech architect Jan Letzel and completed in 1915, this brick-and-steel pavilion stood just 160 meters from the hypocenter of the August 6, 1945 atomic bombing. Preserved exactly as it survived the blast, it anchors Kenzo Tange’s Peace Memorial Park as a stark witness to human devastation and an enduring call for peace.',
    fee_notes_en:
      'Viewing the Atomic Bomb Dome and walking throughout Peace Memorial Park is free 24 hours a day. The nearby Peace Memorial Museum is ¥200.',
    nearest_station_en: 'JR Hiroshima Station (Sanyo Shinkansen)',
    best_season_en: 'Year-round (especially April riverside blossoms & October–November)',
    visitor_tips_en: [
      'Walk the full north-south visual axis designed by Kenzo Tange from the Dome through the Cenotaph to the Peace Memorial Museum.',
      'Pre-book an online entry slot for the Peace Memorial Museum to minimize wait times during spring and autumn.',
      'Visit at dusk when gentle architectural lighting reflects the Dome across the Motoyasu River.',
    ],
    name_jp: '原爆ドーム（広島平和記念碑）',
    prefecture_jp: '広島県',
    summary_jp:
      '1945年の原子爆弾投下の惨禍を今に伝え、核兵器廃絶と恒久平和を世界へ訴え続ける人類史の証人たる負の世界遺産です。',
    history_jp:
      'チェコ人建築家ヤン・レツル氏の設計により1915年に「広島県物産陳列館」として竣工しました。1945年8月6日、爆心地からわずか約160mの至近距離で被爆しながらも中心部の壁と鉄骨ドームがかろうじて残り、被爆当時の姿を留めたまま保存され1996年に世界遺産に登録されました。',
    fee_notes_jp:
      '原爆ドームの外観見学および平和記念公園の散策は終日無料です。隣接する広島平和記念資料館の観覧料は大人¥200です。',
    nearest_station_jp: 'JR広島駅（山陽新幹線・めいぷる〜ぷ連絡）',
    best_season_jp: '通年（春は元安川沿いの桜、秋は穏やかな気候で見学しやすい）',
    visitor_tips_jp: [
      '丹下健三氏設計の「平和の軸線」に沿って、原爆ドーム・原爆死没者慰霊碑・平和記念資料館を一直線に歩くと設計意図が深く伝わります。',
      '平和記念資料館は混雑しやすいため、公式サイトで日時指定のオンライン予約をしておくとスムーズです。',
      '夕暮れどきはライトアップされたドームが元安川の水面に映り、静謐な祈りの時間を感じられます。',
    ],
  },
  {
    id: 'ancient-nara',
    accessionNo: 'PL. VIII',
    category: 'cultural',
    region: 'kansai',
    inscribedYear: 1998,
    entryFeeJpy: 800,
    isFreeEntry: false,
    imageUrl: '/src/assets/images/site_nara_todaiji_1797318805037.jpg',
    plateVariant: 'nara',
    lat: 34.689,
    lng: 135.8398,
    mapX: 344,
    mapY: 412,
    jrPassCovered: true,
    localFareExtraJpy: 0,
    transit_time_en: '20 min walk east from JR Nara Station (or 8 min local bus ¥220)',
    transit_time_jp: 'JR奈良駅から三条通りを東へ徒歩約20分（路線バス利用時は約8分・¥220）',
    transit_note_en:
      'JR Pass covers the JR Nara Line rapid from Kyoto (45 min) and JR Yamatoji Rapid from Osaka (50 min) directly to JR Nara Station, followed by a flat walk along Sanjo-dori.',
    transit_note_jp:
      '京都駅からJR奈良線みやこ路快速（45分）、大阪駅から大和路快速（50分）でJR奈良駅までJRパス利用可能です。',
    quiet_hours_en: '07:30 – 09:30 & 16:00 – 17:30',
    quiet_hours_jp: '午前7:30〜9:30・午後4:00〜5:30',
    peak_hours_en: '11:00 – 15:00',
    peak_hours_jp: '午前11:00〜午後3:00',
    photo_tip_en:
      'Step onto Todai-ji’s Nigatsu-do elevated wooden veranda 30 minutes before sunset for a golden panorama over the Great Buddha Hall roof and Nara Basin.',
    photo_tip_jp:
      '日没30分前に東大寺・二月堂の舞台へ上がると、大仏殿の大屋根越しに夕陽に染まる奈良盆地を一望する格別の一枚が撮れます。',
    bestSeasonKey: 'autumn',
    seasons: {
      spring: { rating: 5, note_en: 'Sakura & deer across Nara Park & Kasuga wisteria', note_jp: '奈良公園の桜と鹿、春日大社の藤の花' },
      summer: { rating: 3, note_en: 'Shaded Kasuga primeval forest; warm afternoons', note_jp: '春日山原始林の木陰が心地よい夏' },
      autumn: { rating: 5, note_en: 'Golden ginkgo & glowing crimson maples', note_jp: '黄金色のイチョウと紅葉が彩る古都の秋' },
      winter: { rating: 4, note_en: 'Tranquil mist around Todai-ji & lantern glow', note_jp: '朝霧に包まれる大仏殿と静かな境内' },
    },
    goshuinKanji: '平城京',
    goshuinShape: 'square',
    name_en: 'Historic Monuments of Ancient Nara',
    prefecture_en: 'Nara Prefecture',
    summary_en:
      'Eight 8th-century Buddhist temples, Shinto shrines, the Heijo Palace site, and Kasugayama Primeval Forest from Japan’s first permanent capital.',
    history_en:
      'Between 710 and 784, Heijo-kyo (modern Nara) flourished as the eastern terminus of the Silk Road, absorbing continental art, law, and Buddhism. The eight UNESCO properties include Todai-ji’s colossal bronze Great Buddha (Daibutsu), Kasuga Taisha’s lantern-lined sanctuary, Kofuku-ji, Toshodai-ji, and the sacred uncut forest behind them.',
    fee_notes_en:
      'Representative fee shown for Todai-ji Daibutsuden Hall (¥800). Nara Park, Heijo Palace grounds, and Kasuga Taisha outer paths are free to explore.',
    nearest_station_en: 'JR Nara Station (or Kintetsu-Nara Station)',
    best_season_en: 'April (cherry blossoms), May (wisteria), & November (ginkgo & maple foliage)',
    visitor_tips_en: [
      'Arrive early via JR Nara or Kintetsu-Nara Station to walk Nara Park while deer and cedar lanes are tranquil.',
      'Step up to Todai-ji’s Nigatsu-do balcony (free entry) for an uncrowded sunset panorama over the Nara Basin.',
      'Continue beyond Todai-ji into Kasuga Taisha’s mossy cedar paths for quiet woodland atmosphere.',
    ],
    name_jp: '古都奈良の文化財',
    prefecture_jp: '奈良県',
    summary_jp:
      '東大寺の大仏殿や春日大社、興福寺、平城宮跡など、8世紀の平城京時代に花開いた天平文化と自然信仰を伝える8つの遺産群です。',
    history_jp:
      '710年の平城京遷都から74年間、シルクロードの終着点として国際色豊かな天平文化が栄えた古都奈良。世界最大級の木造建築である東大寺大仏殿をはじめ、薬師寺・唐招提寺・元興寺・春日山原始林など、宗教建築と聖なる森が一体となった歴史的景観が守られています。',
    fee_notes_jp:
      '目安として東大寺大仏殿の入堂料（¥800）を表示しています。奈良公園・平城宮跡・春日大社参道などの散策は無料です。',
    nearest_station_jp: 'JR奈良駅（または近鉄奈良駅）',
    best_season_jp: '4月（桜）・5月（藤の花）・11月（イチョウと紅葉）',
    visitor_tips_jp: [
      '午前8時台に奈良公園へ入ると、団体客が到着する前の静かな境内と木漏れ日をゆったり楽しめます。',
      '東大寺の二月堂（拝観無料）の舞台からは、大仏殿の屋根越しに奈良盆地を一望でき、夕景も格別です。',
      '大仏殿から春日大社方面へ抜ける参道は、古木と石灯籠が続く静かな散策ルートとしておすすめです。',
    ],
  },
  {
    id: 'nikko-shrines',
    accessionNo: 'PL. IX',
    category: 'cultural',
    region: 'kanto',
    inscribedYear: 1999,
    entryFeeJpy: 1600,
    isFreeEntry: false,
    imageUrl: '/src/assets/images/site_nikko_yomeimon_1797318807079.jpg',
    plateVariant: 'nikko',
    lat: 36.7581,
    lng: 139.5988,
    mapX: 468,
    mapY: 320,
    jrPassCovered: true,
    localFareExtraJpy: 350,
    transit_time_en: '10 min Tobu World Heritage Bus (¥350) or 25 min uphill walk from JR Nikko Station',
    transit_time_jp: 'JR日光駅から世界遺産めぐりバス約10分（¥350）または徒歩25分',
    transit_note_en:
      'JR Pass covers Tohoku Shinkansen to Utsunomiya + JR Nikko Line to JR Nikko Station (~100 min from Tokyo). Local shuttle bus up to Shinkyo Bridge / Toshogu is ¥350.',
    transit_note_jp:
      '東京駅から東北新幹線（宇都宮乗換）＋JR日光線でJR日光駅までJRパス利用可能です。駅前から社寺エリアへの路線バスは別途¥350かかります。',
    quiet_hours_en: '08:30 – 09:45 & 15:30 – 16:30',
    quiet_hours_jp: '午前8:30〜9:45・午後3:30〜4:30',
    peak_hours_en: '11:00 – 14:30',
    peak_hours_jp: '午前11:00〜午後2:30',
    photo_tip_en:
      'Photograph vermilion Shinkyo Bridge over the Daiya River before 09:00, then capture soft morning rays filtering through ancient cedars onto the gilded Yomeimon Gate.',
    photo_tip_jp:
      '午前9時前に神橋と大谷川を順光で撮影し、そのまま杉並木の参道から陽明門へ向かうと、柔らかな朝の斜光が彫刻の金箔を美しく浮かび上がらせます。',
    bestSeasonKey: 'autumn',
    seasons: {
      spring: { rating: 4, note_en: 'Cool mountain air & fresh cedar forest light', note_jp: '爽やかな高原の新緑と清らかな杉木立' },
      summer: { rating: 4, note_en: 'Refreshing highland escape from Tokyo heat', note_jp: '都心から逃れる避暑地として快適な夏' },
      autumn: { rating: 5, note_en: 'Fiery maples beside Shinkyo & gilded gates', note_jp: '神橋と東照宮を彩る関東屈指の紅葉名所' },
      winter: { rating: 4, note_en: 'Snow-capped cedar eaves & serene atmosphere', note_jp: '雪化粧した杉並木と荘厳な冬の東照宮' },
    },
    goshuinKanji: '日光山',
    goshuinShape: 'square',
    name_en: 'Shrines and Temples of Nikko',
    prefecture_en: 'Tochigi Prefecture',
    summary_en:
      'Opulent 17th-century mausolea and mountain sanctuaries nestled among towering Japanese cedars, epitomizing Edo architectural craftsmanship.',
    history_en:
      'Comprising 103 buildings across Toshogu Shrine, Futarasan Shrine, and Rinno-ji Temple, Nikko has been a center of Shinto and Buddhist mountain worship since the 8th century. In the 1630s, the third Tokugawa shogun enlisted master artisans nationwide to rebuild Toshogu in gilded lacquer and intricate wood carvings honoring dynasty founder Tokugawa Ieyasu.',
    fee_notes_en:
      'Toshogu Shrine standard adult admission is ¥1,600 (includes the Yomeimon Gate and inner mausoleum; Treasure Museum is separate).',
    nearest_station_en: 'JR Nikko Station (via Tohoku Shinkansen at Utsunomiya)',
    best_season_en: 'Mid-October – mid-November (autumn foliage) & May – June (cool mountain cedar air)',
    visitor_tips_en: [
      'Use JR Shinkansen to Utsunomiya + JR Nikko Line with a JR Pass, or Tobu Limited Express directly from Asakusa.',
      'Arrive before 09:00 to study the carved reliefs of the Yomeimon Gate and Sleeping Cat (Nemuri-neko) without queues.',
      'Bring an extra layer—Nikko sits at over 600 meters elevation and stays noticeably cooler than central Tokyo.',
    ],
    name_jp: '日光の社寺',
    prefecture_jp: '栃木県',
    summary_jp:
      '徳川家康公を祀る日光東照宮をはじめ、二荒山神社・輪王寺の103棟の建造物群が、鬱蒼とした杉木立と調和する江戸工芸の最高峰です。',
    history_jp:
      '奈良時代の日光開山以来、山岳信仰の聖地として栄えた地に、17世紀前半の「寛永の大造替」によって壮麗な東照宮が造営されました。陽明門に代表される極彩色の彫刻と漆塗りの装飾美、背後の自然林と一体になった境内配置が高く評価されています。',
    fee_notes_jp:
      '目安として日光東照宮の拝観料（大人¥1,600・奥宮含む）を表示しています。宝物館や美術館は別料金となります。',
    nearest_station_jp: 'JR日光駅（宇都宮経由）または 東武日光駅',
    best_season_jp: '10月中旬〜11月中旬（紅葉）・5月〜6月（爽やかな新緑）',
    visitor_tips_jp: [
      'JRパス利用時は東北新幹線・宇都宮乗換でJR日光駅へ、都心からは浅草発の東武特急も便利です。',
      '陽明門や「眠り猫」、奥宮への石段は昼前後が混み合うため、午前9時の開門直後の参拝がおすすめです。',
      '標高約600mの山間地のため、都心よりも気温が数度低く、春や秋でも羽織る上着があると安心です。',
    ],
  },
  {
    id: 'kii-mountain-range',
    accessionNo: 'PL. X',
    category: 'cultural',
    region: 'kansai',
    inscribedYear: 2004,
    entryFeeJpy: 0,
    isFreeEntry: true,
    imageUrl: '/src/assets/images/site_kumano_kodo_1797318812120.jpg',
    plateVariant: 'kii',
    lat: 33.6686,
    lng: 135.8899,
    mapX: 342,
    mapY: 452,
    jrPassCovered: false,
    localFareExtraJpy: 1650,
    transit_time_en: '30 min Kumano Gobo Bus from JR Kii-Katsuura (Nachi) or 1h 50m bus from JR Kii-Tanabe (Hongu)',
    transit_time_jp: 'JR紀伊勝浦駅から熊野御坊南海バス約30分（那智）／JR紀伊田辺駅からバス約1時間50分（本宮）',
    transit_note_en:
      'JR Pass covers the Kuroshio Limited Express along the Kii coast to Kii-Tanabe and Kii-Katsuura; inland Ryujin/Kumano mountain buses require separate fare (~¥630–¥1,650).',
    transit_note_jp:
      '特急くろしお号でJR紀伊田辺駅・紀伊勝浦駅まではJRパス対象ですが、山間部の熊野古道・那智山へ向かう路線バスは別途料金（¥630〜¥1,650）がかかります。',
    quiet_hours_en: '07:00 – 09:30 (misty mountain mornings)',
    quiet_hours_jp: '午前7:00〜9:30（朝霧の参詣道）',
    peak_hours_en: '11:00 – 14:30',
    peak_hours_jp: '午前11:00〜午後2:30',
    photo_tip_en:
      'Arrive at Seiganto-ji before 09:00 to align the three-story vermilion pagoda with the 133-meter Nachi Falls in soft morning mountain light without tour buses.',
    photo_tip_jp:
      '午前9時前の青岸渡寺から撮影すると、三重塔と落差133mの那智の滝を一枚に収める名構図を柔らかな朝の光で静かに撮影できます。',
    bestSeasonKey: 'spring',
    seasons: {
      spring: { rating: 5, note_en: 'Yoshino cherry peaks & mild Kumano trails', note_jp: '吉野の千本桜と心地よい熊野古道歩き' },
      summer: { rating: 4, note_en: 'Misty cedar canopies & roaring Nachi Falls', note_jp: '水量豊かな那智の滝と涼やかな杉林' },
      autumn: { rating: 5, note_en: 'Koyasan fiery foliage & crisp trekking air', note_jp: '高野山の紅葉と歩きやすい秋の参詣道' },
      winter: { rating: 3, note_en: 'Quiet mist; chilly snow on Mount Koya', note_jp: '静寂の雪化粧を見せる冬の高野山' },
    },
    goshuinKanji: '熊野路',
    goshuinShape: 'oval',
    name_en: 'Sacred Sites and Pilgrimage Routes in the Kii Mountain Range',
    prefecture_en: 'Wakayama, Nara & Mie Prefectures',
    summary_en:
      'Ancient cedar-shaded pilgrimage trails (Kumano Kodo) linking three mountainous religious centers: Kumano Sanzan, Koyasan, and Yoshino-Omine.',
    history_en:
      'For over a thousand years, emperors, aristocrats, and ordinary travelers trekked the rugged trails of the Kii Peninsula seeking spiritual renewal. The site celebrates the unique Japanese fusion of Shinto nature veneration and esoteric Buddhism across mountaintop monastic complexes like Mount Koya and towering waterfalls like Nachi Falls.',
    fee_notes_en:
      'Walking the Kumano Kodo pilgrimage trails and entering the main Kumano Grand Shrines (Hongu, Hayatama, Nachi) and Okunoin at Koyasan is free.',
    nearest_station_en: 'JR Kii-Tanabe Station / JR Kii-Katsuura Station',
    best_season_en: 'March – May & October – November (mild mountain trekking weather)',
    visitor_tips_en: [
      'Walk the 7 km Hosshinmon-oji to Kumano Hongu Taisha section for an accessible, mostly downhill half-day pilgrimage.',
      'Consider a shukubo (temple lodging) stay on Mount Koya to experience morning fire rituals and shojin ryori vegetarian cuisine.',
      'Book rural Kumano guesthouses and baggage shuttle services 2–3 months ahead during spring and autumn.',
    ],
    name_jp: '紀伊山地の霊場と参詣道',
    prefecture_jp: '和歌山県・奈良県・三重県',
    summary_jp:
      '熊野三山・高野山・吉野大峯の三霊場と、それらを深い杉林の中で結ぶ「熊野古道」などの参詣道から成る祈りの道です。',
    history_jp:
      '神道と仏教が融合した日本独自の神仏習合文化を育み、平安時代以降、上皇や貴族から庶民まで身分を問わず数多くの人々が歩いた巡礼路です。スペインのサンティアゴ巡礼路と並ぶ、世界で数少ない「道」の世界遺産として登録されています。',
    fee_notes_jp:
      '熊野古道の散策、熊野三山（本宮・速玉・那智）の参拝、高野山奥之院の参拝はいずれも無料です。',
    nearest_station_jp: 'JR紀伊田辺駅・JR紀伊勝浦駅',
    best_season_jp: '3月〜5月・10月〜11月（温暖で歩きやすいトレッキング適期）',
    visitor_tips_jp: [
      '初めての熊野古道歩きには、発心門王子から熊野本宮大社へ向かう約7kmの下り基調コースが歩きやすく人気です。',
      '高野山では宿坊に宿泊すると、朝の勤行や精進料理を通じて千年の祈りの文化を体感できます。',
      '春・秋のハイシーズンは沿線の民宿や手荷物配送サービスが早く埋まるため、2〜3か月前の予約が安心です。',
    ],
  },
  {
    id: 'shiretoko',
    accessionNo: 'PL. XI',
    category: 'natural',
    region: 'hokkaido',
    inscribedYear: 2005,
    entryFeeJpy: 0,
    isFreeEntry: true,
    imageUrl: '/src/assets/images/site_shiretoko_coast_1797318811817.jpg',
    plateVariant: 'shiretoko',
    lat: 44.1132,
    lng: 145.0833,
    mapX: 604,
    mapY: 96,
    jrPassCovered: false,
    localFareExtraJpy: 1800,
    transit_time_en: '50 min Shari Bus from JR Shiretoko-Shari Station to Utoro (¥1,800)',
    transit_time_jp: 'JR知床斜里駅から斜里バスで約50分（ウトロ温泉バスターミナル・¥1,800）',
    transit_note_en:
      'JR Pass covers the JR Senmo Main Line to JR Shiretoko-Shari Station; onward Shari Bus to Utoro and Shiretoko Five Lakes costs ~¥1,800–¥2,500 one-way.',
    transit_note_jp:
      'JR釧網本線で知床斜里駅まではJRパス利用可ですが、ウトロ温泉や知床五湖へ向かう斜里バスは別料金（片道約¥1,800〜）です。',
    quiet_hours_en: '07:30 – 09:30 & 16:00 – 17:30',
    quiet_hours_jp: '午前7:30〜9:30・午後4:00〜5:30',
    peak_hours_en: '10:30 – 14:30',
    peak_hours_jp: '午前10:30〜午後2:30',
    photo_tip_en:
      'Late afternoon golden hour from the Shiretoko Five Lakes elevated boardwalk mirrors the volcanic peaks of Mt. Rausu in First Lake while facing west over the Sea of Okhotsk.',
    photo_tip_jp:
      '夕刻のゴールデンアワーに知床五湖の高架木道から望むと、斜陽に染まる羅臼岳が一湖の水面に映り、背後のオホーツク海も黄金色に輝きます。',
    bestSeasonKey: 'winter',
    seasons: {
      spring: { rating: 3, note_en: 'Snowmelt opens mountain pass in late April', note_jp: '4月下旬に知床横断道路が開通する雪解け期' },
      summer: { rating: 5, note_en: 'Five Lakes reflections & wildlife cruises', note_jp: '知床五湖の鏡面と観光船での野生動物観察' },
      autumn: { rating: 4, note_en: 'Early October crimson tundra & salmon runs', note_jp: '10月上旬の紅葉とサケの遡上' },
      winter: { rating: 5, note_en: 'Dramatic Sea of Okhotsk drift ice & sea eagles', note_jp: 'オホーツク海を覆う流氷とオオワシの飛来' },
    },
    goshuinKanji: '知床嶺',
    goshuinShape: 'octagonal',
    name_en: 'Shiretoko Peninsula',
    prefecture_en: 'Hokkaido',
    summary_en:
      'A wild subarctic peninsula at the southernmost limit of Northern Hemisphere sea ice, uniting marine drift-ice ecosystems with volcanic highlands.',
    history_en:
      'Shiretoko (“end of the earth” in the indigenous Ainu language) demonstrates an unbroken ecological chain linking winter sea ice from the Sea of Okhotsk to nutrient-rich plankton blooms, migrating salmon, Steller’s sea eagles, and one of the highest densities of brown bears on Earth.',
    fee_notes_en:
      'Access to Shiretoko National Park, the elevated wooden boardwalk at Shiretoko Five Lakes, and coastal waterfalls is free. Ground nature trails require a guided lecture or ¥250–¥5,000 guided walk during bear season.',
    nearest_station_en: 'JR Shiretoko-Shari Station (Shari Bus to Utoro)',
    best_season_en: 'February – early March (drift ice) & June – October (lakes & wildlife cruises)',
    visitor_tips_en: [
      'Walk the free 800-meter elevated boardwalk at Shiretoko Five Lakes for safe, bear-proof views of the Shiretoko mountain range.',
      'Join a certified local naturalist guide for winter drift-ice walks or summer bear-watching cruises from Utoro.',
      'Never feed wildlife or carry open snacks on ground forest trails—follow park bear-safety briefings strictly.',
    ],
    name_jp: '知床',
    prefecture_jp: '北海道',
    summary_jp:
      '北半球における流氷の南限にあたり、海の流氷がもたらすプランクトンからサケ、ヒグマへと連なる希少な生態系が残る秘境です。',
    history_jp:
      'アイヌ語で「大地の果て（シリ・エトク）」を意味する知床半島は、オホーツク海を南下する流氷が海と陸の食物連鎖を結びつける地球上でも極めて珍しい環境を保持しています。シマフクロウやオオワシなど多数の希少種が生息し、2005年に世界自然遺産に登録されました。',
    fee_notes_jp:
      '知床国立公園および知床五湖の高架木道（約800m）は無料で散策できます。地上遊歩道はヒグマ活動期には事前レクチャー受講（¥250）またはガイドツアー参加が必要です。',
    nearest_station_jp: 'JR知床斜里駅（斜里バス連絡）',
    best_season_jp: '2月〜3月上旬（流氷）・6月〜10月（知床五湖・観光船・紅葉）',
    visitor_tips_jp: [
      '知床五湖の高架木道は電気柵で保護されており、無料で安全に知床連山と湖の絶景を望めます。',
      '冬はガイド同行の流氷ウォーク、夏〜秋はウトロ港発のクルーザーで海上から断崖や野生動物を観察するのがおすすめです。',
      'ヒグマやキタキツネへの餌付けは厳禁です。地上遊歩道に入る際は最新の出没情報とルールを必ず確認しましょう。',
    ],
  },
  {
    id: 'ryukyu-gusuku',
    accessionNo: 'PL. XII',
    category: 'cultural',
    region: 'kyushu',
    inscribedYear: 2000,
    entryFeeJpy: 400,
    isFreeEntry: false,
    imageUrl: '/src/assets/images/site_ryukyu_gusuku_1797318805936.jpg',
    plateVariant: 'ryukyu',
    lat: 26.217,
    lng: 127.7195,
    mapX: 548,
    mapY: 544,
    jrPassCovered: false,
    localFareExtraJpy: 340,
    transit_time_en: '27 min by Okinawa Yui Rail Monorail from Naha Airport to Shuri Station + 15 min walk',
    transit_time_jp: '那覇空港駅からゆいレールで約27分（首里駅下車）→ 徒歩約15分',
    transit_note_en:
      'Okinawa has no JR rail network—the Yui Rail Monorail (¥340 from Naha Airport to Shuri) is not covered by the JR Pass; rental car is ideal for northern Gusuku castles.',
    transit_note_jp:
      '沖縄県内にJR路線はないためJRパスは利用不可です。ゆいレール（那覇空港〜首里 ¥340）またはレンタカーでの周遊が便利です。',
    quiet_hours_en: '08:00 – 09:30 & 16:30 – 18:00',
    quiet_hours_jp: '午前8:00〜9:30・午後4:30〜6:00',
    peak_hours_en: '11:00 – 15:00',
    peak_hours_jp: '午前11:00〜午後3:00',
    photo_tip_en:
      'Visit Zakimi Castle or Shurijo’s western ramparts 45 minutes before sunset when warm subtropical light turns the curved coral-limestone walls honey-gold against the East China Sea.',
    photo_tip_jp:
      '日没45分前の座喜味城跡や首里城西のアザナからは、西日に照らされて黄金色に輝く琉球石灰岩の曲線城壁と東シナ海を一望できます。',
    bestSeasonKey: 'spring',
    seasons: {
      spring: { rating: 5, note_en: 'Mild 22°C breezes & clear turquoise seas', note_jp: '温暖で爽やかな気候と澄んだ東シナ海' },
      summer: { rating: 4, note_en: 'Vivid coral skies; strong midday sun', note_jp: '鮮やかな夏空と海、日中は強い日差しに注意' },
      autumn: { rating: 4, note_en: 'Warm sunset light after typhoon season', note_jp: '台風シーズン明けの穏やかな夕景' },
      winter: { rating: 5, note_en: 'Japan’s earliest cherry blooms (Jan–Feb)', note_jp: '日本一早い寒緋桜が咲く温暖な冬' },
    },
    goshuinKanji: '琉球城',
    goshuinShape: 'square',
    name_en: 'Gusuku Sites and Related Properties of the Kingdom of Ryukyu',
    prefecture_en: 'Okinawa Prefecture',
    summary_en:
      'Nine coral-limestone hilltop fortresses, royal gardens, and sacred groves bearing witness to five centuries of the maritime Ryukyu Kingdom.',
    history_en:
      'From the 15th to the 19th century, the independent Ryukyu Kingdom thrived as a maritime trading hub connecting Japan, China, Korea, and Southeast Asia. Its curved coral-limestone walls (gusuku) at Nakijin, Zakimi, Katsuren, and Nakagusuku, alongside the sacred Sefa-utaki sanctuary and Shikina-en royal garden, reflect a distinct cultural synthesis.',
    fee_notes_en:
      'Representative fee shown for Shikina-en Royal Garden or Shurijo restoration area (¥400). Zakimi Castle ruins are free to visit year-round.',
    nearest_station_en: 'Yui Rail Shuri Station (Naha Monorail)',
    best_season_en: 'January – April (mild 20°C skies & early cherry blossoms) & October – November',
    visitor_tips_en: [
      'Visit Zakimi Castle (free) or Nakagusuku Castle late in the afternoon for sweeping East China Sea and Pacific views.',
      'Observe the ongoing traditional cypress-wood reconstruction of Shurijo Main Hall, scheduled for major milestones in 2026.',
      'At Sefa-utaki, walk quietly with sturdy flat shoes along the smooth limestone paths of Okinawa’s highest sacred site.',
    ],
    name_jp: '琉球王国のグスク及び関連遺産群',
    prefecture_jp: '沖縄県',
    summary_jp:
      '首里城跡や優美な曲線を描くサンゴ石灰岩の城壁（グスク）、聖地・斎場御嶽など、海洋交易で栄えた琉球王国500年の歴史を物語る9資産です。',
    history_jp:
      '15世紀から19世紀にかけて中国・日本・東南アジアを結ぶ中継貿易で繁栄した独立王国・琉球王国の文化遺産群です。琉球石灰岩を巧みに積み上げた今帰仁城跡・座喜味城跡・中城城跡などのグスク建築と、琉球固有の自然崇拝を伝える斎場御嶽など独自の歴史文化が高く評価されています。',
    fee_notes_jp:
      '目安として識名園・首里城公園有料区域の入園料（大人¥400）を表示しています。座喜味城跡は通年入場無料です。',
    nearest_station_jp: 'ゆいレール 首里駅（那覇モノレール）',
    best_season_jp: '1月〜4月（温暖で過ごしやすい・寒緋桜）・10月〜11月',
    visitor_tips_jp: [
      '入場無料の座喜味城跡や中城城跡は、夕刻に訪れると東シナ海と太平洋を一望する開放的な景色が楽しめます。',
      '首里城公園では伝統技法を用いた正殿の再建・復元プロセスを間近に見学できます。',
      '琉球最高の聖地である斎場御嶽（せーふぁうたき）は石畳が滑りやすいため、歩きやすいスニーカーで静かに参拝しましょう。',
    ],
  },
];
