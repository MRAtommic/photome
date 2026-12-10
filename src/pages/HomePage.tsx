import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Lang, PhotoStory, SiteContent } from '../types';
import { UI_COPY, tText } from '../i18n/translations';
import { assetUrl } from '../utils/assets';
import { PaperCutHero } from '../components/PaperCutHero';
import {
  ArchivalPhotoCorners,
  EmbossedPaperBackdrop,
  WashiTapeStrip,
} from '../components/PaperElements';

interface HomePageProps {
  lang: Lang;
  content: SiteContent;
  onInspectGear: () => void;
}

type CategoryFilter = 'all' | 'street' | 'nature' | 'portrait';

const THAI_NUMERALS = ['๐๑', '๐๒', '๐๓', '๐๔', '๐๕', '๐๖', '๐๗', '๐๘', '๐๙'];

function formatChapterNum(idx: number, lang: Lang): string {
  if (lang === 'th' && idx < THAI_NUMERALS.length) return THAI_NUMERALS[idx];
  return String(idx + 1).padStart(2, '0');
}

export const HomePage: React.FC<HomePageProps> = ({ lang, content, onInspectGear }) => {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const storiesRef = useRef<HTMLElement | null>(null);

  const filteredStories = useMemo(() => {
    if (filter === 'all') return content.stories;
    return content.stories.filter((s) => s.category === filter);
  }, [content.stories, filter]);

  const scrollToStories = () => {
    storiesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const getCoverImage = (story: PhotoStory, highRes = false) => {
    const found =
      story.photos.find((p) => p.id === story.coverPhotoId) || story.photos[0];
    if (!found) return '';
    return assetUrl(highRes ? found.urls.display : found.urls.thumb || found.urls.display);
  };

  const filters: { id: CategoryFilter; label: { th: string; en: string } }[] = [
    { id: 'all', label: UI_COPY.index.filterAll },
    { id: 'street', label: UI_COPY.index.filterStreet },
    { id: 'nature', label: UI_COPY.index.filterNature },
    { id: 'portrait', label: UI_COPY.index.filterPortrait },
  ];

  const leadStory = filteredStories[0];
  const remainingStories = filteredStories.slice(1);

  return (
    <div className="relative min-h-screen">
      <PaperCutHero
        lang={lang}
        profile={content.profile}
        onInspectGear={onInspectGear}
        onScrollToStories={scrollToStories}
      />

      {/* QUIET BREATHABLE PHOTO BOOK INDEX */}
      <div className="relative">
        <EmbossedPaperBackdrop />

        <section
          ref={storiesRef}
          id="stories"
          className="relative z-10 mx-auto max-w-5xl px-6 sm:px-10 pt-6 pb-32"
        >
          {/* Minimal Editorial Index Header */}
          <div className="pb-6 border-b border-[#18221E]/14 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="font-display-art text-3xl sm:text-4xl text-[#18221E]">
                {tText(UI_COPY.index.heading, lang)}
              </h2>
              <p className="mt-1.5 font-thai-literary italic text-sm sm:text-base text-[#4A5B54]">
                {tText(UI_COPY.index.subheading, lang)}
              </p>
            </div>

            <div className="flex flex-wrap gap-4 sm:gap-5">
              {filters.map((item) => {
                const active = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFilter(item.id)}
                    className={`pb-1 font-ui-clean text-xs sm:text-sm transition-colors cursor-pointer ${
                      active
                        ? 'text-[#A94731] border-b-2 border-[#A94731] font-medium'
                        : 'text-[#4A5B54] hover:text-[#18221E]'
                    }`}
                  >
                    {tText(item.label, lang)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* CHAPTER 01: WIDE GALLERY SPREAD (Corner mounts only — NO stacked tape + corner redundancy) */}
          {leadStory && (
            <article className="mt-14 sm:mt-20">
              <Link
                to={`/story/${leadStory.slug}`}
                className="group grid gap-8 lg:gap-12 lg:grid-cols-12 items-center"
              >
                <div className="lg:col-span-7 relative archival-mat p-4 sm:p-6 transition-transform duration-500 ease-out group-hover:-translate-y-1">
                  <div className="relative">
                    <ArchivalPhotoCorners color="#203932" />
                    <div className="mat-bevel-window aspect-[3/2] w-full overflow-hidden bg-[#18221E]">
                      <img
                        src={getCoverImage(leadStory, true)}
                        alt={tText(leadStory.title, lang)}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-editorial italic text-4xl sm:text-5xl text-[#A94731]/85 leading-none">
                      {formatChapterNum(0, lang)}
                    </span>
                    <span className="font-mono-tech text-[11px] text-[#4A5B54]">
                      {tText(leadStory.location, lang)} · {leadStory.date} · {leadStory.photos.length}{' '}
                      {tText(UI_COPY.index.framesCount, lang)}
                    </span>
                  </div>

                  <h3 className="font-display-art text-2xl sm:text-4xl text-[#18221E] group-hover:text-[#A94731] transition-colors leading-[1.22]">
                    {tText(leadStory.title, lang)}
                  </h3>

                  <p className="font-thai-literary italic text-base text-[#8D3E2B] leading-relaxed">
                    {tText(leadStory.subtitle, lang)}
                  </p>

                  <p className="font-thai-literary text-sm sm:text-[15px] leading-[1.95] text-[#2F403A] line-clamp-3 pt-1">
                    {tText(leadStory.intro, lang)}
                  </p>

                  <div className="pt-2">
                    <span className="inline-flex items-center gap-2 border-b border-[#18221E]/60 pb-0.5 font-ui-clean text-xs sm:text-sm text-[#18221E] group-hover:text-[#A94731] group-hover:border-[#A94731] transition-colors">
                      <span>{tText(UI_COPY.index.readStory, lang)}</span>
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          )}

          {/* SUBSEQUENT CHAPTERS: Generous space + varied handmade mountings (tape OR bare flush print) */}
          {remainingStories.length > 0 && (
            <div className="mt-24 sm:mt-28 grid gap-16 lg:gap-14 lg:grid-cols-12 items-start">
              {remainingStories.map((story, idx) => {
                const chapterIdx = idx + 1;
                const isLeftColumn = idx % 2 === 0;

                return (
                  <article
                    key={story.id}
                    className={
                      isLeftColumn
                        ? 'lg:col-span-6'
                        : 'lg:col-span-5 lg:col-start-8 lg:mt-20'
                    }
                  >
                    <Link to={`/story/${story.slug}`} className="group block">
                      {isLeftColumn ? (
                        /* Left column: Soft paper print pinned with a single torn washi tape strip */
                        <div className="relative paper-sheet p-3 sm:p-4 transition-transform duration-500 ease-out group-hover:-translate-y-1">
                          <WashiTapeStrip
                            tone="kraft"
                            className="absolute -top-3 left-8 -rotate-2 w-20 z-20"
                          />
                          <div className="aspect-[3/2] w-full overflow-hidden bg-[#18221E]">
                            <img
                              src={getCoverImage(story, false)}
                              alt={tText(story.title, lang)}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                            />
                          </div>
                        </div>
                      ) : (
                        /* Right column: Clean bare photographic print with subtle depth shadow (no props!) */
                        <div className="relative overflow-hidden bg-[#18221E] shadow-[0_18px_36px_-12px_rgba(18,30,25,0.28)] transition-transform duration-500 ease-out group-hover:-translate-y-1">
                          <div className="aspect-[4/3] w-full overflow-hidden">
                            <img
                              src={getCoverImage(story, false)}
                              alt={tText(story.title, lang)}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                            />
                          </div>
                        </div>
                      )}

                      <div className="mt-6">
                        <div className="flex items-baseline gap-3">
                          <span className="font-editorial italic text-3xl text-[#A94731]/85 leading-none">
                            {formatChapterNum(chapterIdx, lang)}
                          </span>
                          <span className="font-mono-tech text-[11px] text-[#4A5B54]">
                            {tText(story.location, lang)} · {story.date} · {story.photos.length}{' '}
                            {tText(UI_COPY.index.framesCount, lang)}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display-art text-2xl text-[#18221E] group-hover:text-[#A94731] transition-colors leading-snug">
                          {tText(story.title, lang)}
                        </h3>

                        <p className="mt-2 font-thai-literary text-sm sm:text-[15px] leading-[1.85] text-[#3B4C46]">
                          {tText(story.subtitle, lang)}
                        </p>

                        <span className="mt-3 inline-flex items-center gap-2 border-b border-[#18221E]/45 pb-0.5 font-ui-clean text-xs text-[#18221E] group-hover:text-[#A94731] group-hover:border-[#A94731] transition-colors">
                          <span>{tText(UI_COPY.index.readStory, lang)}</span>
                          <span className="transition-transform group-hover:translate-x-1">→</span>
                        </span>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* QUIET HANDMADE FOOTER */}
      <footer className="relative bg-[#1A2F29] text-[#EFE5D4]">
        <svg
          viewBox="0 0 1440 44"
          preserveAspectRatio="none"
          className="w-full h-8 sm:h-10 block -mt-px"
          aria-hidden="true"
        >
          <path d="M0 0 L1440 0 L1440 16 Q1080 44 720 18 Q360 -6 0 26 Z" fill="#EFE5D4" />
        </svg>

        <div className="mx-auto max-w-5xl px-6 sm:px-10 py-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-display-art text-xl text-[#FCF8F0]">
              {tText(content.profile.photographerName, lang)}
            </h3>
            <p className="mt-1.5 font-thai-literary text-sm text-[#EFE5D4]/75">
              {tText(UI_COPY.footer.craftNote, lang)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onInspectGear}
              className="border-b border-[#EFE5D4]/40 pb-0.5 font-ui-clean text-xs text-[#FCF8F0] hover:text-[#E89E86] hover:border-[#E89E86] transition-colors cursor-pointer"
            >
              {tText(UI_COPY.nav.gear, lang)}
            </button>
            {import.meta.env.DEV && (
              <Link
                to="/admin"
                className="px-3.5 py-1.5 bg-[#CD6A51] hover:bg-[#E25B22] font-ui-clean text-xs text-[#FCF8F0] transition-colors"
              >
                {tText(UI_COPY.footer.openStudio, lang)}
              </Link>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};
