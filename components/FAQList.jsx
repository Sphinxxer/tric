import { faqs } from "@/data/site";

export default function FAQList({ items = faqs }) {
  return (
    <div className="grid gap-4">
      {items.map((faq) => (
        <details
          key={faq.question}
          className="group rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
        >
          <summary className="cursor-pointer list-none text-base font-black text-[#061A2E]">
            <span className="flex items-center justify-between gap-4">
              {faq.question}
              <span className="text-xl text-[#0077B6] group-open:rotate-45">+</span>
            </span>
          </summary>
          <p className="mt-4 leading-7 text-[#5F6B7A]">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
