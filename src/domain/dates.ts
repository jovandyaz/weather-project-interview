const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const pad = (n: number): string => String(n).padStart(2, '0');

const isLeapYear = (y: number): boolean =>
  (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

export function moscowTodayISO(now: Date): string {
  // 'en-CA' + explicit numeric/2-digit options yields a stable YYYY-MM-DD string.
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Moscow',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

export function oneYearAgoISO(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  const prevYear = year - 1;
  if (month === 2 && day === 29 && !isLeapYear(prevYear)) {
    return `${prevYear}-02-28`;
  }
  return `${prevYear}-${pad(month)}-${pad(day)}`;
}

export function formatHuman(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  return `${MONTHS[month - 1]} ${day}, ${year}`;
}
