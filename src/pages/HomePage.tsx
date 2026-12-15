import { useState } from "react";
import { Link } from "react-router-dom";
import { ACTIVITIES, itemsForGrade, SITE_SECTIONS } from "../activities";
import ActivityCard from "../components/ActivityCard";
import OutsideSites from "../components/OutsideSites";
import {
  getStoredGrade,
  gradeLabel,
  gradeShortLabel,
  GRADES,
  setStoredGrade,
  type Grade,
} from "../utils/gradePreferences";

export default function HomePage() {
  const [grade, setGrade] = useState<Grade>(getStoredGrade);

  const chooseGrade = (next: Grade) => {
    setGrade(next);
    setStoredGrade(next);
  };

  return (
    <div className="min-h-dvh bg-[radial-gradient(circle_at_top,_rgba(167,139,250,0.18),_transparent_40%),linear-gradient(180deg,_#f8fafc_0%,_#eef2ff_45%,_#f8fafc_100%)] text-slate-900">
      <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col gap-4 px-4 pb-4 pt-4 sm:max-w-xl sm:px-6 sm:pb-6 sm:pt-6">
        <header className="rounded-[1.75rem] border border-white/70 bg-white/90 p-5 shadow-[0_24px_80px_-48px_rgba(76,29,149,0.45)] backdrop-blur">
          <div className="flex items-start justify-between gap-3">
            <h1 className="text-[1.75rem] font-black tracking-tight text-slate-950">Practice home</h1>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-violet-600">Level</span>
              <div
                className="flex gap-1 rounded-full border border-violet-100 bg-violet-50/80 p-1"
                role="group"
                aria-label="Grade level"
              >
                {GRADES.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => chooseGrade(option)}
                    aria-pressed={option === grade}
                    aria-label={gradeLabel(option)}
                    className={`h-8 w-8 rounded-full text-sm font-bold transition ${
                      option === grade
                        ? "bg-violet-600 text-white shadow-sm"
                        : "text-violet-700 hover:bg-white"
                    }`}
                  >
                    {gradeShortLabel(option)}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <p className="mt-2 text-sm leading-snug text-slate-600">
            Pick an activity. For presets and options, use{" "}
            <Link to="/configurations" className="font-semibold text-violet-700 underline-offset-2 hover:underline">
              Configurations
            </Link>
            .
          </p>
        </header>

        <section className="grid gap-3">
          {itemsForGrade(ACTIVITIES, grade).map((activity) => (
            <ActivityCard key={activity.to} activity={activity} />
          ))}
        </section>

        {itemsForGrade(SITE_SECTIONS, grade).map((section) => (
          <OutsideSites key={section.title} section={section} />
        ))}

        <footer className="mt-auto rounded-2xl border border-slate-200 bg-white/80 px-4 py-2 text-center text-[11px] leading-tight text-slate-500">
          Built to be used on a phone or tablet with a pen.
        </footer>
      </div>
    </div>
  );
}
