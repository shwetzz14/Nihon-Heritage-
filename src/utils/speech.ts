type SpeechListener = (speakingKey: string | null) => void;

let currentSpeakingKey: string | null = null;
const listeners = new Set<SpeechListener>();

function notify() {
  listeners.forEach((fn) => fn(currentSpeakingKey));
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

export function subscribeSpeech(listener: SpeechListener): () => void {
  listeners.add(listener);
  listener(currentSpeakingKey);
  return () => {
    listeners.delete(listener);
  };
}

function selectJapaneseVoice(): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const exact = voices.find(
    (v) => v.lang.toLowerCase() === 'ja-jp' && /google|kyoko|otoya|haruka|nanami|sayaka/i.test(v.name)
  );
  if (exact) return exact;

  const langMatch = voices.find((v) => v.lang.toLowerCase() === 'ja-jp');
  if (langMatch) return langMatch;

  return voices.find((v) => v.lang.toLowerCase().startsWith('ja')) ?? null;
}

export function stopJapaneseSpeech(): void {
  if (!isSpeechSupported()) return;
  window.speechSynthesis.cancel();
  currentSpeakingKey = null;
  notify();
}

export function speakJapanese(text: string, key: string): void {
  if (!isSpeechSupported()) return;

  // Clicking the currently speaking button stops playback cleanly
  if (currentSpeakingKey === key) {
    stopJapaneseSpeech();
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP';
  utterance.rate = 0.92;
  utterance.pitch = 1.0;

  const voice = selectJapaneseVoice();
  if (voice) {
    utterance.voice = voice;
  }

  currentSpeakingKey = key;
  notify();

  utterance.onend = () => {
    if (currentSpeakingKey === key) {
      currentSpeakingKey = null;
      notify();
    }
  };

  utterance.onerror = () => {
    if (currentSpeakingKey === key) {
      currentSpeakingKey = null;
      notify();
    }
  };

  window.speechSynthesis.speak(utterance);
}
