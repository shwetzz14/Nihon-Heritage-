import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

interface GuideRequestBody {
  messages: Array<{ role: 'user' | 'assistant'; text: string }>;
  language: 'en' | 'ja';
  currency: 'JPY' | 'INR' | 'USD';
  tripSites?: Array<{
    name_en: string;
    name_jp: string;
    prefecture_en: string;
    prefecture_jp: string;
    entryFeeJpy: number;
  }>;
  visitedSiteNames?: string[];
  focusedSite?: {
    name_en: string;
    name_jp: string;
    prefecture_en: string;
    prefecture_jp: string;
    nearest_station_en: string;
    nearest_station_jp: string;
    entryFeeJpy: number;
    best_season_en: string;
    best_season_jp: string;
  } | null;
}

interface ItineraryRequestBody {
  sites: Array<{
    id: string;
    name_en: string;
    name_jp: string;
    prefecture_en: string;
    prefecture_jp: string;
    region: string;
    nearest_station_en: string;
    nearest_station_jp: string;
    entryFeeJpy: number;
    localFareExtraJpy: number;
    jrPassCovered: boolean;
    lat: number;
    lng: number;
  }>;
  language: 'en' | 'ja';
  currency: 'JPY' | 'INR' | 'USD';
  travelers: number;
}

function buildSystemInstruction(body: GuideRequestBody): string {
  const isJa = body.language === 'ja';
  const tripSummary =
    body.tripSites && body.tripSites.length > 0
      ? body.tripSites
          .map((s) =>
            isJa
              ? `- ${s.name_jp}（${s.prefecture_jp} / 入場料 ¥${s.entryFeeJpy.toLocaleString()}）`
              : `- ${s.name_en} (${s.prefecture_en}, Entry: ¥${s.entryFeeJpy.toLocaleString()})`
          )
          .join('\n')
      : isJa
      ? '（まだ旅程に遺産が追加されていません）'
      : '(No sites added to the itinerary yet)';

  const visitedSummary =
    body.visitedSiteNames && body.visitedSiteNames.length > 0
      ? body.visitedSiteNames.join(', ')
      : isJa
      ? 'なし'
      : 'None';

  const focusContext = body.focusedSite
    ? isJa
      ? `\n現在ユーザーが詳細を閲覧している遺産:\n- 名称: ${body.focusedSite.name_jp} (${body.focusedSite.name_en})\n- 所在地: ${body.focusedSite.prefecture_jp}\n- 最寄り駅: ${body.focusedSite.nearest_station_jp}\n- 入場料目安: ¥${body.focusedSite.entryFeeJpy.toLocaleString()}\n- ベストシーズン: ${body.focusedSite.best_season_jp}\n`
      : `\nFocused site currently being viewed:\n- Name: ${body.focusedSite.name_en} (${body.focusedSite.name_jp})\n- Location: ${body.focusedSite.prefecture_en}\n- Nearest Station: ${body.focusedSite.nearest_station_en}\n- Typical Entry Fee: ¥${body.focusedSite.entryFeeJpy.toLocaleString()}\n- Best Season: ${body.focusedSite.best_season_en}\n`
    : '';

  if (isJa) {
    return `あなたは「日本世界遺産アトラス」の専属AI世界遺産ガイドです。
必ず丁寧な日本語（です・ます調）で、簡潔かつ品のある学芸員のようなトーンで回答してください。
ユーザーが英語など他言語で明示的に翻訳を求めない限り、回答は自然な日本語（です・ます調）で統一してください。

ユーザーの設定:
- 表示通貨: ${body.currency}
- 現在の旅程リスト:
${tripSummary}
- 訪問済みの遺産: ${visitedSummary}
${focusContext}
回答ガイドライン:
- 交通アクセス（最寄り駅・所要時間）、ベストシーズン、歴史的見どころ、予算の目安、混雑回避のコツを具体的に提案してください。
- 回答は読みやすい段落や箇条書きで整理し、長すぎない実用的なボリューム（200〜400文字程度を目安）にしてください。`;
  }

  return `You are the dedicated AI Heritage Guide for the "Japan Heritage Atlas".
Respond in clear, warm, curatorial English with practical travel expertise on Japan's UNESCO World Heritage Sites.

User Context:
- Preferred Currency: ${body.currency}
- Current Itinerary Sites:
${tripSummary}
- Visited Sites: ${visitedSummary}
${focusContext}
Guidelines:
- Offer specific, accurate advice on rail access (stations and transit routes), seasonal timing, cultural etiquette, historical highlights, and realistic admission budgeting.
- Keep responses concise, structured, and easy to scan (roughly 120–240 words unless a multi-day itinerary is requested).`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/guide', async (req, res) => {
    try {
      const body = req.body as GuideRequestBody;
      if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
        return res.status(400).json({ error: 'Messages array is required.' });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error:
            body.language === 'ja'
              ? 'AIガイドを利用するには、Settings > Secrets で GEMINI_API_KEY を設定してください。'
              : 'GEMINI_API_KEY is not configured. Please check Settings > Secrets to enable the AI Heritage Guide.',
        });
      }

      const systemInstruction = buildSystemInstruction(body);
      const contents = body.messages.slice(-12).map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: String(m.text || '').slice(0, 2000) }],
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        return res.status(502).json({
          error:
            body.language === 'ja'
              ? 'AIガイドから回答を取得できませんでした。もう一度お試しください。'
              : 'No response was returned from the AI Heritage Guide. Please try again.',
        });
      }

      return res.json({ reply: replyText });
    } catch (err: unknown) {
      console.error('AI Guide API error:', err);
      const message = err instanceof Error ? err.message : 'Unknown error';
      const status =
        message.includes('403') || message.includes('PERMISSION_DENIED')
          ? 403
          : message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
          ? 429
          : 500;
      return res.status(status).json({
        error:
          status === 403
            ? 'API key permission error. Please verify your GEMINI_API_KEY in Settings > Secrets.'
            : status === 429
            ? 'Rate limit reached. Please wait a moment and try again.'
            : 'Unable to reach the AI Heritage Guide right now. Please try again shortly.',
      });
    }
  });

  app.post('/api/itinerary', async (req, res) => {
    try {
      const body = req.body as ItineraryRequestBody;
      if (!body || !Array.isArray(body.sites) || body.sites.length === 0) {
        return res.status(400).json({
          error:
            body?.language === 'ja'
              ? '日程を作成する世界遺産を1件以上選択してください。'
              : 'Please add at least one heritage site to generate a day-by-day plan.',
        });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error:
            body.language === 'ja'
              ? 'AI日程作成を利用するには、Settings > Secrets で GEMINI_API_KEY を設定してください。'
              : 'GEMINI_API_KEY is not configured. Please check Settings > Secrets to enable the AI Day-by-Day Route Builder.',
        });
      }

      const isJa = body.language === 'ja';
      const sitesList = body.sites.slice(0, 12);
      const validIds = new Set(sitesList.map((s) => s.id));

      const siteLines = sitesList
        .map(
          (s) =>
            `- id="${s.id}" | ${s.name_en} (${s.name_jp}) | region=${s.region} | prefecture=${s.prefecture_en} (${s.prefecture_jp}) | lat=${s.lat}, lng=${s.lng} | station=${s.nearest_station_en} | entryFeeJpy=${s.entryFeeJpy} | localFareExtraJpy=${s.localFareExtraJpy} | jrPassCovered=${s.jrPassCovered}`
        )
        .join('\n');

      const systemInstruction = isJa
        ? `あなたは日本の新幹線・鉄道網に精通した「日本遺産アトラス」の旅程プランナーです。
与えられた世界遺産リストを、地理的距離と新幹線・特急の動線（例：京都＋奈良＋姫路の関西圏、広島＋厳島の中国圏など）に基づいて移動時間を最小化する日別ルートに最適編成してください。
すべてのテキスト出力は自然で丁寧な日本語（です・ます調）で記述してください。ただし hotelSearchQuery のみ、Booking.com 検索に適した英語の拠点都市名（例："Kyoto Station", "Hiroshima", "Kanazawa", "Nikko"）にしてください。
estimatedTrainJpy は「その1日に1人あたりかかる新幹線・鉄道・現地バスの交通費目安（日本円の整数、例：1800〜14500）」を現実的に見積もってください。
与えられたすべての id を漏れなく、重複なく siteIds に割り当ててください。`
        : `You are an expert Japan rail & UNESCO heritage itinerary planner for "Nihon Heritage".
Organize the provided UNESCO sites into an optimal geographic day-by-day route that minimizes Shinkansen and regional rail backtracking (for example, clustering Kyoto + Nara + Himeji in Kansai, or Hiroshima + Itsukushima in Chugoku).
Respond in crisp, practical English. Set hotelSearchQuery to a clean city or station name ideal for Booking.com (e.g. "Kyoto Station", "Hiroshima", "Kanazawa", "Nikko").
Set estimatedTrainJpy to a realistic per-person daily rail/bus fare estimate in JPY (integer, e.g. 1800 to 14500).
Include every provided site id exactly once across the days.`;

      const userPrompt = isJa
        ? `旅行人数: ${Math.max(1, Math.min(12, Number(body.travelers) || 2))}名\n選択された世界遺産:\n${siteLines}\n\nこれらを移動効率のよい日別プランに編成し、指定のJSON形式で返してください。`
        : `Travelers: ${Math.max(1, Math.min(12, Number(body.travelers) || 2))}\nSelected UNESCO Sites:\n${siteLines}\n\nOrganize these into the most geographically efficient day-by-day route in the requested JSON format.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: userPrompt,
        config: {
          systemInstruction,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              days: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    dayNumber: { type: Type.INTEGER },
                    regionTitle: { type: Type.STRING },
                    baseCity: { type: Type.STRING },
                    hotelSearchQuery: { type: Type.STRING },
                    siteIds: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    shinkansenNote: { type: Type.STRING },
                    estimatedTrainJpy: { type: Type.INTEGER },
                    pacingTip: { type: Type.STRING },
                  },
                  required: [
                    'dayNumber',
                    'regionTitle',
                    'baseCity',
                    'hotelSearchQuery',
                    'siteIds',
                    'shinkansenNote',
                    'estimatedTrainJpy',
                    'pacingTip',
                  ],
                },
              },
            },
            required: ['days'],
          },
        },
      });

      const rawText = response.text?.trim();
      if (!rawText) {
        return res.status(502).json({
          error: isJa
            ? 'AI日程プランを取得できませんでした。もう一度お試しください。'
            : 'No route plan was returned by the AI planner. Please try again.',
        });
      }

      const parsed = JSON.parse(rawText) as {
        days?: Array<{
          dayNumber: number;
          regionTitle: string;
          baseCity: string;
          hotelSearchQuery: string;
          siteIds: string[];
          shinkansenNote: string;
          estimatedTrainJpy: number;
          pacingTip: string;
        }>;
      };

      if (!parsed || !Array.isArray(parsed.days) || parsed.days.length === 0) {
        return res.status(502).json({
          error: isJa
            ? 'AI日程の形式を解析できませんでした。もう一度お試しください。'
            : 'Unable to parse the generated itinerary. Please try again.',
        });
      }

      const sanitizedDays = parsed.days
        .map((day, idx) => ({
          dayNumber: typeof day.dayNumber === 'number' && day.dayNumber > 0 ? day.dayNumber : idx + 1,
          regionTitle: String(day.regionTitle || '').trim(),
          baseCity: String(day.baseCity || '').trim(),
          hotelSearchQuery: String(day.hotelSearchQuery || day.baseCity || 'Japan').trim(),
          siteIds: Array.isArray(day.siteIds)
            ? day.siteIds.filter((id) => validIds.has(id))
            : [],
          shinkansenNote: String(day.shinkansenNote || '').trim(),
          estimatedTrainJpy: Math.max(0, Math.round(Number(day.estimatedTrainJpy) || 0)),
          pacingTip: String(day.pacingTip || '').trim(),
        }))
        .filter((d) => d.siteIds.length > 0);

      if (sanitizedDays.length === 0) {
        return res.status(502).json({
          error: isJa
            ? '選択された遺産を含む日程を生成できませんでした。もう一度お試しください。'
            : 'The generated plan did not match your selected sites. Please try again.',
        });
      }

      return res.json({ days: sanitizedDays });
    } catch (err: unknown) {
      console.error('AI Itinerary API error:', err);
      const message = err instanceof Error ? err.message : 'Unknown error';
      const status =
        message.includes('403') || message.includes('PERMISSION_DENIED')
          ? 403
          : message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
          ? 429
          : 500;
      return res.status(status).json({
        error:
          status === 403
            ? 'API key permission error. Please verify your GEMINI_API_KEY in Settings > Secrets.'
            : status === 429
            ? 'Rate limit reached. Please wait a moment and try again.'
            : 'Unable to generate your day-by-day plan right now. Please try again shortly.',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Japan Heritage Atlas running on http://localhost:${PORT}`);
  });
}

startServer();
