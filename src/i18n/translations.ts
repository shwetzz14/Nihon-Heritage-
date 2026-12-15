import type { Language, RegionId } from '../types/heritage';

export interface TranslationDictionary {
  brand: string;
  nav: {
    explore: string;
    japanMap: string;
    itinerary: string;
    etiquette: string;
    aiGuide: string;
    openDrawer: string;
    tripBag: string;
    searchPlaceholder: string;
    commandEmpty: string;
    commandHint: string;
    switchToJapanese: string;
    switchToEnglish: string;
    toggleThemeLight: string;
    toggleThemeDark: string;
    currencyLabel: string;
  };
  audio: {
    listen: string;
    stop: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    exploreCta: string;
    mapCta: string;
    guideCta: string;
    etiquetteCta: string;
    featuredSanctuary: string;
    openMonograph: string;
    goldenHourLabel: string;
    jstClockLabel: string;
    ribbonSites: string;
    ribbonFree: string;
    ribbonBilingual: string;
    featuredCaption: string;
    replayWelcome3d: string;
  };
  welcome3d: {
    headline: string;
    subtitle: string;
    verticalCalligraphy: string;
    editionNote: string;
    skipIntro: string;
    ariaLabel: string;
  };
  search: {
    placeholder: string;
    clear: string;
    regionLabel: string;
    sortLabel: string;
    sortYear: string;
    sortFee: string;
    sortName: string;
    resultsCount: (shown: number, total: number) => string;
    emptyTitle: string;
    emptyDesc: string;
    resetFilters: string;
  };
  filters: {
    all: string;
    cultural: string;
    natural: string;
    free: string;
    trip: string;
    visited: string;
  };
  regions: Record<RegionId, string>;
  card: {
    cultural: string;
    natural: string;
    freeEntry: string;
    inscribed: (year: number) => string;
    plateBadge: (accessionNo: string, year: number) => string;
    quietLabel: string;
    peakLabel: string;
    viewDetails: string;
    openMonograph: string;
    addToTrip: string;
    saveToTrip: string;
    inTrip: string;
    markVisited: string;
    stampVisited: string;
    visited: string;
    jrPassShort: string;
    localLineShort: string;
    crowdLabel: string;
    crowdLow: string;
    crowdModerate: string;
    crowdHigh: string;
  };
  booking: {
    heading: string;
    subtitle: string;
    forSiteLabel: string;
    bookTickets: string;
    klookTickets: string;
    getYourGuide: string;
    findHotels: string;
    bookingCom: string;
    agoda: string;
    bookRail: string;
    klookJrPass: string;
    smartEx: string;
    checkFlights: string;
    googleFlights: string;
    ticketsTooltip: (siteName: string) => string;
    hotelsTooltip: (siteName: string) => string;
    railTooltip: string;
    flightsTooltip: (prefecture: string) => string;
  };
  viewToggle: {
    grid: string;
    magazine: string;
    map: string;
  };
  seasons: {
    all: string;
    spring: string;
    summer: string;
    autumn: string;
    winter: string;
    modalHeading: string;
    peakBadge: string;
    ratingOutOfFive: (rating: number) => string;
  };
  mapView: {
    heading: string;
    subtitle: string;
    selectPrompt: string;
    okinawaInset: string;
    allPinsLegend: string;
    visitedLegend: string;
    shinkansenLegend: string;
    activeRegionLabel: string;
    openMonograph: string;
  };
  routeBuilder: {
    generateBtn: string;
    regenerateBtn: string;
    generating: string;
    heading: string;
    subtitle: string;
    dayLabel: (n: number) => string;
    baseCityLabel: string;
    dailyBudgetLabel: string;
    trainPlusEntry: string;
    bookHotelsForStop: string;
    errorFallback: string;
  };
  goshuin: {
    openPassport: string;
    title: string;
    subtitle: string;
    rankLabel: string;
    ranks: {
      novice: string;
      wayfarer: string;
      explorer: string;
      master: string;
    };
    collectedLabel: (visited: number, total: number) => string;
    stampNow: string;
    stamped: string;
    stampedOn: (date: string) => string;
    uncollected: string;
    downloadCard: string;
    copyProgress: string;
    copied: string;
    close: string;
  };
  modal: {
    tabOverview: string;
    tabTransit: string;
    tabPhoto: string;
    tabBook: string;
    entryFee: string;
    nearestStation: string;
    bestSeason: string;
    prefecture: string;
    category: string;
    inscribedYear: string;
    history: string;
    feeNotes: string;
    visitorTips: string;
    askAiAboutSite: string;
    close: string;
    freeEntryValue: string;
    transitHeading: string;
    jrPassValid: string;
    jrPassExtra: string;
    localFareEstimate: string;
    noExtraLocalFare: string;
    stationTransfer: string;
    openGoogleMaps: string;
    crowdHeading: string;
    quietHours: string;
    peakHours: string;
    goldenHourTip: string;
  };
  etiquette: {
    title: string;
    subtitle: string;
    tabManners: string;
    tabPhrases: string;
    close: string;
    audioHint: string;
    shrineNoteLabel: string;
    shrineVsTempleNote: string;
  };
  exportModal: {
    title: string;
    subtitle: string;
    printPdf: string;
    copySummary: string;
    copied: string;
    downloadTxt: string;
    close: string;
    taxiNote: string;
    generatedDate: string;
    travelersLabel: (count: number) => string;
    totalBudgetLabel: string;
    admissionSubtotal: string;
    transitAllowance: string;
    localExtraLabel: string;
    quietHoursLabel: string;
    mapsLinkLabel: string;
  };
  drawer: {
    title: string;
    tabTrip: string;
    tabPassport: string;
    tabGuide: string;
    close: string;
    trip: {
      travelers: string;
      personUnit: string;
      admissionTotal: string;
      perPerson: string;
      includeTransitEst: string;
      transitEstNote: string;
      grandTotal: string;
      visitedProgress: string;
      visitedCount: (visited: number, total: number) => string;
      selectedSites: string;
      groupedByRegion: string;
      suggestedStop: (index: number) => string;
      hotelForStop: string;
      trainForStop: string;
      emptyTitle: string;
      emptyDesc: string;
      remove: string;
      clearTrip: string;
      exportItinerary: string;
      optimizeWithAi: string;
      optimizePrompt: (siteNames: string) => string;
    };
    guide: {
      heading: string;
      subtitle: string;
      modeIndicator: string;
      focusedSiteLabel: string;
      clearFocus: string;
      clearChat: string;
      placeholder: string;
      send: string;
      thinking: string;
      welcomeMessage: string;
      quickPrompts: string[];
      askAboutSitePrompt: (siteName: string) => string;
      errorFallback: string;
    };
  };
  footer: {
    tagline: string;
    note: string;
    sitesIndex: string;
    credit: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    brand: 'Nihon Heritage',
    nav: {
      explore: 'Archive',
      japanMap: 'Japan Map',
      itinerary: 'My Trip',
      etiquette: 'Etiquette',
      aiGuide: 'AI Guide',
      openDrawer: 'Trip Bag',
      tripBag: 'Trip Bag',
      searchPlaceholder: 'Search sanctuaries, prefectures, JR stations...',
      commandEmpty: 'No matching UNESCO sanctuary found.',
      commandHint: 'Type to search · Enter to open monograph · Esc to close',
      switchToJapanese: 'Switch language to Japanese',
      switchToEnglish: 'Switch language to English',
      toggleThemeLight: 'Switch to light theme',
      toggleThemeDark: 'Switch to dark theme',
      currencyLabel: 'Display currency',
    },
    audio: {
      listen: 'Listen',
      stop: 'Stop',
    },
    hero: {
      kicker: 'Archival Field Monograph · UNESCO Japan',
      title: 'Timeless Sanctuaries & Wild Horizons of Japan',
      subtitle:
        'A curated monograph of twelve Japanese UNESCO World Heritage sites—complete with native audio pronunciation, Shinkansen & JR Pass routing, golden-hour photography guides, etiquette, and your digital Goshuin passport.',
      exploreCta: 'Explore Archive',
      mapCta: 'Japan Map',
      guideCta: 'AI Concierge',
      etiquetteCta: 'Etiquette Guide',
      featuredSanctuary: 'Featured Sanctuary',
      openMonograph: 'Open Monograph',
      goldenHourLabel: 'Golden Hour in Japan',
      jstClockLabel: 'JST',
      ribbonSites: '12 UNESCO Sanctuaries',
      ribbonFree: '5 Free-Entry Grounds',
      ribbonBilingual: 'Native ja-JP Audio · JPY / INR / USD',
      featuredCaption: 'Plate I — Rokuon-ji (Kinkaku-ji), Historic Monuments of Ancient Kyoto',
      replayWelcome3d: 'Replay Welcome 3D',
    },
    welcome3d: {
      headline: 'WELCOME TO JAPAN',
      subtitle: '日本へようこそ',
      verticalCalligraphy: '日本へようこそ',
      editionNote: 'Nihon Heritage · UNESCO Archival Monograph',
      skipIntro: 'Skip Intro',
      ariaLabel: 'Welcome to Japan Shinkansen and Mount Fuji opening animation',
    },
    search: {
      placeholder: 'Search by site name, prefecture, or nearest station...',
      clear: 'Clear search',
      regionLabel: 'Region',
      sortLabel: 'Sort by',
      sortYear: 'Inscription Year',
      sortFee: 'Entry Fee: Low to High',
      sortName: 'Alphabetical',
      resultsCount: (shown, total) => `Showing ${shown} of ${total} heritage sites`,
      emptyTitle: 'No matching heritage sites',
      emptyDesc: 'Try adjusting your search keywords, region, or category filter.',
      resetFilters: 'Reset Filters',
    },
    filters: {
      all: 'All',
      cultural: 'Cultural',
      natural: 'Natural',
      free: 'Free Entry',
      trip: 'In Trip',
      visited: 'Visited',
    },
    regions: {
      all: 'All Regions',
      hokkaido: 'Hokkaido',
      kanto: 'Kanto',
      chubu: 'Chubu',
      kansai: 'Kansai',
      chugoku: 'Chugoku',
      kyushu: 'Kyushu & Okinawa',
    },
    card: {
      cultural: 'Cultural',
      natural: 'Natural',
      freeEntry: 'Free Entry',
      inscribed: (year) => `UNESCO ${year}`,
      plateBadge: (accessionNo, year) =>
        `${accessionNo.replace('PL.', 'PLATE')} · UNESCO ${year}`,
      quietLabel: 'Quiet',
      peakLabel: 'Peak',
      viewDetails: 'Open Monograph',
      openMonograph: 'Open Monograph',
      addToTrip: 'Save to Trip',
      saveToTrip: 'Save to Trip',
      inTrip: 'Saved in Trip',
      markVisited: 'Stamp Visited',
      stampVisited: 'Stamp Visited',
      visited: 'Stamped',
      jrPassShort: 'JR Pass',
      localLineShort: 'Local Line',
      crowdLabel: 'Crowd',
      crowdLow: 'Quiet',
      crowdModerate: 'Moderate',
      crowdHigh: 'Lively',
    },
    booking: {
      heading: 'Book & Plan Your Visit',
      subtitle: 'Curated travel passes for skip-the-line entry, nearby ryokans, Shinkansen seats, and flights.',
      forSiteLabel: 'Booking destination',
      bookTickets: 'Attraction & Entry Pass',
      klookTickets: 'Klook Passes',
      getYourGuide: 'GetYourGuide',
      findHotels: 'Ryokans & Boutique Stays',
      bookingCom: 'Booking.com',
      agoda: 'Agoda',
      bookRail: 'Shinkansen & Rail Pass',
      klookJrPass: 'Klook JR Pass',
      smartEx: 'SmartEX Shinkansen',
      checkFlights: 'Regional Air Gateway',
      googleFlights: 'Google Flights',
      ticketsTooltip: (siteName) => `Search skip-the-line tickets and guided tours for ${siteName}`,
      hotelsTooltip: (siteName) => `Browse hotels and traditional ryokans near ${siteName}`,
      railTooltip: 'Reserve nationwide JR Pass or Shinkansen bullet train tickets',
      flightsTooltip: (prefecture) => `Compare flights to airports serving ${prefecture}`,
    },
    viewToggle: {
      grid: 'Grid',
      magazine: 'Editorial Magazine',
      map: 'Japan Map',
    },
    seasons: {
      all: 'All Seasons',
      spring: '🌸 Spring Sakura',
      summer: '🌿 Summer Lush',
      autumn: '🍁 Autumn Momiji',
      winter: '❄️ Winter Snow',
      modalHeading: 'Seasonal Beauty & Best Time',
      peakBadge: '#1 Most Photogenic',
      ratingOutOfFive: (r) => `${r}/5`,
    },
    mapView: {
      heading: 'Archipelago Heritage & Shinkansen Map',
      subtitle: 'Hover or select any pulsing Torii pin to illuminate its region and inspect Shinkansen corridors.',
      selectPrompt: 'Select any pulsing Torii pin on the archipelago map to inspect its monograph preview.',
      okinawaInset: 'Okinawa / Ryukyu Inset',
      allPinsLegend: 'UNESCO Site',
      visitedLegend: 'Goshuin Stamped',
      shinkansenLegend: 'Shinkansen Line',
      activeRegionLabel: 'Highlighted Region',
      openMonograph: 'Open Monograph',
    },
    routeBuilder: {
      generateBtn: 'Generate Day-by-Day Plan',
      regenerateBtn: 'Rebuild Route',
      generating: 'Organizing optimal Shinkansen route...',
      heading: 'AI Day-by-Day Route',
      subtitle: 'Geographically clustered to minimize Shinkansen transfers.',
      dayLabel: (n) => `Day ${n}`,
      baseCityLabel: 'Base Stay',
      dailyBudgetLabel: 'Est. Daily Train + Entry',
      trainPlusEntry: 'Rail + Entry',
      bookHotelsForStop: 'Book Hotels for This Stop',
      errorFallback: 'Unable to generate your day-by-day plan right now. Please try again.',
    },
    goshuin: {
      openPassport: 'Goshuin Passport',
      title: 'Goshuin Stamp Passport (御朱印帳)',
      subtitle: 'Collect bespoke red-ink Hanko calligraphy seals as you visit Japan’s 12 UNESCO World Heritage sites.',
      rankLabel: 'Traveler Rank',
      ranks: {
        novice: 'Novice Pilgrim',
        wayfarer: 'Wayfarer Scholar',
        explorer: 'Heritage Explorer',
        master: 'Master of Nihon',
      },
      collectedLabel: (visited, total) => `${visited} of ${total} seals collected`,
      stampNow: 'Stamp Visited',
      stamped: 'Stamped',
      stampedOn: (date) => `Stamped ${date}`,
      uncollected: 'Not yet visited',
      downloadCard: 'Download Stamp Card (PNG)',
      copyProgress: 'Copy Progress',
      copied: 'Copied!',
      close: 'Close Goshuin Passport',
    },
    modal: {
      tabOverview: 'Overview',
      tabTransit: 'Transit & JR Pass',
      tabPhoto: 'Photo & Crowd Guide',
      tabBook: 'Book & Plan',
      entryFee: 'Entry Fee',
      nearestStation: 'Nearest Station',
      bestSeason: 'Best Season',
      prefecture: 'Prefecture',
      category: 'Category',
      inscribedYear: 'UNESCO Inscription',
      history: 'Historical Monograph',
      feeNotes: 'Admission Notes',
      visitorTips: 'Curator Field Notes',
      askAiAboutSite: 'Ask AI Guide',
      close: 'Close monograph',
      freeEntryValue: 'Free Entry (¥0)',
      transitHeading: 'Transit & JR Pass Estimator',
      jrPassValid: 'JR Pass Valid',
      jrPassExtra: 'Local Bus / Private Line Extra',
      localFareEstimate: 'Est. Local Fare Extra (one-way)',
      noExtraLocalFare: 'Walkable / Included with JR Pass',
      stationTransfer: 'Access from Station',
      openGoogleMaps: 'Open in Google Maps',
      crowdHeading: 'Photo & Crowd Guide',
      quietHours: 'Quiet Window',
      peakHours: 'Peak Hours',
      goldenHourTip: 'Golden Hour & Vantage Point',
    },
    etiquette: {
      title: 'Temple & Shrine Etiquette',
      subtitle: 'Essential cultural manners and spoken Japanese phrases for visiting UNESCO sanctuaries respectfully.',
      tabManners: 'Etiquette Guide',
      tabPhrases: 'Audio Phrasebook',
      close: 'Close etiquette guide',
      audioHint: 'Tap Listen on any card to hear native Japanese pronunciation (ja-JP).',
      shrineNoteLabel: 'Shrine vs. Temple Tip',
      shrineVsTempleNote:
        'Shinto shrines (Jinja / Taisha, marked by a Torii gate) follow 2 bows, 2 claps, 1 bow. Buddhist temples (Tera / Ji, marked by an incense burner) use quiet palms together (Gassho) with a silent bow and no clapping.',
    },
    exportModal: {
      title: 'Printable & Shareable Trip Summary',
      subtitle: 'Show Japanese site names directly to taxi drivers or JR station attendants while traveling.',
      printPdf: 'Print / Save PDF',
      copySummary: 'Copy Summary',
      copied: 'Copied to Clipboard',
      downloadTxt: 'Download .TXT',
      close: 'Close export preview',
      taxiNote: 'Traveler Card — Includes Kanji names, JR stations, quiet hours, and budget totals.',
      generatedDate: 'Prepared',
      travelersLabel: (count) => `${count} ${count === 1 ? 'Traveler' : 'Travelers'}`,
      totalBudgetLabel: 'Estimated Trip Total',
      admissionSubtotal: 'Admission Subtotal',
      transitAllowance: 'Local Transit & Lunch Est.',
      localExtraLabel: 'Local Transit Extra',
      quietHoursLabel: 'Quiet Window',
      mapsLinkLabel: 'Google Maps',
    },
    drawer: {
      title: 'My Heritage Trip',
      tabTrip: 'Itinerary & Budget',
      tabPassport: 'Goshuin 御朱印帳',
      tabGuide: 'AI Guide',
      close: 'Close drawer',
      trip: {
        travelers: 'Travelers',
        personUnit: 'travelers',
        admissionTotal: 'Estimated Entry Fees',
        perPerson: 'Per person',
        includeTransitEst: 'Include local transit & lunch estimate',
        transitEstNote: 'Adds ¥3,500 per site per traveler for local trains/buses and a casual lunch',
        grandTotal: 'Estimated Trip Total',
        visitedProgress: 'Heritage Passport Progress',
        visitedCount: (visited, total) => `${visited} of ${total} visited`,
        selectedSites: 'Regional Route & Saved Stops',
        groupedByRegion: 'Suggested Shinkansen Corridor Order',
        suggestedStop: (index) => `Stop ${index}`,
        hotelForStop: 'Hotels',
        trainForStop: 'Trains',
        emptyTitle: 'Your itinerary is empty',
        emptyDesc: 'Select "Save to Trip" on any UNESCO site to group stops by region and calculate your live budget.',
        remove: 'Remove',
        clearTrip: 'Clear Trip',
        exportItinerary: 'Printable Summary (PDF / Copy)',
        optimizeWithAi: 'Ask AI to Optimize Route',
        optimizePrompt: (siteNames) =>
          `Please suggest an efficient rail itinerary and practical pacing tips for visiting these UNESCO sites in Japan: ${siteNames}.`,
      },
      guide: {
        heading: 'AI Heritage Guide',
        subtitle: 'Ask about rail routes, etiquette, history, or multi-day UNESCO itineraries.',
        modeIndicator: 'Replying in English',
        focusedSiteLabel: 'Focused site',
        clearFocus: 'Clear focus',
        clearChat: 'Reset Chat',
        placeholder: 'Ask about access, seasons, or itinerary planning...',
        send: 'Send',
        thinking: 'Consulting the archive...',
        welcomeMessage:
          'Welcome to Nihon Heritage. Ask me about JR Pass connections, quiet visiting hours, historical context, or let me weave your saved sites into a day-by-day itinerary.',
        quickPrompts: [
          'Plan a 3-day Kyoto & Nara UNESCO route',
          'Which heritage sites are best in autumn?',
          'Recommend free-entry heritage sites',
        ],
        askAboutSitePrompt: (siteName) =>
          `Tell me the best way to visit ${siteName}, including ideal arrival time, nearby highlights, and cultural etiquette.`,
        errorFallback: 'Unable to reach the AI Heritage Guide right now. Please try again.',
      },
    },
    footer: {
      tagline: 'Nihon Heritage (日本遺産) — Curatorial Bilingual Reference',
      note: 'Admission and local transit estimates reflect typical standard adult fares and are subject to seasonal adjustments.',
      sitesIndex: '12 Sites · Cultural & Natural Heritage',
      credit: 'Created by Shweta',
    },
  },
  ja: {
    brand: '日本遺産アトラス',
    nav: {
      explore: '図録一覧',
      japanMap: '日本地図',
      itinerary: 'マイ旅程',
      etiquette: '参拝マナー',
      aiGuide: 'AIガイド',
      openDrawer: '旅程バッグ',
      tripBag: '旅程バッグ',
      searchPlaceholder: '世界遺産・都道府県・最寄り駅を検索...',
      commandEmpty: '一致する世界遺産が見つかりませんでした。',
      commandHint: '入力で検索 · Enterでモノグラフを開く · Escで閉じる',
      switchToJapanese: '日本語に切り替える',
      switchToEnglish: '英語に切り替える',
      toggleThemeLight: 'ライトモードに切り替え',
      toggleThemeDark: 'ダークモードに切り替え',
      currencyLabel: '表示通貨',
    },
    audio: {
      listen: '音声を聞く',
      stop: '停止',
    },
    hero: {
      kicker: '日英バイリンガル図録 · 日本のユネスコ世界遺産',
      title: '日本の悠久なる文化遺産と原生自然をめぐる',
      subtitle:
        '日本を代表する12の世界遺産を雑誌モノグラフのように収録。日本語ネイティブ発音ガイド、新幹線・JRパス対応アクセス目安、ゴールデンアワー撮影指針、参拝マナー帳、デジタル御朱印帳を備えています。',
      exploreCta: '図録をひらく',
      mapCta: '日本地図で見る',
      guideCta: 'AIコンシェルジュ',
      etiquetteCta: '参拝マナー帳',
      featuredSanctuary: '今号の特集遺産',
      openMonograph: 'モノグラフを開く',
      goldenHourLabel: '日本のゴールデンアワー',
      jstClockLabel: '日本時間',
      ribbonSites: '厳選12件の世界遺産',
      ribbonFree: '入場無料の遺産 5件収録',
      ribbonBilingual: '音声発音ガイド · JPY / INR / USD 対応',
      featuredCaption: '図版 I — 鹿苑寺（金閣寺）・古都京都の文化財',
      replayWelcome3d: '3Dオープニング再生',
    },
    welcome3d: {
      headline: '日本へようこそ',
      subtitle: 'WELCOME TO JAPAN',
      verticalCalligraphy: '日本へようこそ',
      editionNote: '日本遺産 · ユネスコ世界遺産アーカイブ',
      skipIntro: 'スキップ',
      ariaLabel: '日本へようこそ 富士山と新幹線の3Dオープニング演出',
    },
    search: {
      placeholder: '遺産名・都道府県・最寄り駅で検索...',
      clear: '検索をクリア',
      regionLabel: '地域',
      sortLabel: '並び替え',
      sortYear: '登録年順',
      sortFee: '入場料が安い順',
      sortName: '名称順',
      resultsCount: (shown, total) => `全${total}件中 ${shown}件を表示`,
      emptyTitle: '条件に一致する世界遺産が見つかりません',
      emptyDesc: '検索キーワードや地域・カテゴリ絞り込みを変更してお試しください。',
      resetFilters: '絞り込みをリセット',
    },
    filters: {
      all: 'すべて',
      cultural: '文化遺産',
      natural: '自然遺産',
      free: '入場無料',
      trip: '旅程に追加済み',
      visited: '訪問済み',
    },
    regions: {
      all: '全国すべて',
      hokkaido: '北海道',
      kanto: '関東',
      chubu: '中部',
      kansai: '関西',
      chugoku: '中国',
      kyushu: '九州・沖縄',
    },
    card: {
      cultural: '文化遺産',
      natural: '自然遺産',
      freeEntry: '入場無料',
      inscribed: (year) => `${year}年登録`,
      plateBadge: (accessionNo, year) =>
        `${accessionNo.replace('PL.', '図版')} · UNESCO ${year}`,
      quietLabel: '静かな時間',
      peakLabel: '混雑ピーク',
      viewDetails: 'モノグラフを開く',
      openMonograph: 'モノグラフを開く',
      addToTrip: '旅程に保存',
      saveToTrip: '旅程に保存',
      inTrip: '旅程に保存済み',
      markVisited: '御朱印を押す',
      stampVisited: '御朱印を押す',
      visited: '拝受済み',
      jrPassShort: 'JRパス可',
      localLineShort: '私鉄・バス別',
      crowdLabel: '混雑度',
      crowdLow: '静か',
      crowdModerate: '標準',
      crowdHigh: '賑やか',
    },
    booking: {
      heading: '予約・手配パス',
      subtitle: '入場チケット、周辺の宿・旅館、新幹線・JRパス、最寄り空港への航空券をすぐ手配できます。',
      forSiteLabel: '予約対象の遺産',
      bookTickets: '入場・現地ツアーパス',
      klookTickets: 'Klook チケット',
      getYourGuide: 'GetYourGuide',
      findHotels: '周辺の旅館・ホテル',
      bookingCom: 'Booking.com',
      agoda: 'Agoda',
      bookRail: '新幹線・JRパス予約',
      klookJrPass: 'Klook JRパス',
      smartEx: 'スマートEX（新幹線）',
      checkFlights: '最寄り空港フライト',
      googleFlights: 'Google フライト',
      ticketsTooltip: (siteName) => `${siteName}の優先入場チケット・現地ツアーを検索`,
      hotelsTooltip: (siteName) => `${siteName}周辺のホテル・温泉旅館を検索`,
      railTooltip: 'JRパスや東海道・山陽・九州新幹線の指定席をオンライン予約',
      flightsTooltip: (prefecture) => `${prefecture}の最寄り空港行き航空券をGoogleフライトで検索`,
    },
    viewToggle: {
      grid: 'グリッド',
      magazine: '雑誌レイアウト',
      map: '日本地図',
    },
    seasons: {
      all: 'すべての季節',
      spring: '🌸 春・桜',
      summer: '🌿 夏・新緑',
      autumn: '🍁 秋・紅葉',
      winter: '❄️ 冬・雪景色',
      modalHeading: '四季の見頃・撮影適期',
      peakBadge: '一番の見頃',
      ratingOutOfFive: (r) => `${r}/5`,
    },
    mapView: {
      heading: '日本世界遺産・新幹線アトラス地図',
      subtitle: '脈打つ朱色のピンにカーソルを合わせるかクリックすると、該当地方と新幹線ルートがハイライトされます。',
      selectPrompt: '地図上の朱色ピンを選択するとプレビューカードが表示されます。',
      okinawaInset: '沖縄・琉球エリア',
      allPinsLegend: '世界遺産',
      visitedLegend: '御朱印拝受済み',
      shinkansenLegend: '新幹線ルート',
      activeRegionLabel: '選択中の地方',
      openMonograph: 'モノグラフを開く',
    },
    routeBuilder: {
      generateBtn: 'AI日程作成（日別ルート）',
      regenerateBtn: 'ルートを再生成',
      generating: '新幹線・地域ごとの最適ルートを作成中...',
      heading: 'AI最適・日別モデル日程',
      subtitle: '移動時間を抑えるため近隣エリアごとに自動編成しています。',
      dayLabel: (n) => `${n}日目`,
      baseCityLabel: '宿泊拠点',
      dailyBudgetLabel: '1日の交通費＋入場料目安',
      trainPlusEntry: '移動＋入場料',
      bookHotelsForStop: 'この拠点のホテルを予約',
      errorFallback: '現在AI日程を生成できませんでした。しばらくしてから再度お試しください。',
    },
    goshuin: {
      openPassport: '御朱印帳を開く',
      title: 'デジタル御朱印帳（世界遺産スタンプ）',
      subtitle: '世界遺産を「訪問済み」にすると、各地固有の朱印スタンプが押印され旅人ランクが上がります。',
      rankLabel: '現在の旅人ランク',
      ranks: {
        novice: '初級巡礼者（Novice Pilgrim）',
        wayfarer: '歴史探訪者（Wayfarer Scholar）',
        explorer: '日本遺産探検家（Heritage Explorer）',
        master: '日本遺産達人（Master of Nihon）',
      },
      collectedLabel: (visited, total) => `全${total}印中 ${visited}印 拝受済み`,
      stampNow: '御朱印を押す',
      stamped: '拝受済み',
      stampedOn: (date) => `参拝日 ${date}`,
      uncollected: '未訪問',
      downloadCard: '御朱印カードを保存 (PNG)',
      copyProgress: '達成記録をコピー',
      copied: 'コピーしました',
      close: '御朱印帳を閉じる',
    },
    modal: {
      tabOverview: '概要',
      tabTransit: 'アクセス・JRパス',
      tabPhoto: '撮影・混雑ガイド',
      tabBook: '予約・手配',
      entryFee: '入場料',
      nearestStation: '最寄り駅',
      bestSeason: 'ベストシーズン',
      prefecture: '所在地',
      category: '区分',
      inscribedYear: 'ユネスコ登録年',
      history: '歴史モノグラフ',
      feeNotes: '料金の補足',
      visitorTips: '学芸員フィールドノート',
      askAiAboutSite: 'AIガイドに相談',
      close: 'モノグラフを閉じる',
      freeEntryValue: '入場無料（¥0）',
      transitHeading: 'アクセス・JRパス目安',
      jrPassValid: 'JRパス利用可',
      jrPassExtra: '路線バス・私鉄は別途料金',
      localFareEstimate: '現地追加交通費の目安（片道）',
      noExtraLocalFare: '徒歩圏内／JRパス範囲内',
      stationTransfer: '最寄り駅からの所要時間',
      openGoogleMaps: 'Googleマップで開く',
      crowdHeading: '撮影・混雑ガイド',
      quietHours: '静かな時間帯',
      peakHours: '混雑ピーク時間帯',
      goldenHourTip: 'ゴールデンアワー・撮影ポイント',
    },
    etiquette: {
      title: '神社・寺院の参拝マナー',
      subtitle: '世界遺産の社寺を敬意をもって巡るための作法と、現地で役立つ日本語フレーズ集です。',
      tabManners: '参拝マナー',
      tabPhrases: '音声フレーズ集',
      close: '参拝マナーを閉じる',
      audioHint: '各カードの「音声を聞く」を押すと、日本語の標準発音（ja-JP）を再生できます。',
      shrineNoteLabel: '神社とお寺の参拝の違い',
      shrineVsTempleNote:
        '鳥居のある神社（〇〇神社・大社）では「二礼二拍手一礼」で参拝します。一方、お寺（〇〇寺・院）では拍手をせず、胸の前で静かに手を合わせる「合掌」と一礼を行うのが作法です。',
    },
    exportModal: {
      title: '印刷・共有用 マイ旅程サマリー',
      subtitle: 'タクシー運転手や駅員さんにそのまま提示できる日本語表記・最寄り駅・予算一覧です。',
      printPdf: '印刷 / PDF保存',
      copySummary: '旅程をコピー',
      copied: 'コピーしました',
      downloadTxt: 'テキスト保存 (.TXT)',
      close: '書き出し画面を閉じる',
      taxiNote: '提示用トラベルカード — 日本語名・最寄り駅・静かな時間帯・予算目安を一覧化しています。',
      generatedDate: '作成日',
      travelersLabel: (count) => `旅行人数 ${count}名`,
      totalBudgetLabel: '旅行予算の合計目安',
      admissionSubtotal: '入場料小計',
      transitAllowance: '現地交通費・昼食目安',
      localExtraLabel: '現地追加交通費目安',
      quietHoursLabel: '静かな時間帯',
      mapsLinkLabel: 'Googleマップ',
    },
    drawer: {
      title: 'マイ旅程・御朱印帳',
      tabTrip: '旅程と予算',
      tabPassport: '御朱印帳',
      tabGuide: 'AIガイド',
      close: 'ドロワーを閉じる',
      trip: {
        travelers: '旅行人数',
        personUnit: '名',
        admissionTotal: '入場料の合計目安',
        perPerson: '1名あたり',
        includeTransitEst: '現地交通費・昼食目安を含める',
        transitEstNote: '1遺産・1名あたり ¥3,500（現地バス・電車・昼食目安）を加算します',
        grandTotal: '旅行予算の合計目安',
        visitedProgress: '世界遺産めぐり達成度',
        visitedCount: (visited, total) => `${total}件中 ${visited}件 訪問済み`,
        selectedSites: '地方別ルート・保存した遺産',
        groupedByRegion: 'おすすめ新幹線ルート順',
        suggestedStop: (index) => `立ち寄り ${index}`,
        hotelForStop: '周辺の宿',
        trainForStop: '新幹線・鉄道',
        emptyTitle: '旅程はまだ空です',
        emptyDesc: '気になる世界遺産の「旅程に保存」を押すと、地方別にグループ化して予算を自動計算します。',
        remove: '削除',
        clearTrip: '旅程をクリア',
        exportItinerary: '印刷・PDF旅程サマリー',
        optimizeWithAi: 'AIに最適ルートを相談',
        optimizePrompt: (siteNames) =>
          `次の日本の世界遺産をめぐる効率的な鉄道・バス移動ルートとおすすめの回り方を教えてください：${siteNames}`,
      },
      guide: {
        heading: 'AI世界遺産ガイド',
        subtitle: 'アクセス方法、混雑回避、歴史的背景、モデルコースなどを丁寧にご案内します。',
        modeIndicator: '日本語（です・ます調）で回答',
        focusedSiteLabel: '選択中の遺産',
        clearFocus: '選択を解除',
        clearChat: '会話をリセット',
        placeholder: 'アクセス・見どころ・モデルコースなどを質問...',
        send: '送信',
        thinking: '資料を確認しています...',
        welcomeMessage:
          '「日本遺産アトラス」のAIガイドへようこそ。JRパスを使った効率的なアクセス、静かな参拝時間帯、歴史の見どころ、モデルコース作成など、お気軽にご質問ください。',
        quickPrompts: [
          '京都・奈良の3日間モデルコースを作って',
          '紅葉シーズンにおすすめの世界遺産は？',
          '入場無料で行ける世界遺産を教えて',
        ],
        askAboutSitePrompt: (siteName) =>
          `「${siteName}」を訪れる際のおすすめ時間帯、最寄り駅からのアクセス、参拝・見学時のマナーや見どころを教えてください。`,
        errorFallback: '現在AIガイドに接続できませんでした。しばらくしてからもう一度お試しください。',
      },
    },
    footer: {
      tagline: '日本遺産アトラス (Nihon Heritage) — 日英バイリンガル図録',
      note: '記載の入場料および現地交通費は一般的な大人料金の目安です。特別公開や季節により変動する場合があります。',
      sitesIndex: '全12遺産 · 文化遺産・自然遺産',
      credit: '制作：Shweta',
    },
  },
};
