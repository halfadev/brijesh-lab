import { HardLink } from "@/components/HardLink";
import { LessonVideo } from "@/components/LessonVideo";
import { ContentRenderer } from "@/components/ContentRenderer";
import { ArticleHeader, ArticleReadingLayout, VideoEmbed } from "@/components/ui/ArticlePrimitives";
import { PageContainer } from "@/components/ui/LayoutPrimitives";
import { formatDate, type Entry } from "@/lib/content";
import { author } from "@/lib/site-config";

export function PublishedPage({ entry }: { entry: Entry }) {
  const isLab = entry.type === "lab";
  const eyebrow = isLab ? ["Lab", entry.category].filter(Boolean).join(" · ") : "Essay · Life sciences";
  const previewVideo = isLab && entry.youtubeId && entry.thumbnail ? (
    <LessonVideo youtubeId={entry.youtubeId} title={entry.title} posterSrc={entry.thumbnail} />
  ) : undefined;
  const meta = (
    <>
      <span>{author}</span>
      {entry.date ? <time dateTime={entry.date}>{formatDate(entry.date)}</time> : null}
      {entry.duration ? <span>{entry.duration}</span> : null}
      {entry.status === "draft" ? <span>Draft preview</span> : null}
    </>
  );

  return (
    <main className="publication-entry">
      <PageContainer>
        <HardLink className="explainer-back" href={isLab ? "/lab" : "/essays"}>
          {isLab ? "← All Lab investigations" : "← All essays"}
        </HardLink>
        <ArticleHeader eyebrow={eyebrow} title={entry.title} dek={entry.dek} meta={meta} visual={previewVideo} />
        <ArticleReadingLayout contents={entry.contents}>
          {entry.youtubeId && !previewVideo ? <VideoEmbed youtubeId={entry.youtubeId} title={entry.title} /> : null}
          <ContentRenderer entry={entry} />
        </ArticleReadingLayout>
      </PageContainer>
    </main>
  );
}
