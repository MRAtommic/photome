import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { Lang, SiteContent, StoryPhoto } from '../types';
import { UI_COPY, tText } from '../i18n/translations';
import { assetUrl } from '../utils/assets';
import { StoryMotifBanner } from '../components/StoryMotifBanner';
import { ExifPaperTag } from '../components/ExifPaperTag';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { HighResLightbox } from '../components/HighResLightbox';
import {
  ArchivalPhotoCorners,
  EmbossedPaperBackdrop,
  ThaiPaperDivider,
  WashiTapeStrip,
} from '../components/PaperElements';

interface StoryPageProps {
  lang: Lang;
  content: SiteContent;
}

export const StoryPage: React.FC<StoryPageProps> = ({ lang, content }) => {
  const { slug } = useParams<{ slug: string }>();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [slug]);

  const storyIndex = content.stories.findIndex((s) => s.slug === slug);
  const story = storyIndex >= 0 ? content.stories[storyIndex] : null;

  if (!story) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-[#EFE5D4]">
        <h1 className="font-display-art text-3xl text-[#18221E]">
          {lang === 'th' ? 'ไม่พบบันทึกบทนี้' : 'Story Not Found'}
        </h1>
        <Link
          to="/"
          className="mt-6 border-b border-[#18221E] pb-0.5 font-ui-clean text-sm text-[#18221E] hover:text-[#A94731]"
        >
          ← {tText(UI_COPY.story.backHome, lang)}
        </Link>
      </div>
    );
  }

  const nextStory =
    content.stories.length > 1
      ? content.stories[(storyIndex + 1) % content.stories.length]
      : null;

  /**
   * Varied organic photo mounting across frames — never stamping identical tape+corners on every frame.
   */
  const renderPhotoFrame = (photo: StoryPhoto, idx: number) => {
    const aspect = photo.width && photo.height ? photo.width / photo.height : 1.5;

    if (photo.beforeUrl) {
      return (
        <div className="relative archival-mat p-4 sm:p-6">
          <ArchivalPhotoCorners color="#203932" />
          <BeforeAfterSlider
            beforeUrl={photo.beforeUrl}
            afterUrl={photo.urls.display}
            alt={tText(photo.caption, lang)}
            lang={lang}
            aspectRatio={aspect}
          />
          <div className="mt-3 text-right">
            <button
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="font-ui-clean text-xs text-[#4A5B54] underline underline-offset-4 hover:text-[#A94731] transition-colors cursor-pointer"
            >
              {tText(UI_COPY.story.clickToZoom, lang)}
            </button>
          </div>
        </div>
      );
    }

    // Alternate mountings naturally: even index = paper sheet + single masking tape; odd = bare gallery print
    const useTapedSheet = idx % 2 === 1;

    if (useTapedSheet) {
      return (
        <figure className="group relative paper-sheet p-3 sm:p-5">
          <WashiTapeStrip
            tone="kraft"
            className="absolute -top-3 right-8 rotate-2 w-20 z-20"
          />
          <button
            type="button"
            onClick={() => setLightboxIdx(idx)}
            className="relative block w-full overflow-hidden bg-[#141E1B] cursor-zoom-in focus:outline-none"
          >
            <img
              src={assetUrl(photo.urls.display)}
              alt={tText(photo.caption, lang)}
              loading={idx === 0 ? 'eager' : 'lazy'}
              className="w-full h-auto max-h-[82vh] object-contain mx-auto transition-transform duration-700 ease-out group-hover:scale-[1.01]"
            />
          </button>
        </figure>
      );
    }

    return (
      <figure className="group relative">
        <button
          type="button"
          onClick={() => setLightboxIdx(idx)}
          className="relative block w-full overflow-hidden bg-[#141E1B] shadow-[0_20px_42px_-12px_rgba(18,30,25,0.3)] cursor-zoom-in focus:outline-none"
        >
          <img
            src={assetUrl(photo.urls.display)}
            alt={tText(photo.caption, lang)}
            loading={idx === 0 ? 'eager' : 'lazy'}
            className="w-full h-auto max-h-[82vh] object-contain mx-auto transition-transform duration-700 ease-out group-hover:scale-[1.01]"
          />
        </button>
      </figure>
    );
  };

  return (
    <article className="relative min-h-screen pb-28">
      <StoryMotifBanner motif={story.motif} />

      <div className="relative">
        <EmbossedPaperBackdrop />

        <header className="relative z-10 mx-auto max-w-4xl px-6 sm:px-10 pt-6 pb-14">
          <div className="flex items-center justify-between border-b border-[#18221E]/14 pb-4">
            <Link
              to="/"
              className="font-ui-clean text-xs text-[#283933] hover:text-[#A94731] transition-colors"
            >
              ← {tText(UI_COPY.story.backHome, lang)}
            </Link>
            <span className="font-mono-tech text-[11px] text-[#4A5B54]">
              {story.date}
            </span>
          </div>

          <div className="mt-12 text-center">
            <p className="font-ui-clean text-xs tracking-wider text-[#A94731]">
              {tText(story.location, lang)}
            </p>

            <h1 className="mt-3 font-display-art text-3xl sm:text-5xl text-[#18221E] leading-[1.18]">
              {tText(story.title, lang)}
            </h1>

            <p className="mt-4 mx-auto max-w-xl font-thai-literary italic text-lg sm:text-xl text-[#8D3E2B] leading-relaxed">
              {tText(story.subtitle, lang)}
            </p>

            <ThaiPaperDivider className="mt-7" />
          </div>

          <div className="mt-10 mx-auto max-w-2xl">
            <p className="story-dropcap font-thai-literary text-base sm:text-[17.5px] leading-[2.05] text-[#22312C] whitespace-pre-line">
              {tText(story.intro, lang)}
            </p>
          </div>
        </header>

        {/* BREATHABLE PHOTO SPREADS */}
        <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-10 space-y-24 sm:space-y-32">
          {story.photos.map((photo, idx) => {
            const isSplitLeft = photo.layout === 'split-left';
            const isSplitRight = photo.layout === 'split-right';
            const isSplit = isSplitLeft || isSplitRight;

            return (
              <section key={photo.id} className="relative scroll-mt-20">
                {isSplit ? (
                  <div className="grid gap-10 lg:gap-12 lg:grid-cols-12 lg:items-center">
                    <div
                      className={`lg:col-span-7 ${
                        isSplitRight ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      {renderPhotoFrame(photo, idx)}
                    </div>

                    <div
                      className={`lg:col-span-5 space-y-5 ${
                        isSplitRight ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      {photo.title && tText(photo.title, lang) && (
                        <h2 className="font-display-art text-2xl sm:text-[28px] text-[#18221E] leading-snug">
                          {tText(photo.title, lang)}
                        </h2>
                      )}
                      <p className="font-thai-literary text-base sm:text-[17px] leading-[2.0] text-[#22312C] whitespace-pre-line">
                        {tText(photo.storyNote, lang) || tText(photo.caption, lang)}
                      </p>
                      {photo.storyNote &&
                        tText(photo.storyNote, lang) &&
                        tText(photo.caption, lang) && (
                          <p className="font-thai-literary italic text-sm text-[#4A5B54]">
                            {tText(photo.caption, lang)}
                          </p>
                        )}
                      <div className="pt-2">
                        <ExifPaperTag exif={photo.exif} lang={lang} />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-8">
                    <div className={photo.layout === 'center-note' ? 'mx-auto max-w-4xl' : ''}>
                      {renderPhotoFrame(photo, idx)}
                    </div>

                    <div className="mx-auto max-w-4xl grid gap-8 md:grid-cols-12 items-start">
                      <div className="md:col-span-7 space-y-3">
                        {photo.title && tText(photo.title, lang) && (
                          <h2 className="font-display-art text-2xl text-[#18221E]">
                            {tText(photo.title, lang)}
                          </h2>
                        )}
                        {photo.storyNote && tText(photo.storyNote, lang) && (
                          <p className="font-thai-literary text-base sm:text-[16.5px] leading-[2.0] text-[#22312C] whitespace-pre-line">
                            {tText(photo.storyNote, lang)}
                          </p>
                        )}
                        <p className="font-thai-literary italic text-sm text-[#4A5B54]">
                          — {tText(photo.caption, lang)}
                        </p>
                      </div>
                      <div className="md:col-span-5">
                        <ExifPaperTag exif={photo.exif} lang={lang} />
                      </div>
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>

        {story.outro && tText(story.outro, lang) && (
          <div className="relative z-10 mx-auto max-w-xl px-6 sm:px-10 mt-24 text-center">
            <ThaiPaperDivider className="mb-8" />
            <p className="font-thai-literary italic text-base sm:text-lg leading-[2.0] text-[#283933] whitespace-pre-line">
              “{tText(story.outro, lang)}”
            </p>
          </div>
        )}

        {nextStory && (
          <div className="relative z-10 mx-auto max-w-4xl px-6 sm:px-10 mt-20">
            <Link
              to={`/story/${nextStory.slug}`}
              className="group flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-b border-[#18221E]/18 py-7 hover:border-[#A94731] transition-colors"
            >
              <div>
                <span className="font-ui-clean text-xs text-[#A94731]">
                  {tText(UI_COPY.story.nextStory, lang)}
                </span>
                <h3 className="mt-1 font-display-art text-2xl text-[#18221E] group-hover:text-[#A94731] transition-colors">
                  {tText(nextStory.title, lang)}
                </h3>
                <p className="mt-1 font-mono-tech text-xs text-[#4A5B54]">
                  {tText(nextStory.location, lang)} · {nextStory.date}
                </p>
              </div>
              <span className="font-ui-clean text-xs text-[#18221E] group-hover:text-[#A94731] transition-colors">
                {tText(UI_COPY.index.readStory, lang)} →
              </span>
            </Link>
          </div>
        )}
      </div>

      <HighResLightbox
        photos={story.photos}
        activeIndex={lightboxIdx}
        lang={lang}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </article>
  );
};
