import Link from "next/link";
import { Breadcrumbs, Container, Icon, JsonLd, PageFacts } from "@/components/ui";
import { VideoChapters } from "@/components/video-chapters";
import { SITE_URL } from "@/lib/site";
import type { TranscriptPart } from "@/lib/video-transcripts";
import { ytEmbed, ytPoster, ytThumb, type ConsoleVideo } from "@/lib/videos";

const PLAYER = "console-video";

/**
 * A page whose main content is one YouTube video (Google only lists a site's video from such a page):
 * the player first, then its chapters and everything said in it.
 */
export function VideoPage({ video, crumb, eyebrow, h1, accent, intro, transcript, notes, next, updated, children }: {
  video: ConsoleVideo; crumb: string; eyebrow: string; h1: string; accent: string; intro: string; transcript: TranscriptPart[]; notes: string[];
  next: { video: ConsoleVideo; title: string; text: string }; updated: string; children?: React.ReactNode;
}) {
  const url = SITE_URL + video.path;
  return (
    <main>
      <Container className="flex flex-col gap-12 pb-16 pt-6 lg:gap-16 lg:pb-24">
        <article className="flex flex-col gap-12 lg:gap-16">
          <div className="flex flex-col gap-5">
            <Breadcrumbs base={SITE_URL} items={[["Home", "/"], ["For pharmacies", "/pharmacy-partner"], [crumb, video.path]]} />
            <div className="flex flex-col gap-2">
              <p className="d-eyebrow text-green-700">{eyebrow} · {video.length}</p>
              <h1 className="d-h2">{h1} <span className="text-green">{accent}</span></h1>
            </div>
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_310px] lg:gap-6">
              <div className="self-start overflow-hidden rounded-3xl bg-forest ring-1 ring-line">
                <iframe id={PLAYER} name={PLAYER} src={ytEmbed(video.youtubeId)} title={video.title} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen className="aspect-video w-full" />
              </div>
              {/* As tall as the player on a laptop, with its own scroll when the list is longer */}
              <section aria-labelledby="chapters-h" className="relative max-lg:order-3">
                <div className="flex flex-col overflow-hidden rounded-3xl border border-line lg:absolute lg:inset-0">
                  <h2 id="chapters-h" className="border-b border-line bg-surface-2 px-4 py-3 text-[16px] font-bold leading-6">Jump to a chapter</h2>
                  <div tabIndex={0} role="group" aria-labelledby="chapters-h" className="min-h-0 overflow-y-auto">
                    <VideoChapters player={PLAYER} items={transcript.map(([time, label]) => ({ time, label, href: `${ytEmbed(video.youtubeId, time)}&autoplay=1` }))} />
                  </div>
                </div>
              </section>
              <div className="grid gap-4 max-lg:order-2 lg:col-span-2 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-10">
                <p className="d-lead max-w-[760px] text-ink-2">{intro}</p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/pharmacy-partner#register" className="press d-btn inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-green px-5 text-white hover:bg-green-700 max-sm:w-full">Book a free demo<Icon name="chev-r" size={18} /></Link>
                  <a href={`https://www.youtube.com/watch?v=${video.youtubeId}`} target="_blank" rel="noopener" className="press d-btn inline-flex h-12 items-center justify-center rounded-xl px-5 text-green-700 ring-[1.5px] ring-line-2 hover:bg-mint-50 max-sm:w-full">Watch on YouTube</a>
                </div>
              </div>
            </div>
            <p className="d-caption text-muted">Subtitles in English, हिन्दी and ಕನ್ನಡ: press CC in the player to switch them on, then choose the language in its settings.</p>
          </div>

          {children}

          <section aria-labelledby="transcript-h" className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h2 id="transcript-h" className="d-h2">Read <span className="text-green">the video</span></h2>
              <p className="text-ink-2">Everything said in the video, chapter by chapter.</p>
            </div>
            <div className="flex flex-col divide-y divide-line border-y border-line">
              {transcript.map(([t, label, text]) => (
                <div key={t} className="grid gap-2 py-5 lg:grid-cols-[320px_1fr] lg:gap-10">
                  <h3 className="flex gap-3 text-[17px] font-bold leading-6"><span className="w-10 shrink-0 font-mono text-[13px] font-normal leading-6 text-green-700">{t}</span>{label}</h3>
                  <p className="max-w-[760px] text-ink-2">{text}</p>
                </div>
              ))}
            </div>
          </section>
        </article>

        <section aria-labelledby="notes-h" className="flex flex-col gap-3 rounded-3xl bg-surface-2 p-5 ring-1 ring-line sm:p-8">
          <h2 id="notes-h" className="d-h3">Good to know</h2>
          <ul className="flex flex-col gap-2">
            {notes.map((n) => <li key={n} className="flex gap-3 text-ink-2"><Icon name="check" size={18} className="mt-1 shrink-0 text-green" /><span>{n}</span></li>)}
          </ul>
        </section>

        <section className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-forest p-5 text-white sm:p-8 md:flex-row md:items-center">
          <div className="flex flex-col gap-2">
            <h2 className="d-h3">{next.title}</h2>
            <p className="max-w-[720px] text-mint-200">{next.text}</p>
          </div>
          <Link href={next.video.path} className="press d-btn inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-gold px-5 text-forest hover:bg-gold-200 max-sm:w-full">Watch, {next.video.length}<Icon name="chev-r" size={18} /></Link>
        </section>

        <PageFacts updated={updated} />
      </Container>

      <JsonLd data={{
        "@context": "https://schema.org", "@type": "VideoObject", "@id": `${url}#video`, name: video.title, description: video.description,
        thumbnailUrl: [ytPoster(video.youtubeId), ytThumb(video.youtubeId)], uploadDate: video.uploadDate, duration: video.duration,
        embedUrl: `https://www.youtube.com/embed/${video.youtubeId}`, contentUrl: `https://www.youtube.com/watch?v=${video.youtubeId}`,
        mainEntityOfPage: url, inLanguage: "en-IN", transcript: transcript.map((p) => p[2]).join(" "),
        publisher: { "@id": `${SITE_URL}/#org` },
      }} />
    </main>
  );
}
