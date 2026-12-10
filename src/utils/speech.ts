/** Đọc thành tiếng bằng giọng tiếng Việt có sẵn trên thiết bị (Web Speech API). */
export function canSpeak(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeech(): void {
  if (canSpeak()) window.speechSynthesis.cancel();
}

export function speakParts(parts: string[], onEnd: () => void): void {
  if (!canSpeak()) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const voice = synth.getVoices().find((v) => v.lang.toLowerCase().startsWith('vi'));
  parts
    .filter((t) => t.trim().length > 0)
    .forEach((text, i, arr) => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'vi-VN';
      if (voice) u.voice = voice;
      u.rate = 0.9;
      if (i === arr.length - 1) {
        u.onend = onEnd;
        u.onerror = onEnd;
      }
      synth.speak(u);
    });
}
