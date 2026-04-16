/** Format a date as "12 Apr 2026" — used in receipts and reports */
export const formatDate = (date: Date): string =>
  date.toLocaleDateString("en-KE", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

/** Format a date+time as "12 Apr 2026, 14:35" — used in audit logs */
export const formatDateTime = (date: Date): string =>
  date.toLocaleString("en-KE", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

/** Return "YYYY-MM-DD" — safe for DB date columns and filenames */
export const toISODate = (date: Date): string =>
  date.toISOString().slice(0, 10);

/** Return the start of a given day (midnight) in local time */
export const startOfDay = (date: Date): Date => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

/** Return the end of a given day (23:59:59.999) in local time */
export const endOfDay = (date: Date): Date => {
  const d = new Date(date);
  d.setHours(23, 59, 59, 999);
  return d;
};

/** Return the first day of the month containing the given date */
export const startOfMonth = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth(), 1);

/** Return the last day of the month containing the given date */
export const endOfMonth = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59, 999);

/** True if two dates fall on the same calendar day */
export const isSameDay = (a: Date, b: Date): boolean =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();
