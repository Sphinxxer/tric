import { MessageCircle } from "lucide-react";
import { academy } from "@/data/site";

export default function WhatsAppCTA({ compact = false, children = "Chat on WhatsApp" }) {
  return (
    <a
      href={academy.whatsapp}
      target="_blank"
      rel="noreferrer"
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-[#20b15a] px-5 py-3 text-sm font-black text-white shadow-lg shadow-emerald-900/10 transition hover:bg-[#188a47] ${
        compact ? "min-h-11" : "min-h-12"
      }`}
    >
      <MessageCircle size={19} />
      <span>{children}</span>
    </a>
  );
}
