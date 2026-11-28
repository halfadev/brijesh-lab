import Image from "next/image";
import { formatDate, type EntrySummary } from "@/lib/content";
import { HardLink } from "@/components/HardLink";

type EntryListProps = {
  entries: EntrySummary[];
  variant?: "editorial" | "featured" | "lab";
};

export function EntryList({ entries, variant = "editorial" }: EntryListProps) {
  if (entries.length === 0) {
    return <p className="entry-empty">Nothing published here yet.</p>;
  }

  const Heading = variant === "featured" ? "h3" : "h2";
  const showCategory = variant !== "editorial";

  return (
    <ul className={`entry-list entry-list-${variant}`}>
      {entries.map((entry) => (
        <li key={entry.route} className="entry-item">
          <HardLink className="entry-link" href={entry.route} aria-labelledby={`entry-${entry.slug}`}>
            {variant !== "editorial" && entry.thumbnail ? (
              <span className="entry-image">
                <Image
                  src={entry.thumbnail}
                  alt=""
                  fill
                  sizes={variant === "lab" ? "(max-width: 760px) 100vw, 55vw" : "(max-width: 640px) 100vw, 45vw"}
                />
              </span>
            ) : null}
            <div className="entry-copy">
              {showCategory || entry.date || entry.status === "draft" ? (
                <p className="entry-meta">
                  {entry.status === "draft" ? <span>Draft preview</span> : null}
                  {showCategory ? <span>{entry.section === "learn" ? "Life sciences" : "Lab investigation"}</span> : null}
                  {entry.date ? <time dateTime={entry.date}>{formatDate(entry.date)}</time> : null}
                </p>
              ) : null}
              <Heading className="entry-title" id={`entry-${entry.slug}`}>{entry.title}</Heading>
              <p className="entry-dek">{entry.dek}</p>
            </div>
            <span className="entry-cue" aria-hidden="true">↗</span>
          </HardLink>
        </li>
      ))}
    </ul>
  );
}
