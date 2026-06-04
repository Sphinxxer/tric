"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { applicationChoices } from "@/data/site";
import { getCurrentUserProfile } from "@/lib/services/account";

export default function ApplyChoiceCard({ choiceId }) {
  const choice = applicationChoices.find((item) => item.id === choiceId);
  if (!choice) return null;
  const Icon = choice.icon;
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    let mounted = true;
    getCurrentUserProfile().then((result) => {
      if (mounted) setLoggedIn(Boolean(result.user));
    });
    return () => {
      mounted = false;
    };
  }, []);

  const href = loggedIn
    ? choice.href
    : `/login?redirect=${encodeURIComponent(choice.href)}`;

  return (
    <article className="flex h-full flex-col rounded-lg border border-[#DDEAF3] bg-white p-6 text-[#061A2E] shadow-sm transition hover:border-[#00B4D8]/60 hover:bg-[#F8FCFF]">
      <div className="grid size-12 place-items-center rounded-md bg-[#EAF8FF] text-[#0077B6]">
        <Icon size={24} />
      </div>
      <h3 className="mt-5 text-xl font-black">{choice.title}</h3>
      <p className="mt-3 text-sm leading-6 text-[#5F6B7A]">
        {choice.description}
      </p>
      <div className="mt-auto pt-6">
        <Link
          href={href}
          className="focus-ring inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-[#061A2E] px-4 text-sm font-black text-white transition hover:bg-[#0077B6]"
        >
          <span>{loggedIn ? "Start Application" : "Login to Apply"}</span>
          <ArrowRight size={17} />
        </Link>
      </div>
    </article>
  );
}
