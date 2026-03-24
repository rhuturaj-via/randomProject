export default function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="mb-6 max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sunset-300">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">{title}</h2>
      <p className="mt-3 text-base leading-relaxed text-mist-300">{description}</p>
    </div>
  );
}
