import { BUDDHIST_EVENTS, DAILY_REFLECTIONS } from '../data/dailyContent';
import { solarToLunar, type LunarDate } from './lunar';

export interface UpcomingEvent {
  name: string;
  note: string;
  date: Date;
  lunar: LunarDate;
  daysLeft: number;
}

const WEEKDAYS = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];

export function weekdayName(d: Date): string {
  return WEEKDAYS[d.getDay()];
}

export function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export function lunarOf(d: Date): LunarDate {
  return solarToLunar(d.getDate(), d.getMonth() + 1, d.getFullYear());
}

export function formatLunar(l: LunarDate): string {
  return `${l.day}/${l.month}${l.leap ? ' nhuận' : ''} âm lịch`;
}

export function dailyReflection(d: Date): string {
  const dayOfYear = Math.floor((startOfDay(d).getTime() - new Date(d.getFullYear(), 0, 0).getTime()) / 86400000);
  return DAILY_REFLECTIONS[(dayOfYear + d.getFullYear()) % DAILY_REFLECTIONS.length];
}

/** Các ngày lễ, vía, mùng một và rằm sắp tới (tối đa `limit` ngày), tính từ hôm nay. */
export function upcomingEvents(from: Date, limit = 6, horizonDays = 400): UpcomingEvent[] {
  const start = startOfDay(from);
  const out: UpcomingEvent[] = [];
  for (let i = 0; i < horizonDays && out.length < limit; i++) {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    const lunar = lunarOf(date);
    if (lunar.leap) continue;
    const special = BUDDHIST_EVENTS.find((e) => e.lunarDay === lunar.day && e.lunarMonth === lunar.month);
    if (special) {
      out.push({ name: special.name, note: special.note, date, lunar, daysLeft: i });
    } else if (lunar.day === 1 || lunar.day === 15) {
      out.push({
        name: lunar.day === 1 ? 'Mùng Một' : 'Ngày Rằm',
        note: lunar.day === 1 ? 'Ngày đầu tháng âm lịch, nhiều người ăn chay và đi chùa.' : 'Ngày rằm, nhiều người ăn chay và đi chùa.',
        date,
        lunar,
        daysLeft: i,
      });
    }
  }
  return out;
}
