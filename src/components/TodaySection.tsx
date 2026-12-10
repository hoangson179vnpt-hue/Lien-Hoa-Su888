import { useMemo, useState } from 'react';
import { CalendarDays, Share2 } from 'lucide-react';
import {
  dailyReflection,
  formatLunar,
  lunarOf,
  upcomingEvents,
  weekdayName,
} from '../utils/buddhistCalendar';

function formatSolar(d: Date): string {
  return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
}

function daysLabel(n: number): string {
  if (n === 0) return 'Hôm nay';
  if (n === 1) return 'Ngày mai';
  return `Còn ${n} ngày`;
}

/** Lời nhắc mỗi ngày kèm lịch Phật giáo: ngày âm, mùng một, rằm, các ngày vía sắp tới. */
export function TodaySection() {
  const today = useMemo(() => new Date(), []);
  const lunar = useMemo(() => lunarOf(today), [today]);
  const reflection = useMemo(() => dailyReflection(today), [today]);
  const events = useMemo(() => upcomingEvents(today, 6), [today]);
  const [shareNote, setShareNote] = useState('');

  const handleShare = async () => {
    const text = `“${reflection}”\n— Góc An Nhiên`;
    const url = typeof window !== 'undefined' ? window.location.origin : '';
    try {
      if (typeof navigator !== 'undefined' && 'share' in navigator) {
        await navigator.share({ title: 'Góc An Nhiên', text, url });
        return;
      }
      await navigator.clipboard.writeText(`${text}\n${url}`);
      setShareNote('Đã sao chép, bạn dán vào tin nhắn để gửi.');
    } catch {
      setShareNote('Không chia sẻ được, bạn thử lại nhé.');
    }
    window.setTimeout(() => setShareNote(''), 3500);
  };

  return (
    <section id="hom-nay" aria-labelledby="hom-nay-heading" className="scroll-mt-20 pb-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="lotus-card grid grid-cols-1 gap-8 rounded-2xl border border-[#E6DFD3] p-6 lg:grid-cols-12 lg:p-10">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#A16207]">
              {weekdayName(today)}, {formatSolar(today)} · {formatLunar(lunar)}
            </p>
            <h2
              id="hom-nay-heading"
              className="editorial-balance mt-2 font-serif text-3xl font-semibold leading-tight text-[#8B5E0F] sm:text-4xl"
            >
              Lời Nhắc Hôm Nay
            </h2>
            <blockquote className="mt-5 border-l-2 border-[#B45309]/60 pl-4">
              <p className="font-serif text-xl italic leading-relaxed text-[#44403C]">
                “{reflection}”
              </p>
            </blockquote>
            <button
              type="button"
              onClick={handleShare}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-4 py-2.5 text-sm font-medium text-[#7A1F1F] transition-colors hover:border-[#78350F]/40 hover:bg-[#F4EFE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78350F]"
            >
              <Share2 className="h-4 w-4" />
              Chia sẻ lời nhắc
            </button>
            <p role="status" className="mt-2 min-h-5 text-xs text-[#57534E]">
              {shareNote}
            </p>
          </div>

          <div className="lg:col-span-7">
            <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-[#7A1F1F]">
              <CalendarDays className="h-5 w-5 text-[#8B5E0F]" />
              Lịch Phật Giáo Sắp Tới
            </h3>
            <ul className="mt-4 divide-y divide-[#E6DFD3] rounded-xl border border-[#E6DFD3] bg-[#FBF9F5]/90">
              {events.map((ev) => (
                <li key={ev.date.toISOString()} className="flex items-start justify-between gap-4 px-4 py-3">
                  <div>
                    <p className="font-medium text-[#7A1F1F]">{ev.name}</p>
                    <p className="mt-0.5 text-xs text-[#57534E]">
                      {weekdayName(ev.date)}, {formatSolar(ev.date)} · {ev.lunar.day}/{ev.lunar.month} âm lịch
                    </p>
                    <p className="mt-1 text-xs text-[#78716C]">{ev.note}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                      ev.daysLeft <= 1
                        ? 'bg-[#78350F] text-[#FBF9F5]'
                        : 'bg-[#F4EFE6] text-[#78350F]'
                    }`}
                  >
                    {daysLabel(ev.daysLeft)}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-[#78716C]">
              Ngày lễ, vía tính theo âm lịch Việt Nam, có thể khác đôi chút tùy từng chùa hoặc truyền thống.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
