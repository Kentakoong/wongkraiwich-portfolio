import { useSyncExternalStore } from "react";

/*
 * Dates in the data are ISO days ("2025-01-01"). Read them as written: a
 * Date would place them at midnight UTC, which is the previous day (and for
 * January 1, the previous year) west of UTC, and the prerendered HTML would
 * not match what the browser renders.
 */

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** "2025-01-01" → 2025 */
export const yearOf = (date: string) => Number(date.slice(0, 4));

/** "2025-01-01" → "Jan 2025" */
export const monthYear = (date: string) =>
  `${months[Number(date.slice(5, 7)) - 1]} ${date.slice(0, 4)}`;

const isoDay = (date: Date) => date.toISOString().slice(0, 10);
const noSubscribe = () => () => {};
const visitorToday = isoDay(new Date());

/**
 * Today as an ISO day. Pages are prerendered, so hydration renders the build
 * day (matching the HTML), then React re-renders with the visitor's day.
 */
export const useToday = () =>
  useSyncExternalStore(
    noSubscribe,
    () => visitorToday,
    () => __BUILD_DAY__
  );
