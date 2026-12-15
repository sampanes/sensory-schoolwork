import { Link } from "react-router-dom";
import type { Activity } from "../activities";
import { cn } from "../utils/cn";

export default function ActivityCard({ activity }: { activity: Activity }) {
  return (
    <Link
      to={activity.to}
      className="block rounded-[1.5rem] border border-white/70 bg-white/90 p-4 text-left shadow-[0_20px_70px_-45px_rgba(15,23,42,0.35)] backdrop-blur transition hover:-translate-y-0.5 hover:shadow-[0_28px_80px_-40px_rgba(76,29,149,0.35)]"
    >
      <div className={cn("h-1.5 w-full rounded-full bg-gradient-to-r opacity-90", activity.accent)} aria-hidden />
      <h2 className="text-base font-bold text-slate-950">{activity.title}</h2>
      <p className="mt-1 text-sm leading-snug text-slate-600">{activity.description}</p>
      <span className="mt-1 inline-flex text-sm font-bold text-violet-700">Open -&gt;</span>
    </Link>
  );
}
