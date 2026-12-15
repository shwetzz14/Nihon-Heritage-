import { useEffect, useState } from 'react';
import { Award, Check, Copy, Download, Stamp, X } from 'lucide-react';
import type { HeritageSite } from '../types/heritage';
import { useLanguage } from '../i18n/LanguageContext';

interface GoshuinPassportModalProps {
  isOpen: boolean;
  onClose: () => void;
  allSites: HeritageSite[];
  visitedIds: string[];
  onToggleVisited: (siteId: string) => void;
}

function HankoSealSvg({
  kanji,
  shape,
  stamped,
}: {
  kanji: string;
  shape: HeritageSite['goshuinShape'];
  stamped: boolean;
}) {
  const chars = Array.from(kanji);
  const strokeColor = stamped ? '#B8332A' : '#B8AC96';

  return (
    <svg
      viewBox="0 0 88 88"
      className={`h-20 w-20 select-none transition-transform duration-300 ${
        stamped ? 'rotate-[-4deg] scale-100' : 'opacity-40'
      }`}
      aria-hidden="true"
    >
      {shape === 'square' && (
        <>
          <rect
            x="8"
            y="8"
            width="72"
            height="72"
            rx="5"
            fill={stamped ? '#B8332A' : 'none'}
            fillOpacity={stamped ? '0.07' : '0'}
            stroke={strokeColor}
            strokeWidth="3"
          />
          <rect
            x="13"
            y="13"
            width="62"
            height="62"
            rx="2.5"
            fill="none"
            stroke={strokeColor}
            strokeWidth="1"
            strokeDasharray={stamped ? undefined : '3 3'}
          />
        </>
      )}
      {shape === 'oval' && (
        <>
          <ellipse
            cx="44"
            cy="44"
            rx="32"
            ry="38"
            fill={stamped ? '#B8332A' : 'none'}
            fillOpacity={stamped ? '0.07' : '0'}
            stroke={strokeColor}
            strokeWidth="3"
          />
          <ellipse
            cx="44"
            cy="44"
            rx="27"
            ry="33"
            fill="none"
            stroke={strokeColor}
            strokeWidth="1"
            strokeDasharray={stamped ? undefined : '3 3'}
          />
        </>
      )}
      {shape === 'octagonal' && (
        <>
          <polygon
            points="28,8 60,8 80,28 80,60 60,80 28,80 8,60 8,28"
            fill={stamped ? '#B8332A' : 'none'}
            fillOpacity={stamped ? '0.07' : '0'}
            stroke={strokeColor}
            strokeWidth="3"
          />
          <polygon
            points="30,13 58,13 75,30 75,58 58,75 30,75 13,58 13,30"
            fill="none"
            stroke={strokeColor}
            strokeWidth="1"
            strokeDasharray={stamped ? undefined : '3 3'}
          />
        </>
      )}

      {/* Traditional Vertical Calligraphy Seal Kanji */}
      {chars.map((char, i) => (
        <text
          key={i}
          x="44"
          y={28 + i * 21}
          textAnchor="middle"
          fontSize="18"
          fontWeight="700"
          fill={strokeColor}
          fontFamily='"Noto Serif JP", Georgia, serif'
        >
          {char}
        </text>
      ))}
    </svg>
  );
}

export function GoshuinPassportModal({
  isOpen,
  onClose,
  allSites,
  visitedIds,
  onToggleVisited,
}: GoshuinPassportModalProps) {
  const { language, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const count = visitedIds.length;
  const total = allSites.length;
  const progressPct = total > 0 ? Math.round((count / total) * 100) : 0;

  const travelerRank =
    count >= 10
      ? t.goshuin.ranks.master
      : count >= 6
      ? t.goshuin.ranks.explorer
      : count >= 3
      ? t.goshuin.ranks.wayfarer
      : t.goshuin.ranks.novice;

  const handleCopyProgress = async () => {
    const stampedNames = allSites
      .filter((s) => visitedIds.includes(s.id))
      .map((s) => `⛩️ ${s.name_jp} (${s.name_en}) [${s.goshuinKanji}]`)
      .join('\n');

    const text = [
      `Nihon Heritage (日本遺産) — ${t.goshuin.title}`,
      `${t.goshuin.rankLabel}: ${travelerRank}`,
      `${t.goshuin.collectedLabel(count, total)} (${progressPct}%)`,
      '',
      stampedNames || (language === 'ja' ? 'まだ押印がありません' : 'No seals collected yet.'),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleDownloadPng = () => {
    const canvas = document.createElement('canvas');
    const width = 1200;
    const height = 860;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Warm Washi background
    ctx.fillStyle = '#F8F5EE';
    ctx.fillRect(0, 0, width, height);

    // Kinari gold archival double border
    ctx.strokeStyle = '#C6B694';
    ctx.lineWidth = 3;
    ctx.strokeRect(24, 24, width - 48, height - 48);
    ctx.strokeStyle = '#DFD6C3';
    ctx.lineWidth = 1;
    ctx.strokeRect(34, 34, width - 68, height - 68);

    // Header text
    ctx.fillStyle = '#B8332A';
    ctx.font = '600 15px monospace';
    ctx.fillText('NIHON HERITAGE · 御朱印帳', 64, 80);

    ctx.fillStyle = '#1C1B18';
    ctx.font = '700 34px Georgia, serif';
    ctx.fillText(t.goshuin.title, 64, 122);

    ctx.fillStyle = '#6B6257';
    ctx.font = '500 18px sans-serif';
    ctx.fillText(`${t.goshuin.rankLabel}: ${travelerRank}   ·   ${t.goshuin.collectedLabel(count, total)}`, 64, 156);

    // Horizontal hairline
    ctx.strokeStyle = '#DFD6C3';
    ctx.beginPath();
    ctx.moveTo(64, 178);
    ctx.lineTo(width - 64, 178);
    ctx.stroke();

    // Draw 12 Stamp Cells (4 cols x 3 rows)
    const cols = 4;
    const cellW = 256;
    const cellH = 192;
    const startX = 68;
    const startY = 204;
    const gapX = 14;
    const gapY = 14;

    allSites.forEach((site, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = startX + col * (cellW + gapX);
      const y = startY + row * (cellH + gapY);
      const stamped = visitedIds.includes(site.id);

      // Cell box
      ctx.fillStyle = stamped ? '#FFFFFF' : '#F3EFE6';
      ctx.fillRect(x, y, cellW, cellH);
      ctx.strokeStyle = stamped ? '#D5C9B1' : '#E5DEC9';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x, y, cellW, cellH);

      // Seal Circle/Square
      const cx = x + cellW / 2;
      const cy = y + 72;
      ctx.save();
      ctx.translate(cx, cy);
      if (stamped) ctx.rotate(-0.07);
      ctx.strokeStyle = stamped ? '#B8332A' : '#C8BFA8';
      ctx.lineWidth = 3;
      ctx.strokeRect(-32, -38, 64, 76);
      ctx.fillStyle = stamped ? '#B8332A' : '#C8BFA8';
      ctx.font = '700 20px serif';
      ctx.textAlign = 'center';
      Array.from(site.goshuinKanji).forEach((ch, ci) => {
        ctx.fillText(ch, 0, -14 + ci * 22);
      });
      ctx.restore();

      // Labels
      ctx.textAlign = 'center';
      ctx.fillStyle = '#1C1B18';
      ctx.font = '600 13px sans-serif';
      const title = language === 'ja' ? site.name_jp : site.name_en;
      const clipped = title.length > 22 ? `${title.slice(0, 21)}…` : title;
      ctx.fillText(clipped, x + cellW / 2, y + 146);

      ctx.fillStyle = stamped ? '#B8332A' : '#8C8375';
      ctx.font = '500 11px monospace';
      ctx.fillText(
        stamped ? `${site.accessionNo} · ${t.goshuin.stamped}` : `${site.accessionNo} · ${t.goshuin.uncollected}`,
        x + cellW / 2,
        y + 170
      );
      ctx.textAlign = 'left';
    });

    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `nihon-heritage-goshuin-passport-${count}of${total}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="goshuin-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-stone-950/65 backdrop-blur-xs"
        aria-hidden="true"
      />

      <div className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#DFD6C3] bg-[#F8F5EE] text-[#1C1B18] shadow-2xl dark:border-[#353028] dark:bg-[#161513] dark:text-[#F5F2EB]">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#DFD6C3] px-6 py-4 dark:border-[#322D26]">
          <div>
            <p className="font-mono-num text-[11px] tracking-widest text-[#B8332A] dark:text-[#F08A7B]">
              DIGITAL GOSHUIN-CHO · 御朱印帳
            </p>
            <h2
              id="goshuin-modal-title"
              className="mt-0.5 font-editorial text-2xl font-semibold text-[#1C1B18] dark:text-[#F5F2EB]"
            >
              {t.goshuin.title}
            </h2>
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              {t.goshuin.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.goshuin.close}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DFD6C3] bg-white text-stone-600 hover:bg-[#F3EEE3] dark:border-[#353028] dark:bg-stone-900 dark:text-stone-300 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Traveler Rank & Progress Bar */}
        <div className="border-b border-[#DFD6C3] bg-[#F2ECE0]/75 px-6 py-4 dark:border-[#322D26] dark:bg-[#1C1A17]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#B8332A]/30 bg-[#B8332A]/10 text-[#B8332A] dark:text-[#F08A7B]">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                  {t.goshuin.rankLabel}
                </p>
                <p className="font-editorial text-xl font-semibold text-[#1C1B18] dark:text-[#F5F2EB]">
                  {travelerRank}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadPng}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#B8332A] px-3.5 text-xs font-medium text-white transition-colors hover:bg-[#9C2921] whitespace-nowrap cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.goshuin.downloadCard}</span>
              </button>
              <button
                type="button"
                onClick={() => void handleCopyProgress()}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#D4C9B3] bg-white px-3.5 text-xs font-medium text-[#1C1B18] transition-colors hover:bg-[#F3EEE3] dark:border-[#3A342B] dark:bg-stone-900 dark:text-[#F5F2EB] whitespace-nowrap cursor-pointer"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[#14532D] dark:text-[#6EE7B7]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{copied ? t.goshuin.copied : t.goshuin.copyProgress}</span>
              </button>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[#7A6642] dark:text-[#C4A86E]">
                {t.goshuin.collectedLabel(count, total)}
              </span>
              <span className="font-mono-num text-stone-500 dark:text-stone-400">
                {progressPct}%
              </span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#DFD6C3] dark:bg-[#2F2B25]">
              <div
                className="h-full rounded-full bg-[#B8332A] transition-all duration-300 dark:bg-[#E06B60]"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* 12-Slot Goshuin Accordion Stamp Grid */}
        <div className="overflow-y-auto px-6 py-6">
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
            {allSites.map((site) => {
              const stamped = visitedIds.includes(site.id);
              const primary = language === 'ja' ? site.name_jp : site.name_en;

              return (
                <button
                  key={site.id}
                  type="button"
                  onClick={() => onToggleVisited(site.id)}
                  aria-pressed={stamped}
                  className={`group flex flex-col items-center justify-between rounded-xl border p-4 text-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A] ${
                    stamped
                      ? 'border-[#C6B694] bg-white shadow-xs hover:border-[#B8332A]/60 dark:border-[#4A4235] dark:bg-[#1E1C19]'
                      : 'border-dashed border-[#D8CEBA] bg-[#F4EFE4]/60 hover:border-[#B8332A]/40 hover:bg-white dark:border-[#322D26] dark:bg-[#141311] dark:hover:bg-[#1B1917]'
                  }`}
                >
                  <span className="font-mono-num text-[10px] tracking-widest text-[#8B7347] dark:text-[#C4A86E]">
                    {site.accessionNo}
                  </span>

                  <div className="my-2">
                    <HankoSealSvg
                      kanji={site.goshuinKanji}
                      shape={site.goshuinShape}
                      stamped={stamped}
                    />
                  </div>

                  <div className="w-full">
                    <p className="font-editorial text-sm font-semibold leading-snug text-[#1C1B18] dark:text-[#F5F2EB] line-clamp-2">
                      {primary}
                    </p>
                    <p
                      className={`mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium ${
                        stamped
                          ? 'text-[#B8332A] dark:text-[#F08A7B]'
                          : 'text-stone-500 group-hover:text-[#B8332A] dark:text-stone-400'
                      }`}
                    >
                      <Stamp className="h-3 w-3" aria-hidden="true" />
                      <span>{stamped ? t.goshuin.stamped : t.goshuin.stampNow}</span>
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
