import { useEffect, useState } from 'react';
import type { ArchivalPlateVariant, HeritageSite } from '../types/heritage';
import { useLanguage } from '../i18n/LanguageContext';

interface ArchivalPlateProps {
  variant: ArchivalPlateVariant;
  accessionNo: string;
  caption: string;
}

function PlateIllustration({ variant }: { variant: ArchivalPlateVariant }) {
  switch (variant) {
    case 'hiroshima':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="hiro-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.06" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.01" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#hiro-sky)" />
          {/* Quiet horizon & river reflection lines */}
          <line x1="28" y1="226" x2="372" y2="226" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
          <line x1="60" y1="242" x2="340" y2="242" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
          <line x1="110" y1="256" x2="290" y2="256" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" />
          {/* Dome skeletal ribs */}
          <path d="M158 134 C158 84, 242 84, 242 134" fill="none" stroke="#B43423" strokeWidth="1.75" />
          <path d="M174 134 C174 92, 226 92, 226 134" fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" />
          <path d="M188 134 C188 96, 212 96, 212 134" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
          <line x1="200" y1="86" x2="200" y2="134" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1" />
          <line x1="162" y1="114" x2="238" y2="114" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />
          {/* Classical facade */}
          <rect x="130" y="134" width="140" height="92" fill="none" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.25" />
          <rect x="92" y="160" width="38" height="66" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.1" />
          <rect x="270" y="160" width="38" height="66" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.1" />
          {/* Arched windows */}
          {[148, 174, 200, 226, 252].map((x) => (
            <path
              key={x}
              d={`M${x - 6} 182 V158 A6 6 0 0 1 ${x + 6} 158 V182`}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
          ))}
          {[148, 174, 200, 226, 252].map((x) => (
            <rect
              key={`low-${x}`}
              x={x - 5}
              y="196"
              width="10"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
          ))}
        </svg>
      );
    case 'nara':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          {/* Todai-ji Great Buddha Hall elevation */}
          <line x1="32" y1="228" x2="368" y2="228" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
          {/* Upper curved hip-and-gable roof with golden shibi */}
          <path d="M96 124 Q200 72 304 124" fill="none" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.5" />
          <path d="M132 98 L268 98" stroke="#B43423" strokeWidth="2" />
          <path d="M132 98 L126 84 M268 98 L274 84" stroke="#B43423" strokeWidth="1.8" />
          <path d="M84 128 Q200 116 316 128" fill="none" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.2" />
          {/* Lower roof & karahafu gable */}
          <path d="M68 170 Q200 154 332 170" fill="none" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.4" />
          <path d="M164 162 Q200 132 236 162" fill="none" stroke="#B43423" strokeWidth="1.5" />
          {/* Timber bays */}
          <rect x="92" y="170" width="216" height="58" fill="none" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.2" />
          {[122, 152, 182, 218, 248, 278].map((x) => (
            <line key={x} x1={x} y1="170" x2={x} y2="228" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.1" />
          ))}
          {/* Stone lantern foreground detail */}
          <line x1="200" y1="196" x2="200" y2="228" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.2" />
          <polygon points="190,196 210,196 200,186" fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1" />
        </svg>
      );
    case 'nikko':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          {/* Cedar trunks */}
          {[56, 84, 316, 344].map((x) => (
            <line key={x} x1={x} y1="40" x2={x} y2="232" stroke="currentColor" strokeOpacity="0.18" strokeWidth="2.5" />
          ))}
          {/* Yomeimon ornate gate silhouette */}
          <line x1="36" y1="232" x2="364" y2="232" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
          <path d="M112 118 Q200 84 288 118" fill="none" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.6" />
          <path d="M126 154 Q200 138 274 154" fill="none" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.3" />
          <path d="M168 150 Q200 124 232 150" fill="none" stroke="#B43423" strokeWidth="1.6" />
          <rect x="140" y="154" width="120" height="78" fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.2" />
          {/* Gateway pillars */}
          {[162, 184, 216, 238].map((x) => (
            <line key={x} x1={x} y1="154" x2={x} y2="232" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
          ))}
          <rect x="184" y="176" width="32" height="56" fill="none" stroke="#B43423" strokeOpacity="0.7" strokeWidth="1.2" />
          {/* Decorative clouds */}
          <path d="M62 84 Q88 72 114 84" fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
          <path d="M286 78 Q312 66 338 78" fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
        </svg>
      );
    case 'kii':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          {/* Layered Kii mountain ridges */}
          <path d="M24 200 Q108 112 192 174 T376 140" fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.2" />
          <path d="M24 220 Q124 146 218 196 T376 178" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.3" />
          {/* Nachi Waterfall vertical silver lines */}
          <line x1="256" y1="88" x2="256" y2="228" stroke="currentColor" strokeOpacity="0.55" strokeWidth="2" />
          <line x1="262" y1="92" x2="262" y2="228" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
          <line x1="251" y1="96" x2="251" y2="228" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
          {/* Three-story vermilion pagoda of Seiganto-ji */}
          <path d="M138 114 L182 114 M130 142 L190 142 M122 170 L198 170" stroke="#B43423" strokeWidth="2.2" />
          <line x1="160" y1="86" x2="160" y2="114" stroke="#B43423" strokeWidth="1.5" />
          <rect x="142" y="114" width="36" height="96" fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.2" />
          {/* Winding stone pilgrimage trail */}
          <path d="M68 250 Q140 222 196 236 T322 232" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeDasharray="4 4" strokeWidth="1.2" />
        </svg>
      );
    case 'shiretoko':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          {/* Volcanic mountain range (Mt. Rausu) */}
          <path
            d="M28 196 L96 132 L144 154 L206 88 L266 146 L316 118 L372 196"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.6"
            strokeWidth="1.5"
          />
          <path d="M180 116 L206 88 L228 110 L212 118 L202 106 L192 120 Z" fill="currentColor" fillOpacity="0.08" />
          {/* Sea of Okhotsk horizon */}
          <line x1="28" y1="196" x2="372" y2="196" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
          {/* Geometric drift ice floes */}
          <polygon points="58,218 118,212 130,224 68,228" fill="none" stroke="#1E3A8A" strokeOpacity="0.65" strokeWidth="1.2" />
          <polygon points="154,228 238,220 248,236 164,240" fill="none" stroke="#1E3A8A" strokeOpacity="0.55" strokeWidth="1.2" />
          <polygon points="268,214 342,208 352,222 280,224" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.1" />
          <polygon points="102,248 186,244 194,256 112,258" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />
        </svg>
      );
    case 'ryukyu':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          {/* Curved coral-limestone Gusuku fortress walls */}
          <path d="M36 226 Q130 176 218 196 T364 166" fill="none" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.75" />
          <path d="M36 242 Q132 196 220 214 T364 186" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.1" />
          {/* Arched stone gate */}
          <path d="M174 226 V186 A26 26 0 0 1 226 186 V226" fill="none" stroke="#B43423" strokeWidth="1.8" />
          <path d="M184 226 V190 A16 16 0 0 1 216 190 V226" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
          {/* Shurijo tiled roofline above */}
          <path d="M124 128 Q200 102 276 128" fill="none" stroke="#B43423" strokeWidth="1.6" />
          <path d="M142 152 Q200 138 258 152" fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.2" />
          <rect x="150" y="128" width="100" height="24" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
          {/* Ocean horizon waves */}
          <path d="M36 258 Q68 250 100 258 T164 258 T228 258 T292 258 T356 258" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
        </svg>
      );
  }
}

export function ArchivalPlate({ variant, accessionNo, caption }: ArchivalPlateProps) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F2ECE0] text-[#1C1B18] transition-transform duration-500 ease-out group-hover:scale-[1.03] dark:bg-[#1C1A17] dark:text-[#EAE3D5]">
      {/* Subtle Kinari gold museum archival hairline frame */}
      <div className="pointer-events-none absolute inset-3 border border-[#A88B56]/30 dark:border-[#C4A86E]/25" />
      <div className="relative z-10 flex items-center justify-between px-6 pt-5 text-[11px] font-mono-num tracking-widest text-[#7A6642] dark:text-[#C4A86E]">
        <span>{accessionNo}</span>
        <span>UNESCO · JP</span>
      </div>
      <div className="relative z-10 flex-1 px-4 py-1">
        <PlateIllustration variant={variant} />
      </div>
      <div className="relative z-10 px-6 pb-4 text-[11px] italic text-stone-500 dark:text-stone-400 truncate">
        {caption}
      </div>
    </div>
  );
}

interface SiteMediaFrameProps {
  site: HeritageSite;
  aspectClass?: string;
}

export function SiteMediaFrame({
  site,
  aspectClass = 'aspect-[4/3]',
  showBadge = true,
}: SiteMediaFrameProps & { showBadge?: boolean }) {
  const { language, t } = useLanguage();
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [site.imageUrl]);

  const altText =
    language === 'ja'
      ? `${site.name_jp}（${site.prefecture_jp}）`
      : `${site.name_en} in ${site.prefecture_en}`;

  const caption =
    language === 'ja'
      ? `${site.accessionNo} — ${site.name_jp}`
      : `${site.accessionNo} — ${site.name_en}`;

  const yearRegionBadge = `${t.card.inscribed(site.inscribedYear)} · ${t.regions[site.region]}`;

  if (site.imageUrl && !imgFailed) {
    return (
      <div className={`relative w-full overflow-hidden bg-[#EAE3D5] dark:bg-stone-800 ${aspectClass}`}>
        <img
          src={site.imageUrl}
          alt={altText}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        {/* Inner Archival Hairline Border */}
        <div className="pointer-events-none absolute inset-3 rounded-[4px] border border-[#F7F4EC]/40" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141311]/65 via-transparent to-black/20" />
        {showBadge && (
          <span className="pointer-events-none absolute left-5 top-5 rounded-full border border-[#F7F4EC]/35 bg-[#1C1B18]/70 px-3 py-1 font-mono-num text-[10px] font-medium tracking-wider text-[#F7F4EC] backdrop-blur-sm">
            {yearRegionBadge}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`relative w-full overflow-hidden ${aspectClass}`}>
      <ArchivalPlate
        variant={site.plateVariant ?? 'nara'}
        accessionNo={yearRegionBadge}
        caption={caption}
      />
    </div>
  );
}
