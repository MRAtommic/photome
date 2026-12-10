import React, { useCallback, useEffect, useState } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import type { Lang, SiteContent } from './types';
import { assetUrl } from './utils/assets';
import { SiteHeader } from './components/SiteHeader';
import { GearModal } from './components/GearModal';
import { HomePage } from './pages/HomePage';
import { StoryPage } from './pages/StoryPage';
import { AdminStudioPage } from './pages/AdminStudioPage';

export const App: React.FC = () => {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('photobook-lang');
    return saved === 'en' ? 'en' : 'th';
  });
  const [content, setContent] = useState<SiteContent | null>(null);
  const [gearOpen, setGearOpen] = useState(false);

  // Wire relative texture URLs so they resolve both in local dev & any GitHub Pages subpath
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--saa-paper-url', `url("${assetUrl('textures/saa-paper.webp')}")`);
    root.style.setProperty(
      '--cardstock-grain-url',
      `url("${assetUrl('textures/cardstock-grain.png')}")`
    );
  }, []);

  const loadContent = useCallback(async () => {
    try {
      const endpoint = import.meta.env.DEV
        ? '/api/studio/content'
        : assetUrl('data/site-content.json');
      const res = await fetch(endpoint, { cache: 'no-store' });
      if (!res.ok) throw new Error('Failed to load site content');
      const data = (await res.json()) as SiteContent;
      setContent(data);
    } catch {
      const res = await fetch(assetUrl('data/site-content.json'));
      const data = (await res.json()) as SiteContent;
      setContent(data);
    }
  }, []);

  useEffect(() => {
    loadContent();
  }, [loadContent]);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('photobook-lang', lang);
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'th' ? 'en' : 'th'));

  if (!content) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#EFE5D4] text-[#203932] font-mono-tech text-xs tracking-widest">
        OPENING PHOTO BOOK...
      </div>
    );
  }

  return (
    <HashRouter>
      <div className="saa-folio-surface min-h-screen">
        <SiteHeader
          lang={lang}
          onToggleLang={toggleLang}
          profile={content.profile}
          onInspectGear={() => setGearOpen(true)}
        />

        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                lang={lang}
                content={content}
                onInspectGear={() => setGearOpen(true)}
              />
            }
          />
          <Route
            path="/story/:slug"
            element={<StoryPage lang={lang} content={content} />}
          />
          <Route
            path="/admin"
            element={
              <AdminStudioPage
                lang={lang}
                content={content}
                onContentSaved={(next) => setContent(next)}
              />
            }
          />
        </Routes>

        <GearModal
          open={gearOpen}
          onClose={() => setGearOpen(false)}
          lang={lang}
          profile={content.profile}
        />
      </div>
    </HashRouter>
  );
};

export default App;
