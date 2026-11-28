import Image from "next/image";
import { EntryList } from "@/components/EntryList";
import { HardLink } from "@/components/HardLink";
import { LessonVideo } from "@/components/LessonVideo";
import { RecordMap } from "@/components/RecordMap";
import { Eyebrow } from "@/components/ui/LayoutPrimitives";
import { getFeaturedEntries } from "@/lib/content";
import { calendlyUrl } from "@/lib/site-config";

const welcomeVideo = {
  youtubeId: "jrFZoEQb5MA",
  title: "Welcome to My Lab — Brijesh Ramakrishnan",
  posterSrc: "/images/welcome-to-my-lab-thumbnail.png",
};

export default function Home() {
  return (
    <main className="publication-home page-frame">
      <section className="studio-intro" aria-labelledby="studio-title">
        <div className="studio-intro-copy">
          <Eyebrow>Publication &amp; research studio</Eyebrow>
          <h1 id="studio-title">Curiosity <em>first.</em></h1>
          <h2>I try to figure out how complicated things work.</h2>
          <p>Life sciences. AI. Technology. Business. Everyday products. Science. History.</p>
          <p>This is my personal publication and lab, where I explore interesting questions and share what I find.</p>
        </div>
        <RecordMap />
      </section>

      <nav className="studio-journeys" aria-label="Explore the publication">
        <HardLink className="studio-journey" href="/essays">
          <span className="journey-icon journey-icon-essays" aria-hidden="true"><i /><i /><i /></span>
          <div>
            <h2>Essays</h2>
            <p>How life sciences systems work, from operations to technology.</p>
          </div>
          <span className="journey-cue" aria-hidden="true">↗</span>
        </HardLink>
        <HardLink className="studio-journey" href="/lab">
          <span className="journey-icon journey-icon-lab" aria-hidden="true"><i /><i /><i /><i /></span>
          <div>
            <h2>Lab</h2>
            <p>Exploratory projects, experiments, and technology investigations.</p>
          </div>
          <span className="journey-cue" aria-hidden="true">↗</span>
        </HardLink>
      </nav>

      <section className="home-featured" aria-labelledby="featured-title">
        <Eyebrow>Featured work</Eyebrow>
        <h2 id="featured-title" className="section-title">Start exploring</h2>
        <EntryList entries={getFeaturedEntries()} variant="featured" />
      </section>

      <section className="studio-welcome" aria-labelledby="studio-welcome-title">
        <div>
          <h2 id="studio-welcome-title" className="section-title">Welcome to my lab.</h2>
          <p>If something makes me wonder “how does that actually work?”, there’s a good chance I’ll pull it apart.</p>
          <p>I hope you learn something new today!</p>
        </div>
        <LessonVideo
          youtubeId={welcomeVideo.youtubeId}
          title={welcomeVideo.title}
          posterSrc={welcomeVideo.posterSrc}
        />
      </section>

      <section className="home-learning" aria-labelledby="home-learning-title">
        <div className="home-learning-copy">
          <h2 id="home-learning-title" className="section-title">How I explore.</h2>
          <p>Curiosity usually starts with a question. I research what already exists, explore how the pieces fit together, build something to make the idea concrete, test what holds up, and carry what I learn into the next question.</p>
          <p>The output might be an essay, a diagram, an experiment, a video, or something I build. The goal is the same: understand it well enough to explain it simply.</p>
        </div>
        <figure className="design-loop-visual">
          <Image
            src="/images/design-loop.png"
            alt="A circular design loop moving from Question to Research, Explore, Build, Test, Learn, and back to Question"
            width={1536}
            height={1024}
            sizes="(max-width: 760px) 100vw, 45vw"
          />
        </figure>
      </section>

      <section className="studio-contact" aria-labelledby="studio-contact-title">
        <div>
          <h2 id="studio-contact-title">Have an interesting problem or idea?</h2>
          <p>Let&apos;s talk about it.</p>
        </div>
        <a className="ui-button ui-button-primary" href={calendlyUrl} target="_blank" rel="noopener noreferrer">
          Get in touch
        </a>
      </section>
    </main>
  );
}
