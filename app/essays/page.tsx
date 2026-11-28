import type { Metadata } from "next";
import { EntryList } from "@/components/EntryList";
import { Eyebrow } from "@/components/ui/LayoutPrimitives";
import { getEssayEntries } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Essays",
  description: "Ideas and explanations from things Brijesh Ramakrishnan has spent time trying to understand.",
  path: "/essays",
});

export default function EssaysPage() {
  return (
    <main className="library-main page-frame essays-index">
      <header className="library-header">
        <div>
          <Eyebrow>Life sciences</Eyebrow>
          <h1>Essays</h1>
        </div>
        <p className="library-dek">Ideas and explanations from things I&apos;ve spent time trying to understand.</p>
      </header>
      <div className="essays-library">
        <aside className="library-note" aria-label="Suggested reading order">
          <Eyebrow>Reading order</Eyebrow>
          <p>Read the systems collection in order: network visibility, systems of record, then usable data.</p>
        </aside>
        <section aria-label="Published essays">
          <EntryList entries={getEssayEntries()} />
        </section>
      </div>
    </main>
  );
}
