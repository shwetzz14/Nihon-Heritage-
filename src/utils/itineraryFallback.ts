import type { HeritageSite, ItineraryDayPlan, Language, RegionId } from '../types/heritage';

type ConcreteRegion = Exclude<RegionId, 'all'>;

const CORRIDOR_ORDER: ConcreteRegion[] = [
  'hokkaido',
  'kanto',
  'chubu',
  'kansai',
  'chugoku',
  'kyushu',
];

interface RegionalClusterMeta {
  regionTitleEn: string;
  regionTitleJa: string;
  baseCityEn: string;
  baseCityJa: string;
  hotelSearchQuery: string;
  shinkansenEn: string;
  shinkansenJa: string;
  pacingEn: string;
  pacingJa: string;
  baseTransitJpy: number;
}

function getClusterMeta(
  region: ConcreteRegion,
  sites: HeritageSite[],
  previousRegion: ConcreteRegion | null
): RegionalClusterMeta {
  const ids = new Set(sites.map((s) => s.id));
  const localExtras = sites.reduce((sum, s) => sum + s.localFareExtraJpy, 0);
  const crossRegionSurcharge =
    previousRegion && previousRegion !== region ? 8500 : 1600;

  switch (region) {
    case 'hokkaido':
      return {
        regionTitleEn: 'Hokkaido — Shiretoko Wilderness & Sea of Okhotsk',
        regionTitleJa: '北海道 — 知床の大自然とオホーツク沿岸',
        baseCityEn: 'Utoro Onsen (Shari)',
        baseCityJa: 'ウトロ温泉（斜里町）',
        hotelSearchQuery: 'Utoro Shiretoko',
        shinkansenEn:
          'Connect via Hokkaido Shinkansen / regional JR Senmo Line to JR Shiretoko-Shari Station (JR Pass covered), then board the Shari Bus (50 min) to Utoro & Shiretoko Five Lakes.',
        shinkansenJa:
          'JR釧網本線でJR知床斜里駅まで移動（JRパス利用可）、駅前から斜里バス（約50分）でウトロ温泉・知床五湖エリアへアクセスします。',
        pacingEn:
          'Walk the elevated Shiretoko Five Lakes boardwalk in crisp morning light (07:30–09:30) and reserve an afternoon coastal waterfall cruise from Utoro Port.',
        pacingJa:
          '朝7:30〜9:30の澄んだ時間帯に知床五湖の高架木道を散策し、午後はウトロ港発のクルーザーで断崖と滝を海上から望む行程が理想的です。',
        baseTransitJpy: Math.max(3600, localExtras * 2 + 1800),
      };

    case 'kanto':
      return {
        regionTitleEn: 'Kanto Highlands — Sacred Shrines & Cedar Avenues of Nikko',
        regionTitleJa: '関東高原 — 日光東照宮と杉並木の聖地',
        baseCityEn: 'Nikko / Utsunomiya',
        baseCityJa: '日光・宇都宮エリア',
        hotelSearchQuery: 'Nikko Tochigi',
        shinkansenEn:
          'Ride the Tohoku Shinkansen from Tokyo to Utsunomiya and transfer to the JR Nikko Line (~100 min total, JR Pass covered), then take the 10-min World Heritage Bus to Toshogu.',
        shinkansenJa:
          '東京駅から東北新幹線で宇都宮駅へ、JR日光線に乗り継いでJR日光駅まで約100分（JRパス対応）。駅前から世界遺産めぐりバス約10分で社寺エリアへ到着します。',
        pacingEn:
          'Photograph Shinkyo Bridge before 09:00 and enter Toshogu Shrine right at opening to admire the gilded Yomeimon Gate before tour buses arrive.',
        pacingJa:
          '午前9時前に神橋を撮影し、開門直後に東照宮へ入ると陽明門の精緻な彫刻や眠り猫を混雑前にじっくり鑑賞できます。',
        baseTransitJpy: Math.max(2400, localExtras * 2 + (previousRegion ? 6800 : 1800)),
      };

    case 'chubu': {
      const hasFuji = ids.has('mount-fuji');
      const hasShirakawa = ids.has('shirakawa-go');

      if (hasFuji && !hasShirakawa) {
        return {
          regionTitleEn: 'Chubu — Mount Fuji & Lake Kawaguchi Sacred Vistas',
          regionTitleJa: '中部 — 富士山と河口湖・浅間信仰の絶景',
          baseCityEn: 'Lake Kawaguchi (Fujikawaguchiko)',
          baseCityJa: '河口湖（富士河口湖町）',
          hotelSearchQuery: 'Kawaguchiko Mount Fuji',
          shinkansenEn:
            'Take JR Chuo Limited Express to JR Otsuki Station (JR Pass covered), then transfer to the scenic Fujikyuko Line (55 min, ¥1,170 one-way) to Kawaguchiko.',
          shinkansenJa:
            'JR中央線特急でJR大月駅まで（JRパス対応）、富士急行線（約55分・片道¥1,170）に乗り換えて河口湖駅へ向かいます。',
          pacingEn:
            'Catch clear sunrise reflections from Oishi Park between 06:00 and 08:30 before midday clouds gather around the summit, then visit Kitaguchi Hongu Sengen Shrine.',
          pacingJa:
            '雲が湧く前の午前6:00〜8:30に大石公園から逆さ富士を望み、午前中に北口本宮冨士浅間神社の杉並木を散策すると充実します。',
          baseTransitJpy: Math.max(3200, localExtras * 2 + (previousRegion ? 5400 : 1200)),
        };
      }

      return {
        regionTitleEn: 'Chubu Alps — Thatched Villages of Shirakawa-go & Takayama',
        regionTitleJa: '中部アルプス — 白川郷合掌造り集落と飛騨高山',
        baseCityEn: 'Takayama / Kanazawa',
        baseCityJa: '飛騨高山・金沢エリア',
        hotelSearchQuery: 'Takayama Gifu',
        shinkansenEn:
          'Ride the Hokuriku Shinkansen to Kanazawa or JR Hida Limited Express to Takayama (JR Pass covered), then board a reserved Nohi Highway Bus (50 min) into Ogimachi Village.',
        shinkansenJa:
          '北陸新幹線で金沢駅、または特急ひだ号でJR高山駅まで（JRパス対応）、予約制の濃飛・北鉄高速バス（約50分）で白川郷へ入ります。',
        pacingEn:
          'Walk up to Shiroyama Observatory between 08:30 and 10:00 for crisp panoramic light over the thatched roofs, then tour Wada House before returning for Hida dinner.',
        pacingJa:
          '午前8:30〜10:00に城山天守閣展望台から集落全景を収め、和田家内部を見学してから夕方に高山・金沢へ戻るゆったりとした行程がおすすめです。',
        baseTransitJpy: Math.max(5200, localExtras * 2 + (previousRegion ? 7200 : 1400)),
      };
    }

    case 'kansai': {
      if (ids.has('kii-mountain-range') && sites.length === 1) {
        return {
          regionTitleEn: 'Kansai South — Kumano Kodo Pilgrimage & Nachi Sanctuary',
          regionTitleJa: '関西南部 — 熊野古道参詣道と那智の滝・霊場巡り',
          baseCityEn: 'Kii-Katsuura / Kii-Tanabe',
          baseCityJa: '紀伊勝浦・紀伊田辺エリア',
          hotelSearchQuery: 'Kii-Katsuura Wakayama',
          shinkansenEn:
            'Ride the JR Kuroshio Limited Express from Shin-Osaka or Kyoto along the Pacific coast to JR Kii-Tanabe or Kii-Katsuura (JR Pass covered), then connect via Kumano local bus.',
          shinkansenJa:
            '新大阪・京都からJR特急くろしお号で紀伊田辺駅または紀伊勝浦駅へ（JRパス対応）、熊野御坊南海バスで那智山・本宮方面へ接続します。',
          pacingEn:
            'Arrive at Seiganto-ji Pagoda and Nachi Falls before 09:00 for misty cedar light, or walk the mossy 7 km Hosshinmon-oji to Hongu Taisha forest trail.',
          pacingJa:
            '午前9時前の朝霧が残る時間帯に青岸渡寺三重塔と那智の滝を巡り、午後は大門坂の苔むす石段を歩くと千年の巡礼文化を深く体感できます。',
          baseTransitJpy: Math.max(4800, localExtras * 2 + 2400),
        };
      }

      if (ids.has('himeji-castle') && sites.length === 1) {
        return {
          regionTitleEn: 'West Kansai — Himeji White Heron Castle & Koko-en Gardens',
          regionTitleJa: '関西西部 — 姫路城（白鷺城）と好古園',
          baseCityEn: 'Himeji / Kyoto Station',
          baseCityJa: '姫路駅・京都駅エリア',
          hotelSearchQuery: 'Himeji Station',
          shinkansenEn:
            'Board the Sanyo Shinkansen (Hikari / Sakura, JR Pass covered) directly to JR Himeji Station—just 45 min from Kyoto—and stroll 15 min straight north up Otemae Street.',
          shinkansenJa:
            '山陽新幹線（ひかり・さくら／JRパス対応）でJR姫路駅まで直結（京都から約45分）。北口から大手前通りを徒歩15分で城門へ到着します。',
          pacingEn:
            'Enter the main wooden keep before 10:00 while queues are minimal, then spend a quiet hour across the nine Edo-period gardens of adjacent Koko-en.',
          pacingJa:
            '午前10時前に大天守へ登閣して混雑を避け、隣接する日本庭園「好古園」の9つの庭園を巡る半日〜1日プランが快適です。',
          baseTransitJpy: Math.max(3200, crossRegionSurcharge),
        };
      }

      const includesHimeji = ids.has('himeji-castle');
      const includesNara = ids.has('ancient-nara');
      const includesKyoto = ids.has('kyoto-monuments');

      const titleEn =
        includesKyoto && includesNara && includesHimeji
          ? 'Kansai Imperial Corridor — Kyoto, Ancient Nara & Himeji'
          : includesKyoto && includesNara
          ? 'Kansai Imperial Capitals — Ancient Kyoto & Nara'
          : includesKyoto && includesHimeji
          ? 'Kansai Heritage — Ancient Kyoto & Himeji Castle'
          : includesNara
          ? 'Kansai — Historic Monuments of Ancient Nara'
          : 'Kansai — Historic Monuments of Ancient Kyoto';

      const titleJa =
        includesKyoto && includesNara && includesHimeji
          ? '関西古都回廊 — 京都・奈良・姫路の名宝めぐり'
          : includesKyoto && includesNara
          ? '関西の二大古都 — 古都京都と古都奈良の文化財'
          : includesKyoto && includesHimeji
          ? '関西の美 — 古都京都と白鷺城（姫路城）'
          : includesNara
          ? '関西 — 古都奈良の文化財と奈良公園'
          : '関西 — 古都京都の文化財めぐり';

      return {
        regionTitleEn: titleEn,
        regionTitleJa: titleJa,
        baseCityEn: 'Kyoto Station Area',
        baseCityJa: '京都駅周辺',
        hotelSearchQuery: 'Kyoto Station',
        shinkansenEn:
          'Anchor at JR Kyoto Station on the Tokaido-Sanyo Shinkansen: JR Nara Line Rapid reaches Nara in 45 min and Sanyo Shinkansen reaches Himeji in 45 min (both JR Pass covered).',
        shinkansenJa:
          '東海道・山陽新幹線の拠点となるJR京都駅をベースに、JR奈良線みやこ路快速（45分）や山陽新幹線（姫路45分）をJRパスで効率よく接続できます。',
        pacingEn:
          'Begin right at opening (08:30–09:00) for calm reflections at Kinkaku-ji or quiet cedar paths at Todai-ji, reserving late afternoon for Nigatsu-do or Kiyomizu-dera sunset.',
        pacingJa:
          '午前8:30〜9:00の開門直後に金閣寺や東大寺を参拝し、夕刻は二月堂の舞台や清水寺の西日を狙うと人混みを避けて美しい光に出会えます。',
        baseTransitJpy: Math.max(2200, localExtras * 2 + crossRegionSurcharge),
      };
    }

    case 'chugoku': {
      const hasBoth =
        ids.has('hiroshima-peace-memorial') && ids.has('itsukushima-shrine');
      return {
        regionTitleEn: hasBoth
          ? 'Chugoku — Hiroshima Peace Memorial & Miyajima Floating Torii'
          : ids.has('itsukushima-shrine')
          ? 'Chugoku — Itsukushima Shrine & Sacred Miyajima Island'
          : 'Chugoku — Hiroshima Peace Memorial & Motoyasu River',
        regionTitleJa: hasBoth
          ? '中国エリア — 広島平和記念碑（原爆ドーム）＆厳島神社'
          : ids.has('itsukushima-shrine')
          ? '中国エリア — 厳島神社と安芸の宮島'
          : '中国エリア — 原爆ドームと平和記念公園',
        baseCityEn: 'Hiroshima Station / Peace Park',
        baseCityJa: '広島駅・平和公園周辺',
        hotelSearchQuery: 'Hiroshima',
        shinkansenEn:
          'Ride the Sanyo Shinkansen (Sakura / Hikari) to JR Hiroshima Station; both the JR Meipuru-pu loop bus to Peace Park and the JR Sanyo Line + JR West Miyajima Ferry are covered by JR Pass.',
        shinkansenJa:
          '山陽新幹線（さくら・ひかり）でJR広島駅へ直結。平和公園へのJRめいぷる〜ぷバス、宮島口へのJR山陽本線、JR西日本宮島フェリーまですべてJRパスで一貫移動できます。',
        pacingEn:
          'Visit Peace Memorial Park and Genbaku Dome in the peaceful morning hours, then take the afternoon JR ferry to Miyajima for golden-hour sunset reflections behind the vermilion O-Torii.',
        pacingJa:
          '朝の静謐な時間帯に原爆ドームと平和記念公園を巡り、午後はJRフェリーで宮島へ渡って満潮・夕暮れの朱塗りの大鳥居を望む黄金ルートです。',
        baseTransitJpy: Math.max(2600, localExtras * 2 + crossRegionSurcharge),
      };
    }

    case 'kyushu': {
      if (ids.has('ryukyu-gusuku') && !ids.has('yakushima')) {
        return {
          regionTitleEn: 'Okinawa — Ryukyu Gusuku Castles & Coral Limestone Coast',
          regionTitleJa: '沖縄 — 琉球王国のグスク及び関連遺産群',
          baseCityEn: 'Naha (Shuri / Kokusai-dori)',
          baseCityJa: '那覇市（首里・国際通り周辺）',
          hotelSearchQuery: 'Naha Okinawa',
          shinkansenEn:
            'Fly directly into Naha Airport, then ride the Okinawa Yui Rail Monorail (27 min, ¥340) to Shuri Station for Shurijo, or pick up a rental car for Zakimi and Nakijin Gusuku.',
          shinkansenJa:
            '那覇空港から沖縄都市モノレール「ゆいレール」（27分・¥340）で首里駅へ。座喜味城跡・今帰仁城跡など北部のグスク群はレンタカー周遊が便利です。',
          pacingEn:
            'Tour Shurijo restoration grounds in the cool morning (08:30) and head to Zakimi or Nakijin coral-limestone ramparts 45 minutes before sunset over the East China Sea.',
          pacingJa:
            '涼しい朝8:30頃に首里城公園を見学し、夕刻45分前に座喜味城跡や今帰仁城跡の琉球石灰岩城壁から東シナ海の夕景を望む構成が絶品です。',
          baseTransitJpy: Math.max(3800, localExtras * 2 + 2400),
        };
      }

      return {
        regionTitleEn: 'Kyushu — Yakushima Ancient Moss & Yakusugi Cedar Forest',
        regionTitleJa: '九州 — 屋久島の原生林と苔むす屋久杉の森',
        baseCityEn: 'Miyanoura / Anbo (Yakushima)',
        baseCityJa: '屋久島（宮之浦・安房エリア）',
        hotelSearchQuery: 'Yakushima Kagoshima',
        shinkansenEn:
          'Ride the Kyushu Shinkansen (Sakura / Tsubame, JR Pass covered) to JR Kagoshima-Chuo, then transfer to Kagoshima Port for the 2h 30m Toppy High-Speed Jetfoil to Yakushima.',
        shinkansenJa:
          '九州新幹線（さくら・つばめ／JRパス対応）でJR鹿児島中央駅へ移動し、鹿児島港から高速船トッピー（約2時間30分）で屋久島・宮之浦港または安房港へ渡ります。',
        pacingEn:
          'Enter Shiratani Unsuikyo moss forest early (07:30–08:30) with rain layers packed for dramatic mist and shafts of emerald forest sunlight.',
        pacingJa:
          'レインウェアを携行し午前7:30〜8:30に白谷雲水峡へ入山すると、朝霧と木漏れ日が織りなす幻想的な苔むす森を静かに歩けます。',
        baseTransitJpy: Math.max(12600, localExtras + 2200),
      };
    }
  }
}

/**
 * Deterministic north-to-south Shinkansen corridor route builder used seamlessly
 * whenever the live Gemini API call is unavailable, times out, or has no key configured.
 */
export function buildDeterministicShinkansenPlan(
  sites: HeritageSite[],
  language: Language
): ItineraryDayPlan[] {
  if (sites.length === 0) return [];

  const isJa = language === 'ja';
  const buckets: Array<{ region: ConcreteRegion; sites: HeritageSite[] }> = [];

  for (const region of CORRIDOR_ORDER) {
    const regionSites = sites
      .filter((s) => s.region === region)
      .sort((a, b) => b.lng - a.lng);

    if (regionSites.length === 0) continue;

    // Split wide-spread regions into realistic geographic days
    if (region === 'chubu' && regionSites.length > 1) {
      for (const s of regionSites) {
        buckets.push({ region, sites: [s] });
      }
      continue;
    }

    if (region === 'kyushu' && regionSites.length > 1) {
      // Yakushima and Okinawa are separate island journeys
      const yakushima = regionSites.filter((s) => s.id === 'yakushima');
      const okinawa = regionSites.filter((s) => s.id !== 'yakushima');
      if (yakushima.length > 0) buckets.push({ region, sites: yakushima });
      if (okinawa.length > 0) buckets.push({ region, sites: okinawa });
      continue;
    }

    if (region === 'kansai' && regionSites.length > 1) {
      const kii = regionSites.filter((s) => s.id === 'kii-mountain-range');
      const urban = regionSites.filter((s) => s.id !== 'kii-mountain-range');

      if (urban.length <= 2) {
        if (urban.length > 0) buckets.push({ region, sites: urban });
      } else {
        // Keep Kyoto + Nara together on Day A and Himeji on Day B for relaxed pacing
        const kyotoNara = urban.filter((s) => s.id !== 'himeji-castle');
        const himeji = urban.filter((s) => s.id === 'himeji-castle');
        if (kyotoNara.length > 0) buckets.push({ region, sites: kyotoNara });
        if (himeji.length > 0) buckets.push({ region, sites: himeji });
      }

      if (kii.length > 0) {
        buckets.push({ region, sites: kii });
      }
      continue;
    }

    buckets.push({ region, sites: regionSites });
  }

  let prevRegion: ConcreteRegion | null = null;
  return buckets.map((bucket, idx) => {
    const meta = getClusterMeta(bucket.region, bucket.sites, prevRegion);
    prevRegion = bucket.region;
    return {
      dayNumber: idx + 1,
      regionTitle: isJa ? meta.regionTitleJa : meta.regionTitleEn,
      baseCity: isJa ? meta.baseCityJa : meta.baseCityEn,
      hotelSearchQuery: meta.hotelSearchQuery,
      siteIds: bucket.sites.map((s) => s.id),
      shinkansenNote: isJa ? meta.shinkansenJa : meta.shinkansenEn,
      estimatedTrainJpy: meta.baseTransitJpy,
      pacingTip: isJa ? meta.pacingJa : meta.pacingEn,
    };
  });
}
