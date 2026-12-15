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

export type OutsideSite = {
  title: string;
  href: `https://${string}`;
};

/**
 * A titled group of other people's sites, shown under the activities. There is
 * no color or description to set, so any number of sites still reads as one
 * quiet block.
 */
export type SiteSection = HomeItem & {
  sites: readonly OutsideSite[];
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

export const SITE_SECTIONS: readonly SiteSection[] = [
  {
    title: "CogAT practice",
    // Level 8 is the second-grade test.
    grade: 2,
    sites: [
      { title: "OpenedCog", href: "https://remikalir.github.io/openedcog/" },
      { title: "Gradecairn", href: "https://gradecairn.com/cogat-practice-test/" },
      { title: "CogAT.org", href: "https://www.cogat.org/free-cogat-practice-test/" },
      { title: "TestPrep-Online", href: "https://www.testprep-online.com/cogat-8-free-sample#sample" },
      { title: "Tests.com", href: "https://www.tests.com/practice/cogat-practice-test" },
    ],
  },
];

export function itemsForGrade<T extends HomeItem>(items: readonly T[], grade: Grade): T[] {
  return items.filter((item) => isAvailableAtGrade(item.grade, grade));
}
