import Link from "next/link";

export default function StoryCard({
  title,
  description,
  href,
  tag,
}: {
  title: string;
  description: string;
  href: string;
  tag: string;
}) {
  return (
    <Link
      href={href}
      className="group block rounded-3xl border bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
        <span className="rounded-full border px-3 py-1 text-xs text-neutral-700">
          {tag}
        </span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-neutral-700">{description}</p>
      <p className="mt-4 text-sm font-medium text-neutral-900 group-hover:underline">
        Read →
      </p>
    </Link>
  );
}