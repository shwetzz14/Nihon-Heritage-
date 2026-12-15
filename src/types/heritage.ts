export type Language = 'en' | 'ja';
export type Currency = 'JPY' | 'INR' | 'USD';
export type Theme = 'light' | 'dark';
export type SiteCategory = 'cultural' | 'natural';
export type FilterMode = 'all' | 'cultural' | 'natural' | 'free' | 'trip' | 'visited';
export type SeasonKey = 'spring' | 'summer' | 'autumn' | 'winter';
export type SeasonFilter = 'all' | SeasonKey;
export type ViewMode = 'grid' | 'magazine' | 'map';
export type SortMode = 'year' | 'fee' | 'name';
export type VisitedStampsMap = Record<string, string>;
export type RegionId =
  | 'all'
  | 'hokkaido'
  | 'kanto'
  | 'chubu'
  | 'kansai'
  | 'chugoku'
  | 'kyushu';

export type ArchivalPlateVariant =
  | 'hiroshima'
  | 'nara'
  | 'nikko'
  | 'kii'
  | 'shiretoko'
  | 'ryukyu';

export interface SeasonDetail {
  rating: 1 | 2 | 3 | 4 | 5;
  note_en: string;
  note_jp: string;
}

export interface HeritageSite {
  id: string;
  accessionNo: string;
  category: SiteCategory;
  region: Exclude<RegionId, 'all'>;
  inscribedYear: number;
  entryFeeJpy: number;
  isFreeEntry: boolean;
  imageUrl?: string;
  plateVariant?: ArchivalPlateVariant;

  // Coordinates, Stylized SVG Map Pin Position & JR Transit / Access
  lat: number;
  lng: number;
  mapX: number;
  mapY: number;
  jrPassCovered: boolean;
  localFareExtraJpy: number;
  transit_time_en: string;
  transit_time_jp: string;
  transit_note_en: string;
  transit_note_jp: string;

  // Crowd & Best Photo Guide
  quiet_hours_en: string;
  quiet_hours_jp: string;
  peak_hours_en: string;
  peak_hours_jp: string;
  photo_tip_en: string;
  photo_tip_jp: string;

  // Seasonal Beauty & Weather Ratings
  bestSeasonKey: SeasonKey;
  seasons: Record<SeasonKey, SeasonDetail>;

  // Digital Goshuin Calligraphy Stamp Metadata
  goshuinKanji: string;
  goshuinShape: 'square' | 'oval' | 'octagonal';

  // English fields
  name_en: string;
  prefecture_en: string;
  summary_en: string;
  history_en: string;
  fee_notes_en: string;
  nearest_station_en: string;
  best_season_en: string;
  visitor_tips_en: string[];

  // Japanese fields
  name_jp: string;
  prefecture_jp: string;
  summary_jp: string;
  history_jp: string;
  fee_notes_jp: string;
  nearest_station_jp: string;
  best_season_jp: string;
  visitor_tips_jp: string[];
}

export interface ItineraryDayPlan {
  dayNumber: number;
  regionTitle: string;
  baseCity: string;
  hotelSearchQuery: string;
  siteIds: string[];
  shinkansenNote: string;
  estimatedTrainJpy: number;
  pacingTip: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: number;
}
