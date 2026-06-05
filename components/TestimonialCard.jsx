import { StarIcon } from "@/data/site";

export default function TestimonialCard({ testimonial }) {
  return (
    <article className="premium-card rounded-lg p-6">
      <div className="flex gap-1 text-[#00B4D8]">
        {Array.from({ length: 5 }).map((_, index) => (
          <StarIcon key={index} size={16} fill="currentColor" />
        ))}
      </div>
      <p className="mt-5 text-lg font-bold leading-8 text-[#061A2E]">
        “{testimonial.quote}”
      </p>
      <p className="mt-4 text-sm font-black uppercase tracking-[0.12em] text-[#5F6B7A]">
        {testimonial.author}
      </p>
    </article>
  );
}
