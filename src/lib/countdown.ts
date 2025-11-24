export interface TimeRemaining {
  minutes: number;
  seconds: number;
  milliseconds: number;
  totalMilliseconds: number;
}

export function getEndOfDay(): Date {
  const now = new Date();
  const endOfDay = new Date(now);
  endOfDay.setHours(23, 59, 59, 999);
  return endOfDay;
}

export function getEndOfWeek(): Date {
  const now = new Date();
  const endOfWeek = new Date(now);
  const currentDay = now.getDay();
  const daysUntilSunday = currentDay === 0 ? 0 : 7 - currentDay;
  endOfWeek.setDate(now.getDate() + daysUntilSunday);
  endOfWeek.setHours(23, 59, 59, 999);
  return endOfWeek;
}

export function getEndOfMonth(): Date {
  const now = new Date();
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  endOfMonth.setHours(23, 59, 59, 999);
  return endOfMonth;
}

export function getEndOfQuarter(): Date {
  const now = new Date();
  const currentQuarter = Math.floor(now.getMonth() / 3);
  const endMonth = (currentQuarter + 1) * 3;
  const endOfQuarter = new Date(now.getFullYear(), endMonth, 0);
  endOfQuarter.setHours(23, 59, 59, 999);
  return endOfQuarter;
}

export function getEndOfYear(): Date {
  const now = new Date();
  const endOfYear = new Date(now.getFullYear(), 11, 31);
  endOfYear.setHours(23, 59, 59, 999);
  return endOfYear;
}

export function calculateTimeRemaining(endDate: Date): TimeRemaining {
  const now = new Date();
  const totalMilliseconds = Math.max(0, endDate.getTime() - now.getTime());

  const minutes = Math.floor(totalMilliseconds / (1000 * 60));
  const seconds = Math.floor((totalMilliseconds % (1000 * 60)) / 1000);
  const milliseconds = Math.floor(totalMilliseconds % 1000);

  return {
    minutes,
    seconds,
    milliseconds,
    totalMilliseconds,
  };
}

export type CountdownType = 'day' | 'week' | 'month' | 'quarter' | 'year';

export function getEndDate(type: CountdownType): Date {
  switch (type) {
    case 'day':
      return getEndOfDay();
    case 'week':
      return getEndOfWeek();
    case 'month':
      return getEndOfMonth();
    case 'quarter':
      return getEndOfQuarter();
    case 'year':
      return getEndOfYear();
  }
}

export function formatMilliseconds(ms: number): string {
  return ms.toString().padStart(3, '0');
}

export function formatNumber(num: number): string {
  return num.toString().padStart(2, '0');
}
