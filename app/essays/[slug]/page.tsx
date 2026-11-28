import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PublishedPage } from "@/components/PublishedPage";
import { getEntries, getEntry } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
const active = ["01-industry-map", "a-file-can-arrive-without-the-data-arriving"];
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return getEntries("learn", false).filter(e => active.includes(e.slug)).map(e => ({ slug: e.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; if (!active.includes(slug)) return {};
  const entry = getEntry("learn", slug);
  return entry ? pageMetadata({ title: entry.title, description: entry.dek, path: entry.route, article: { publishedTime: entry.date } }) : {};
}
export default async function EssayPage({ params }: Props) {
  const { slug } = await params; if (!active.includes(slug)) notFound();
  const entry = getEntry("learn", slug); if (!entry) notFound();
  return <PublishedPage entry={entry} />;
}
