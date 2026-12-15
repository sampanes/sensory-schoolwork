import { isAvailableAtGrade, type Grade } from "./utils/gradePreferences";

/*
 * Everything the home page lists. Adding something means adding an entry here;
 * the page decides how it looks.
 */

type HomeItem = {
  title: string;
  /**
   * The grade this is introduced in. Items above the active grade are hidden,
   * so a second-grade addition never adds to a first grader's home screen.
   */
  grade: Grade;
};

/** A screen in this app. Its route lives in App.tsx. */
export type Activity = HomeItem & {
  description: string;
  to: string;
  /** Tailwind gradient stops, the same colors the activity's own screen uses. */
  accent: string;
};

/**
 * Someone else's site. There is no color or description to set, so any number
 * of them still reads as one quiet group under the activities.
 */
export type OutsideSite = HomeItem & {
  href: `https://${string}`;
};

export const ACTIVITIES: readonly Activity[] = [
  {
    title: "Handwriting math",
    description: "Addition and subtraction with digit recognition.",
    grade: 1,
    to: "/math",
    accent: "from-cyan-500 via-sky-500 to-indigo-600",
  },
  {
    title: "Handwriting spelling",
    description: "Letter-by-letter spelling with speech and checks.",
    grade: 1,
    to: "/spelling",
    accent: "from-fuchsia-500 via-violet-500 to-indigo-600",
  },
  {
    title: "A-maze-ing sentences",
    description: "Trace a path through the word grid to build the hidden sentence.",
    grade: 1,
    to: "/sentences",
    accent: "from-amber-500 via-orange-500 to-rose-600",
  },
  {
    title: "Sound It Out",
    description: "Practice sounding out simple words.",
    grade: 0,
    to: "/reading",
    accent: "from-emerald-500 via-teal-500 to-cyan-600",
  },
];

export const OUTSIDE_SITES: readonly OutsideSite[] = [];

export function itemsForGrade<T extends HomeItem>(items: readonly T[], grade: Grade): T[] {
  return items.filter((item) => isAvailableAtGrade(item.grade, grade));
}
