import InnerPageHero from "@/components/InnerPageHero";

export default function PageHero({ eyebrow, title, description, cta }) {
  return (
    <InnerPageHero
      eyebrow={eyebrow}
      title={title}
      description={description}
      cta={cta}
    />
  );
}
