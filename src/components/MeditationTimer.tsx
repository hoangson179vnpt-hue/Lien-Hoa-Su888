import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { playSingingBowl } from '../utils/sound';

const PRESETS = [5, 10, 15, 20, 30];

function format(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/** Đồng hồ ngồi thiền: chuông vang khi bắt đầu và khi hết giờ. */
export function MeditationTimer() {
  const [minutes, setMinutes] = useState(10);
  const [remaining, setRemaining] = useState(10 * 60);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const endAtRef = useRef(0);
  const wakeLockRef = useRef<{ release: () => Promise<void> } | null>(null);

  const releaseWake = () => {
    void wakeLockRef.current?.release().catch(() => undefined);
    wakeLockRef.current = null;
  };

  const requestWake = async () => {
    try {
      const nav = navigator as unknown as {
        wakeLock?: { request: (t: 'screen') => Promise<{ release: () => Promise<void> }> };
      };
      wakeLockRef.current = (await nav.wakeLock?.request('screen')) ?? null;
    } catch {
      // Không giữ được màn hình sáng thì thôi, đồng hồ vẫn chạy.
    }
  };

  useEffect(() => {
    if (!running) return;
    const tick = () => {
      const left = Math.max(0, Math.round((endAtRef.current - Date.now()) / 1000));
      setRemaining(left);
      if (left <= 0) {
        setRunning(false);
        setDone(true);
        playSingingBowl();
        releaseWake();
      }
    };
    const id = window.setInterval(tick, 500);
    document.addEventListener('visibilitychange', tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [running]);

  useEffect(() => releaseWake, []);

  const start = () => {
    endAtRef.current = Date.now() + remaining * 1000;
    setDone(false);
    setRunning(true);
    playSingingBowl();
    void requestWake();
  };

  const pause = () => {
    setRunning(false);
    releaseWake();
  };

  const reset = (m = minutes) => {
    setRunning(false);
    setDone(false);
    setRemaining(m * 60);
    releaseWake();
  };

  const pickMinutes = (m: number) => {
    setMinutes(m);
    reset(m);
  };

  return (
    <section id="thien-dinh" aria-labelledby="thien-dinh-heading" className="scroll-mt-20 pb-16">
      <div className="mx-auto max-w-[900px] px-6">
        <div className="lotus-card rounded-2xl border border-[#E6DFD3] p-6 text-center lg:p-10">
          <p className="text-xs font-medium tracking-wide text-[#A16207]">Ngồi Thiền</p>
          <h2
            id="thien-dinh-heading"
            className="editorial-balance mt-2 font-serif text-3xl font-semibold leading-tight text-[#8B5E0F] sm:text-4xl"
          >
            Hẹn Giờ Thiền
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#57534E]">
            Chọn thời gian, bấm bắt đầu. Chuông ngân lên khi bắt đầu và khi hết giờ. Hãy để màn hình sáng trong lúc
            ngồi.
          </p>

          <div role="group" aria-label="Chọn số phút" className="mt-6 flex flex-wrap justify-center gap-2">
            {PRESETS.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => pickMinutes(m)}
                aria-pressed={minutes === m}
                className={`cursor-pointer rounded-lg border px-4 py-2 text-sm font-medium ${
                  minutes === m
                    ? 'border-[#78350F] bg-[#78350F] text-[#FBF9F5]'
                    : 'border-[#D6CEBE] bg-[#FBF9F5] text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {m} phút
              </button>
            ))}
          </div>

          <p
            role="timer"
            aria-live="off"
            className="mt-8 font-serif text-6xl font-semibold tabular-nums text-[#7A1F1F] sm:text-7xl"
          >
            {format(remaining)}
          </p>
          <p role="status" className="mt-2 min-h-6 text-sm text-[#57534E]">
            {done ? 'Hết giờ. Hít một hơi thở sâu rồi từ từ mở mắt.' : running ? 'Đang ngồi thiền…' : ''}
          </p>

          <div className="mt-4 flex items-center justify-center gap-3">
            {running ? (
              <button
                type="button"
                onClick={pause}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#78350F] px-6 py-3 text-sm font-medium text-[#FBF9F5] hover:bg-[#5E290B]"
              >
                <Pause className="h-4 w-4" /> Tạm dừng
              </button>
            ) : (
              <button
                type="button"
                onClick={start}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#78350F] px-6 py-3 text-sm font-medium text-[#FBF9F5] hover:bg-[#5E290B]"
              >
                <Play className="h-4 w-4" /> {remaining < minutes * 60 && !done ? 'Tiếp tục' : 'Bắt đầu'}
              </button>
            )}
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-5 py-3 text-sm font-medium text-[#57534E] hover:text-[#1C1917]"
            >
              <RotateCcw className="h-4 w-4" /> Làm lại
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
