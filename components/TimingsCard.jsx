import { Clock } from "lucide-react";
import { academy, timingRows } from "@/data/site";

export default function TimingsCard() {
  return (
    <aside className="premium-card rounded-lg p-6">
      <div className="flex items-center gap-3">
        <div className="grid size-12 place-items-center rounded-md bg-[#EAF8FF] text-[#0077B6]">
          <Clock size={24} />
        </div>
        <div>
          <p className="text-xs font-black uppercase tracking-[0.14em] text-[#0077B6]">
            Pool Timings
          </p>
          <h3 className="text-2xl font-black text-[#061A2E]">Visit TRIC</h3>
        </div>
      </div>
      <div className="mt-6 grid gap-3">
        {timingRows.map((row) => (
          <div
            key={row.day}
            className="flex items-center justify-between rounded-md border border-slate-200 bg-[#F5F7FA] px-4 py-3"
          >
            <span className="font-bold text-[#061A2E]">{row.day}</span>
            <span className="font-black text-[#0077B6]">{row.time}</span>
          </div>
        ))}
      </div>
      <p className="mt-5 rounded-md bg-[#EAF8FF] px-4 py-3 text-sm font-bold text-[#061A2E]">
        Hourly Access: {academy.hourlyAccess}
      </p>
    </aside>
  );
}
