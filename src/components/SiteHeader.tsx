import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { Lang, PhotographerProfile } from '../types';
import { UI_COPY, tText } from '../i18n/translations';

interface SiteHeaderProps {
  lang: Lang;
  onToggleLang: () => void;
  profile: PhotographerProfile;
  onInspectGear: () => void;
}

/**
 * Quiet human photobook masthead — stripped of issue numbers and AI eyebrows.
 */
export const SiteHeader: React.FC<SiteHeaderProps> = ({
  lang,
  onToggleLang,
  profile,
  onInspectGear,
}) => {
  const location = useLocation();
  const isDev = import.meta.env.DEV;
  const isAdmin = location.pathname === '/admin';

  return (
    <header
      className="sticky top-0 z-40 w-full bg-[#F7EFE2] border-b border-[#18221E]/14"
      style={{ backgroundImage: 'var(--saa-paper-url)', backgroundSize: '256px 256px' }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 h-13 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="font-display-art text-base sm:text-lg text-[#18221E] hover:text-[#A94731] transition-colors truncate"
        >
          {tText(profile.siteTitle, lang)}
        </Link>

        <nav className="flex items-center gap-4 sm:gap-6">
          <Link
            to="/"
            className="hidden sm:inline font-ui-clean text-xs text-[#283933] hover:text-[#A94731] transition-colors"
          >
            {tText(UI_COPY.nav.stories, lang)}
          </Link>

          <button
            type="button"
            onClick={onInspectGear}
            className="font-ui-clean text-xs text-[#283933] hover:text-[#A94731] transition-colors cursor-pointer"
          >
            {tText(UI_COPY.nav.gear, lang)}
          </button>

          {isDev && (
            <Link
              to={isAdmin ? '/' : '/admin'}
              className={`font-ui-clean text-xs px-2.5 py-1 border transition-colors ${
                isAdmin
                  ? 'bg-[#203932] text-[#F8F2E7] border-[#203932]'
                  : 'text-[#A94731] border-[#A94731]/40 hover:bg-[#A94731] hover:text-[#FCF8F0]'
              }`}
            >
              {isAdmin ? tText(UI_COPY.nav.home, lang) : tText(UI_COPY.nav.studio, lang)}
            </Link>
          )}

          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Switch language Thai / English"
            className="inline-flex items-center border border-[#18221E]/22 bg-[#EFE5D4] font-mono-tech text-[10.5px] cursor-pointer"
          >
            <span
              className={`px-2 py-0.5 transition-colors ${
                lang === 'th' ? 'bg-[#203932] text-[#FCF8F0]' : 'text-[#4A5B54]'
              }`}
            >
              ไทย
            </span>
            <span
              className={`px-2 py-0.5 transition-colors ${
                lang === 'en' ? 'bg-[#203932] text-[#FCF8F0]' : 'text-[#4A5B54]'
              }`}
            >
              EN
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
};
