import type { Metadata } from "next";
import { EntryList } from "@/components/EntryList";
import { getEntries } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Lab",
  description: "Exploratory projects and technology investigations by Brijesh Ramakrishnan.",
  path: "/lab",
});

export default function LabIndexPage() {
  return (
    <main className="library-main page-frame lab-index">
      <header className="library-header">
        <h1>Lab</h1>
        <p className="library-dek">Exploratory projects, experiments, and technology investigations.</p>
      </header>
      <EntryList entries={getEntries("lab")} variant="lab" />
    </main>
  );
}
