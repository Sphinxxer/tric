import Link from "next/link";
import { ArrowRight } from "lucide-react";

const formOptions = [
  {
    id: "summer",
    title: "Summer Class",
    description: "For students joining the 3-month summer program.",
    href: "/apply/summer",
  },
  {
    id: "membership",
    title: "Membership",
    description: "For regular monthly swimmers and learners.",
    href: "/apply/membership",
  },
  {
    id: "hourly",
    title: "Hourly Access",
    description: "For practice, trial visits, or casual swimming enquiries.",
    href: "/apply/hourly",
  },
];

export default function FormSwitcher({ active }) {
  return (
    <div className="mb-8">
      <p className="mb-4 text-sm font-bold text-[#475569]">
        Not the right form? Choose another application type below.
      </p>
      <div className="grid gap-3 lg:grid-cols-3">
        {formOptions.map((option) => {
          const isActive = option.id === active;

          return (
            <Link
              key={option.id}
              href={option.href}
              aria-current={isActive ? "page" : undefined}
              className={`focus-ring group rounded-lg border p-5 transition ${
                isActive
                  ? "border-[#061A2E] bg-[#061A2E] text-white shadow-lg"
                  : "border-[#DDEAF3] bg-white text-[#061A2E] shadow-sm hover:border-[#00B4D8]/50 hover:bg-[#EAF8FF]"
              }`}
            >
              <span
                className={`mb-4 block h-1.5 w-12 rounded-full ${
                  isActive ? "bg-[#00B4D8]" : "bg-[#BFEFFF]"
                }`}
              />
              <span className="flex items-start justify-between gap-4">
                <span>
                  <span className="block text-lg font-black">
                    {option.title}
                  </span>
                  <span
                    className={`mt-2 block text-sm leading-6 ${
                      isActive ? "text-slate-200" : "text-[#5F6B7A]"
                    }`}
                  >
                    {option.description}
                  </span>
                </span>
                <ArrowRight
                  size={18}
                  className={`mt-1 shrink-0 ${
                    isActive
                      ? "text-[#00B4D8]"
                      : "text-[#0077B6] transition group-hover:translate-x-0.5"
                  }`}
                />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
