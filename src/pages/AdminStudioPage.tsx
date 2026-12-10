import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUp,
  Camera,
  CheckCircle2,
  Eye,
  GitBranch,
  ImagePlus,
  Plus,
  Save,
  Sparkles,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import type {
  ChapterLayout,
  Lang,
  PhotoStory,
  SiteContent,
  StoryMotif,
  StoryPhoto,
} from '../types';
import { assetUrl } from '../utils/assets';

interface AdminStudioPageProps {
  lang: Lang;
  content: SiteContent;
  onContentSaved: (next: SiteContent) => void;
}

type StudioTab = 'stories' | 'gear' | 'deploy';

export const AdminStudioPage: React.FC<AdminStudioPageProps> = ({
  lang,
  content,
  onContentSaved,
}) => {
  const [studioAvailable, setStudioAvailable] = useState<boolean>(import.meta.env.DEV);
  const [draft, setDraft] = useState<SiteContent>(() => structuredClone(content));
  const [tab, setTab] = useState<StudioTab>('stories');
  const [selectedStoryId, setSelectedStoryId] = useState<string>(content.stories[0]?.id ?? '');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string>('');
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    if (!import.meta.env.DEV) {
      setStudioAvailable(false);
      return;
    }
    fetch('/api/studio/health')
      .then((r) => setStudioAvailable(r.ok))
      .catch(() => setStudioAvailable(false));
  }, []);

  const selectedStory =
    draft.stories.find((s) => s.id === selectedStoryId) ?? draft.stories[0] ?? null;

  const showToast = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 4200);
  };

  const handleSaveAll = async (nextDraft: SiteContent = draft) => {
    setSaving(true);
    try {
      const res = await fetch('/api/studio/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nextDraft),
      });
      if (!res.ok) throw new Error('Failed to save');
      onContentSaved(structuredClone(nextDraft));
      showToast(
        lang === 'th'
          ? 'บันทึกข้อมูลลง public/data/site-content.json เรียบร้อยแล้ว'
          : 'Saved to public/data/site-content.json'
      );
    } catch {
      showToast(lang === 'th' ? 'เกิดข้อผิดพลาดในการบันทึก' : 'Error saving changes');
    } finally {
      setSaving(false);
    }
  };

  const updateStory = (storyId: string, updater: (story: PhotoStory) => PhotoStory) => {
    setDraft((prev) => ({
      ...prev,
      stories: prev.stories.map((s) => (s.id === storyId ? updater(s) : s)),
    }));
  };

  const createNewStory = () => {
    const id = `story-${Date.now()}`;
    const newStory: PhotoStory = {
      id,
      slug: `trip-${Date.now().toString().slice(-5)}`,
      title: { th: 'เรื่องราวใหม่จากทริปล่าสุด', en: 'Untitled Photo Story' },
      subtitle: {
        th: 'คำโปรยสั้นๆ เล่าอารมณ์ของทริปนี้',
        en: 'A short subtitle capturing the mood of this trip',
      },
      location: { th: 'ประเทศไทย', en: 'Thailand' },
      date: new Date().toISOString().slice(0, 10),
      category: 'street',
      motif: 'bangkok-street',
      coverPhotoId: '',
      intro: {
        th: 'เริ่มต้นเขียนเรื่องราวและความทรงจำของภาพชุดนี้ที่นี่...',
        en: 'Begin writing the story behind this series of frames...',
      },
      outro: { th: '', en: '' },
      photos: [],
    };
    setDraft((prev) => ({ ...prev, stories: [newStory, ...prev.stories] }));
    setSelectedStoryId(id);
  };

  const deleteStory = (storyId: string) => {
    const confirmed = window.confirm(
      lang === 'th' ? 'ต้องการลบเรื่องราวนี้ใช่ไหม?' : 'Delete this story?'
    );
    if (!confirmed) return;
    setDraft((prev) => {
      const remaining = prev.stories.filter((s) => s.id !== storyId);
      if (selectedStoryId === storyId) {
        setSelectedStoryId(remaining[0]?.id ?? '');
      }
      return { ...prev, stories: remaining };
    });
  };

  const uploadFilesToStory = async (files: FileList | File[]) => {
    if (!selectedStory) return;
    const list = Array.from(files).filter((f) => f.type.startsWith('image/'));
    if (!list.length) return;

    setUploading(true);
    try {
      const uploadedPhotos: StoryPhoto[] = [];
      for (const file of list) {
        const res = await fetch('/api/studio/upload', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/octet-stream',
            'x-filename': encodeURIComponent(file.name),
            'x-upload-kind': 'photo',
          },
          body: file,
        });
        if (!res.ok) throw new Error('Upload failed');
        const data = await res.json();
        uploadedPhotos.push({
          id: data.id,
          urls: data.urls,
          width: data.width,
          height: data.height,
          layout: uploadedPhotos.length % 2 === 0 ? 'full' : 'split-left',
          title: { th: '', en: '' },
          caption: {
            th: file.name.replace(/\.[^.]+$/, ''),
            en: file.name.replace(/\.[^.]+$/, ''),
          },
          storyNote: { th: '', en: '' },
          locationNote: { th: '', en: '' },
          exif: {
            camera: data.exif?.camera || 'Sony α6000',
            lens: data.exif?.lens || '',
            focalLength: data.exif?.focalLength || '',
            aperture: data.exif?.aperture || '',
            shutter: data.exif?.shutter || '',
            iso: data.exif?.iso || '',
            dateTaken: data.exif?.dateTaken || '',
          },
        });
      }

      const nextDraft: SiteContent = {
        ...draft,
        stories: draft.stories.map((s) => {
          if (s.id !== selectedStory.id) return s;
          const merged = [...s.photos, ...uploadedPhotos];
          return {
            ...s,
            coverPhotoId: s.coverPhotoId || merged[0]?.id || '',
            photos: merged,
          };
        }),
      };

      setDraft(nextDraft);
      await handleSaveAll(nextDraft);
      showToast(
        lang === 'th'
          ? `อัปโหลด ${uploadedPhotos.length} ภาพ (Dual-Tier + EXIF) และบันทึกเรียบร้อย`
          : `Uploaded ${uploadedPhotos.length} photo(s) with Dual-Tier sharpness & EXIF`
      );
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Upload failed'
      );
    } finally {
      setUploading(false);
    }
  };

  const uploadBeforeImage = async (photoId: string, file: File) => {
    if (!selectedStory) return;
    setUploading(true);
    try {
      const res = await fetch('/api/studio/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/octet-stream',
          'x-filename': encodeURIComponent(file.name),
          'x-upload-kind': 'before',
        },
        body: file,
      });
      if (!res.ok) throw new Error('Before upload failed');
      const data = await res.json();

      updateStory(selectedStory.id, (s) => ({
        ...s,
        photos: s.photos.map((p) =>
          p.id === photoId ? { ...p, beforeUrl: data.url, layout: 'before-after' } : p
        ),
      }));
      showToast(
        lang === 'th'
          ? 'แนบภาพ Before (Flat RAW) เรียบร้อย — อย่าลืมกด Save'
          : 'Attached Before (Flat RAW) image — click Save to persist'
      );
    } finally {
      setUploading(false);
    }
  };

  const movePhoto = (idx: number, dir: -1 | 1) => {
    if (!selectedStory) return;
    const target = idx + dir;
    if (target < 0 || target >= selectedStory.photos.length) return;
    updateStory(selectedStory.id, (s) => {
      const arr = [...s.photos];
      const [item] = arr.splice(idx, 1);
      arr.splice(target, 0, item);
      return { ...s, photos: arr };
    });
  };

  const removePhoto = (photo: StoryPhoto) => {
    if (!selectedStory) return;
    fetch('/api/studio/delete-files', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        paths: [photo.urls.thumb, photo.urls.display, photo.urls.master, photo.beforeUrl].filter(
          Boolean
        ),
      }),
    }).catch(() => {});

    updateStory(selectedStory.id, (s) => {
      const remaining = s.photos.filter((p) => p.id !== photo.id);
      return {
        ...s,
        coverPhotoId:
          s.coverPhotoId === photo.id ? remaining[0]?.id ?? '' : s.coverPhotoId,
        photos: remaining,
      };
    });
  };

  if (!studioAvailable) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 pt-24 bg-[#F4EBDD]">
        <div className="max-w-lg rounded-3xl bg-[#FAF5EC] p-8 paper-shadow-md border border-[#1E352F]/12 text-center">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#233B34] text-[#EAA48C]">
            <Camera className="w-6 h-6" />
          </span>
          <h1 className="mt-4 font-editorial text-2xl font-semibold text-[#1C2623]">
            {lang === 'th'
              ? 'Local Studio เปิดใช้งานได้เฉพาะในเครื่องของคุณ'
              : 'Local Studio Is Only Active in Local Dev Mode'}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#465C55]">
            {lang === 'th'
              ? 'หน้านี้ถูกปิดอัตโนมัติบน GitHub Pages เพื่อความปลอดภัย หากต้องการอัปโหลดรูปภาพใหม่หรือแก้ไข Story ให้รันคำสั่ง npm run dev ในเครื่องของคุณแล้วเปิด /#/admin ครับ'
              : 'For security on static GitHub Pages, the studio is disabled in production builds. Run npm run dev locally and visit /#/admin to upload photos and publish updates.'}
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-[#233B34] px-5 py-2.5 text-sm font-medium text-[#FAF5EC] hover:bg-[#D9785F] transition-colors"
          >
            {lang === 'th' ? 'กลับหน้าแรก' : 'Return Home'}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4EBDD] pt-24 pb-20 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Studio Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl bg-[#233B34] p-5 sm:p-6 text-[#FAF5EC] paper-shadow-md">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#EAA48C]">
              LOCAL STUDIO ADMIN · SHARP 4:4:4 + EXIFR
            </p>
            <h1 className="mt-1 font-editorial text-2xl sm:text-3xl font-semibold">
              {lang === 'th'
                ? 'สตูดิโอจัดการสมุดภาพ Sony α6000'
                : 'Sony α6000 Local Photo Book Studio'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {selectedStory && (
              <Link
                to={`/story/${selectedStory.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF5EC]/14 hover:bg-[#FAF5EC]/24 px-4 py-2 text-xs font-medium text-[#FAF5EC] transition-colors"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{lang === 'th' ? 'ดูหน้าจริง' : 'Preview Story'}</span>
              </Link>
            )}
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSaveAll()}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#D9785F] hover:bg-[#E26328] px-5 py-2 text-xs font-semibold text-[#FAF5EC] shadow-sm transition-colors cursor-pointer disabled:opacity-60"
            >
              <Save className="w-3.5 h-3.5" />
              <span>
                {saving
                  ? lang === 'th'
                    ? 'กำลังบันทึก...'
                    : 'Saving...'
                  : lang === 'th'
                  ? 'บันทึกทั้งหมด'
                  : 'Save All Changes'}
              </span>
            </button>
          </div>
        </div>

        {/* Toast banner */}
        {statusMsg && (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#1E352F] text-[#FAF5EC] px-4 py-3 text-sm paper-shadow-sm">
            <CheckCircle2 className="w-4 h-4 text-[#EAA48C] shrink-0" />
            <span>{statusMsg}</span>
          </div>
        )}

        {/* Navigation tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {(
            [
              {
                id: 'stories',
                label: lang === 'th' ? 'เรื่องราวและภาพถ่าย' : 'Stories & Photos',
              },
              {
                id: 'gear',
                label: lang === 'th' ? 'โปรไฟล์และชุดกล้อง Sony α6000' : 'Profile & Sony α6000 Kit',
              },
              {
                id: 'deploy',
                label: lang === 'th' ? 'วิธี Deploy ขึ้น GitHub Pages' : 'Deploy to GitHub Pages',
              },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                tab === item.id
                  ? 'bg-[#1E352F] text-[#FAF5EC]'
                  : 'bg-[#FAF5EC] text-[#233B34] border border-[#1E352F]/12 hover:border-[#D9785F]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* TAB 1: STORIES & PHOTOS */}
        {tab === 'stories' && (
          <div className="mt-6 grid gap-6 lg:grid-cols-12 items-start">
            {/* Left sidebar: story list */}
            <aside className="lg:col-span-4 rounded-2xl bg-[#FAF5EC] p-4 paper-shadow-sm border border-[#1E352F]/10 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-lg font-semibold text-[#1C2623]">
                  {lang === 'th' ? 'รายการเรื่องราว' : 'All Stories'} ({draft.stories.length})
                </h2>
                <button
                  type="button"
                  onClick={createNewStory}
                  className="inline-flex items-center gap-1 rounded-full bg-[#233B34] hover:bg-[#D9785F] px-3 py-1.5 text-xs font-medium text-[#FAF5EC] transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{lang === 'th' ? 'สร้างใหม่' : 'New'}</span>
                </button>
              </div>

              <div className="space-y-2">
                {draft.stories.map((story) => {
                  const active = story.id === selectedStory?.id;
                  return (
                    <div
                      key={story.id}
                      onClick={() => setSelectedStoryId(story.id)}
                      className={`group flex items-center justify-between gap-2 rounded-xl p-3 cursor-pointer transition-colors border ${
                        active
                          ? 'bg-[#233B34] text-[#FAF5EC] border-[#233B34]'
                          : 'bg-[#F4EBDD]/70 text-[#1C2623] border-[#1E352F]/8 hover:border-[#D9785F]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-medium text-sm truncate">
                          {story.title.th || story.title.en}
                        </div>
                        <div
                          className={`text-[11px] font-mono-tech mt-0.5 ${
                            active ? 'text-[#EAA48C]' : 'text-[#556B64]'
                          }`}
                        >
                          {story.photos.length} frames · {story.date}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteStory(story.id);
                        }}
                        aria-label="Delete story"
                        className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                          active
                            ? 'text-[#FAF5EC]/70 hover:bg-[#D9785F] hover:text-[#FAF5EC]'
                            : 'text-[#6A7D77] hover:bg-red-100 hover:text-red-700'
                        }`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </aside>

            {/* Right editor pane */}
            {selectedStory && (
              <div className="lg:col-span-8 space-y-6">
                {/* Story metadata form */}
                <div className="rounded-2xl bg-[#FAF5EC] p-5 sm:p-6 paper-shadow-sm border border-[#1E352F]/10 space-y-4">
                  <h2 className="font-editorial text-xl font-semibold text-[#1C2623]">
                    {lang === 'th' ? 'ข้อมูลเรื่องราว (TH / EN)' : 'Story Details (TH / EN)'}
                  </h2>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-xs font-medium text-[#354B44]">
                      ชื่อเรื่อง (ไทย)
                      <input
                        type="text"
                        value={selectedStory.title.th}
                        onChange={(e) =>
                          updateStory(selectedStory.id, (s) => ({
                            ...s,
                            title: { ...s.title, th: e.target.value },
                          }))
                        }
                        className="mt-1 w-full rounded-xl bg-white px-3 py-2 text-sm border border-[#1E352F]/15 focus:outline-none focus:border-[#D9785F]"
                      />
                    </label>
                    <label className="block text-xs font-medium text-[#354B44]">
                      Title (English)
                      <input
                        type="text"
                        value={selectedStory.title.en}
                        onChange={(e) =>
                          updateStory(selectedStory.id, (s) => ({
                            ...s,
                            title: { ...s.title, en: e.target.value },
                          }))
                        }
                        className="mt-1 w-full rounded-xl bg-white px-3 py-2 text-sm border border-[#1E352F]/15 focus:outline-none focus:border-[#D9785F]"
                      />
                    </label>

                    <label className="block text-xs font-medium text-[#354B44]">
                      คำโปรย (ไทย)
                      <input
                        type="text"
                        value={selectedStory.subtitle.th}
                        onChange={(e) =>
                          updateStory(selectedStory.id, (s) => ({
                            ...s,
                            subtitle: { ...s.subtitle, th: e.target.value },
                          }))
                        }
                        className="mt-1 w-full rounded-xl bg-white px-3 py-2 text-sm border border-[#1E352F]/15"
                      />
                    </label>
                    <label className="block text-xs font-medium text-[#354B44]">
                      Subtitle (English)
                      <input
                        type="text"
                        value={selectedStory.subtitle.en}
                        onChange={(e) =>
                          updateStory(selectedStory.id, (s) => ({
                            ...s,
                            subtitle: { ...s.subtitle, en: e.target.value },
                          }))
                        }
                        className="mt-1 w-full rounded-xl bg-white px-3 py-2 text-sm border border-[#1E352F]/15"
                      />
                    </label>

                    <label className="block text-xs font-medium text-[#354B44]">
                      สถานที่ (ไทย)
                      <input
                        type="text"
                        value={selectedStory.location.th}
                        onChange={(e) =>
                          updateStory(selectedStory.id, (s) => ({
                            ...s,
                            location: { ...s.location, th: e.target.value },
                          }))
                        }
                        className="mt-1 w-full rounded-xl bg-white px-3 py-2 text-sm border border-[#1E352F]/15"
                      />
                    </label>
                    <label className="block text-xs font-medium text-[#354B44]">
                      Location (English)
                      <input
                        type="text"
                        value={selectedStory.location.en}
                        onChange={(e) =>
                          updateStory(selectedStory.id, (s) => ({
                            ...s,
                            location: { ...s.location, en: e.target.value },
                          }))
                        }
                        className="mt-1 w-full rounded-xl bg-white px-3 py-2 text-sm border border-[#1E352F]/15"
                      />
                    </label>

                    <label className="block text-xs font-medium text-[#354B44]">
                      URL Slug
                      <input
                        type="text"
                        value={selectedStory.slug}
                        onChange={(e) =>
                          updateStory(selectedStory.id, (s) => ({
                            ...s,
                            slug: e.target.value
                              .toLowerCase()
                              .replace(/[^a-z0-9-]+/g, '-'),
                          }))
                        }
                        className="mt-1 w-full rounded-xl bg-white px-3 py-2 text-sm font-mono-tech border border-[#1E352F]/15"
                      />
                    </label>
                    <label className="block text-xs font-medium text-[#354B44]">
                      วันที่ถ่าย (Date)
                      <input
                        type="date"
                        value={selectedStory.date}
                        onChange={(e) =>
                          updateStory(selectedStory.id, (s) => ({ ...s, date: e.target.value }))
                        }
                        className="mt-1 w-full rounded-xl bg-white px-3 py-2 text-sm font-mono-tech border border-[#1E352F]/15"
                      />
                    </label>

                    <label className="block text-xs font-medium text-[#354B44]">
                      หมวดหมู่ (Category)
                      <select
                        value={selectedStory.category}
                        onChange={(e) =>
                          updateStory(selectedStory.id, (s) => ({
                            ...s,
                            category: e.target.value as PhotoStory['category'],
                          }))
                        }
                        className="mt-1 w-full rounded-xl bg-white px-3 py-2 text-sm border border-[#1E352F]/15"
                      >
                        <option value="street">สตรีทและเมืองเก่า (Street)</option>
                        <option value="nature">ธรรมชาติและชนบท (Nature)</option>
                        <option value="portrait">ผู้คนระหว่างทาง (Portrait)</option>
                      </select>
                    </label>

                    <label className="block text-xs font-medium text-[#354B44]">
                      ฉากกระดาษตัดหัวเรื่อง (Paper-Cut Motif)
                      <select
                        value={selectedStory.motif}
                        onChange={(e) =>
                          updateStory(selectedStory.id, (s) => ({
                            ...s,
                            motif: e.target.value as StoryMotif,
                          }))
                        }
                        className="mt-1 w-full rounded-xl bg-white px-3 py-2 text-sm border border-[#1E352F]/15"
                      >
                        <option value="bangkok-street">วัดอรุณ & เมืองเก่า (Bangkok Street)</option>
                        <option value="northern-mist">ภูเขาหมอก ต้นตาล & บ้านไม้ (Northern Mist)</option>
                        <option value="human-portrait">โคมไฟเงาหนังตะลุง (Shadow Lantern)</option>
                      </select>
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-xs font-medium text-[#354B44]">
                      บทนำเรื่องราว (ไทย)
                      <textarea
                        rows={4}
                        value={selectedStory.intro.th}
                        onChange={(e) =>
                          updateStory(selectedStory.id, (s) => ({
                            ...s,
                            intro: { ...s.intro, th: e.target.value },
                          }))
                        }
                        className="mt-1 w-full rounded-xl bg-white px-3 py-2 text-sm border border-[#1E352F]/15"
                      />
                    </label>
                    <label className="block text-xs font-medium text-[#354B44]">
                      Story Opening Essay (English)
                      <textarea
                        rows={4}
                        value={selectedStory.intro.en}
                        onChange={(e) =>
                          updateStory(selectedStory.id, (s) => ({
                            ...s,
                            intro: { ...s.intro, en: e.target.value },
                          }))
                        }
                        className="mt-1 w-full rounded-xl bg-white px-3 py-2 text-sm border border-[#1E352F]/15"
                      />
                    </label>
                  </div>
                </div>

                {/* Drag & Drop Dual-Tier JPG Uploader */}
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragActive(true);
                  }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragActive(false);
                    uploadFilesToStory(e.dataTransfer.files);
                  }}
                  className={`rounded-2xl border-2 border-dashed p-6 text-center transition-colors ${
                    dragActive
                      ? 'border-[#D9785F] bg-[#D9785F]/10'
                      : 'border-[#1E352F]/22 bg-[#FAF5EC]'
                  }`}
                >
                  <Upload className="mx-auto w-8 h-8 text-[#D9785F]" />
                  <h3 className="mt-2 font-editorial text-lg font-semibold text-[#1C2623]">
                    {uploading
                      ? lang === 'th'
                        ? 'กำลังประมวลผลภาพ Dual-Tier & อ่านค่า EXIF...'
                        : 'Processing Dual-Tier Sharpness & Parsing EXIF...'
                      : lang === 'th'
                      ? 'ลากไฟล์ JPG จาก Sony α6000 มาวางที่นี่'
                      : 'Drag & Drop Sony α6000 Graded JPGs Here'}
                  </h3>
                  <p className="mt-1 text-xs text-[#4E645D] max-w-md mx-auto">
                    {lang === 'th'
                      ? 'ระบบจะอ่านค่ากล้อง EXIF อัตโนมัติ และสร้างทั้งภาพโชว์ 2400px (q95) + ไฟล์ Master 4:4:4 สำหรับซูม 100% โดยรักษาสี sRGB ให้ตรงเป๊ะ'
                      : 'Automatically reads EXIF metadata and generates 2400px q95 display + 4:4:4 Master files for 100% zoom with faithful sRGB colors.'}
                  </p>
                  <label className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#233B34] hover:bg-[#D9785F] px-5 py-2.5 text-xs font-medium text-[#FAF5EC] transition-colors cursor-pointer">
                    <ImagePlus className="w-4 h-4" />
                    <span>{lang === 'th' ? 'เลือกไฟล์ภาพจากเครื่อง' : 'Choose JPG Files'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      disabled={uploading}
                      onChange={(e) => {
                        if (e.target.files) uploadFilesToStory(e.target.files);
                        e.target.value = '';
                      }}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Photos list editor */}
                <div className="space-y-4">
                  {selectedStory.photos.map((photo, idx) => {
                    const isCover = selectedStory.coverPhotoId === photo.id;
                    return (
                      <div
                        key={photo.id}
                        className="rounded-2xl bg-[#FAF5EC] p-4 sm:p-5 paper-shadow-sm border border-[#1E352F]/10 space-y-4"
                      >
                        <div className="flex flex-col sm:flex-row gap-4">
                          <div className="relative w-full sm:w-44 aspect-[3/2] shrink-0 overflow-hidden rounded-xl bg-[#1E352F]">
                            <img
                              src={assetUrl(photo.urls.thumb || photo.urls.display)}
                              alt={photo.caption.th}
                              className="h-full w-full object-cover"
                            />
                            {isCover && (
                              <span className="absolute top-2 left-2 rounded bg-[#D9785F] px-2 py-0.5 font-mono-tech text-[10px] text-[#FAF5EC]">
                                COVER
                              </span>
                            )}
                          </div>

                          <div className="flex-1 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-mono-tech text-xs text-[#C45E45]">
                                FRAME {String(idx + 1).padStart(2, '0')} · {photo.width}×{photo.height}
                              </span>
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateStory(selectedStory.id, (s) => ({
                                      ...s,
                                      coverPhotoId: photo.id,
                                    }))
                                  }
                                  title="Set as cover photo"
                                  className={`p-1.5 rounded-lg border text-xs cursor-pointer ${
                                    isCover
                                      ? 'bg-[#D9785F] text-[#FAF5EC] border-[#D9785F]'
                                      : 'bg-white text-[#233B34] border-[#1E352F]/15 hover:border-[#D9785F]'
                                  }`}
                                >
                                  <Star className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => movePhoto(idx, -1)}
                                  className="p-1.5 rounded-lg bg-white border border-[#1E352F]/15 hover:border-[#D9785F] cursor-pointer"
                                >
                                  <ArrowUp className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => movePhoto(idx, 1)}
                                  className="p-1.5 rounded-lg bg-white border border-[#1E352F]/15 hover:border-[#D9785F] cursor-pointer"
                                >
                                  <ArrowDown className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => removePhoto(photo)}
                                  className="p-1.5 rounded-lg bg-white border border-red-200 text-red-700 hover:bg-red-50 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>

                            {/* Layout & Before/After attachment */}
                            <div className="flex flex-wrap items-center gap-3">
                              <select
                                value={photo.layout}
                                onChange={(e) =>
                                  updateStory(selectedStory.id, (s) => ({
                                    ...s,
                                    photos: s.photos.map((p) =>
                                      p.id === photo.id
                                        ? { ...p, layout: e.target.value as ChapterLayout }
                                        : p
                                    ),
                                  }))
                                }
                                className="rounded-lg bg-white px-2.5 py-1.5 text-xs border border-[#1E352F]/15"
                              >
                                <option value="full">เต็มความกว้าง (Full Spread)</option>
                                <option value="split-left">ภาพซ้าย · เรื่องราวขวา (Split Left)</option>
                                <option value="split-right">เรื่องราวซ้าย · ภาพขวา (Split Right)</option>
                                <option value="center-note">วางกลางพร้อมบันทึก (Center Editorial)</option>
                                <option value="before-after">สไลเดอร์เทียบ RAW / แต่งสี (Before/After)</option>
                              </select>

                              <label className="inline-flex items-center gap-1.5 rounded-lg bg-[#F4EBDD] hover:bg-[#E8D9C0] px-3 py-1.5 text-xs font-medium text-[#233B34] cursor-pointer">
                                <Sparkles className="w-3.5 h-3.5 text-[#D9785F]" />
                                <span>
                                  {photo.beforeUrl
                                    ? lang === 'th'
                                      ? 'เปลี่ยนภาพ Before (RAW)'
                                      : 'Replace Before (RAW)'
                                    : lang === 'th'
                                    ? '+ แนบภาพ Before (Flat RAW)'
                                    : '+ Attach Before (Flat RAW)'}
                                </span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) uploadBeforeImage(photo.id, file);
                                    e.target.value = '';
                                  }}
                                  className="hidden"
                                />
                              </label>
                            </div>

                            {/* EXIF editable mini row */}
                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                              {(
                                [
                                  ['lens', 'Lens'],
                                  ['focalLength', 'Focal'],
                                  ['aperture', 'f-stop'],
                                  ['shutter', 'Shutter'],
                                  ['iso', 'ISO'],
                                ] as const
                              ).map(([field, placeholder]) => (
                                <input
                                  key={field}
                                  type="text"
                                  placeholder={placeholder}
                                  value={photo.exif[field] || ''}
                                  onChange={(e) =>
                                    updateStory(selectedStory.id, (s) => ({
                                      ...s,
                                      photos: s.photos.map((p) =>
                                        p.id === photo.id
                                          ? { ...p, exif: { ...p.exif, [field]: e.target.value } }
                                          : p
                                      ),
                                    }))
                                  }
                                  className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-mono-tech border border-[#1E352F]/15"
                                />
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Story Note & Caption (TH / EN) */}
                        <div className="grid gap-3 sm:grid-cols-2">
                          <textarea
                            rows={2}
                            placeholder="เรื่องเล่าประจำภาพนี้ (ไทย)..."
                            value={photo.storyNote?.th || ''}
                            onChange={(e) =>
                              updateStory(selectedStory.id, (s) => ({
                                ...s,
                                photos: s.photos.map((p) =>
                                  p.id === photo.id
                                    ? {
                                        ...p,
                                        storyNote: {
                                          en: p.storyNote?.en || '',
                                          th: e.target.value,
                                        },
                                      }
                                    : p
                                ),
                              }))
                            }
                            className="w-full rounded-xl bg-white px-3 py-2 text-xs border border-[#1E352F]/15"
                          />
                          <textarea
                            rows={2}
                            placeholder="Story paragraph for this frame (English)..."
                            value={photo.storyNote?.en || ''}
                            onChange={(e) =>
                              updateStory(selectedStory.id, (s) => ({
                                ...s,
                                photos: s.photos.map((p) =>
                                  p.id === photo.id
                                    ? {
                                        ...p,
                                        storyNote: {
                                          th: p.storyNote?.th || '',
                                          en: e.target.value,
                                        },
                                      }
                                    : p
                                ),
                              }))
                            }
                            className="w-full rounded-xl bg-white px-3 py-2 text-xs border border-[#1E352F]/15"
                          />
                          <input
                            type="text"
                            placeholder="คำบรรยายใต้ภาพ (ไทย)"
                            value={photo.caption.th}
                            onChange={(e) =>
                              updateStory(selectedStory.id, (s) => ({
                                ...s,
                                photos: s.photos.map((p) =>
                                  p.id === photo.id
                                    ? { ...p, caption: { ...p.caption, th: e.target.value } }
                                    : p
                                ),
                              }))
                            }
                            className="w-full rounded-xl bg-white px-3 py-1.5 text-xs border border-[#1E352F]/15"
                          />
                          <input
                            type="text"
                            placeholder="Photo caption (English)"
                            value={photo.caption.en}
                            onChange={(e) =>
                              updateStory(selectedStory.id, (s) => ({
                                ...s,
                                photos: s.photos.map((p) =>
                                  p.id === photo.id
                                    ? { ...p, caption: { ...p.caption, en: e.target.value } }
                                    : p
                                ),
                              }))
                            }
                            className="w-full rounded-xl bg-white px-3 py-1.5 text-xs border border-[#1E352F]/15"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PROFILE & SONY a6000 GEAR */}
        {tab === 'gear' && (
          <div className="mt-6 rounded-2xl bg-[#FAF5EC] p-6 paper-shadow-sm border border-[#1E352F]/10 space-y-6">
            <h2 className="font-editorial text-2xl font-semibold text-[#1C2623]">
              {lang === 'th'
                ? 'ตั้งค่าชื่อเว็บ โปรไฟล์ และเลนส์ Sony α6000'
                : 'Site Identity & Sony α6000 Lens Kit'}
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-xs font-medium text-[#354B44]">
                ชื่อเว็บ (ไทย)
                <input
                  type="text"
                  value={draft.profile.siteTitle.th}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      profile: {
                        ...p.profile,
                        siteTitle: { ...p.profile.siteTitle, th: e.target.value },
                      },
                    }))
                  }
                  className="mt-1 w-full rounded-xl bg-white px-3 py-2 text-sm border border-[#1E352F]/15"
                />
              </label>
              <label className="block text-xs font-medium text-[#354B44]">
                Site Title (English)
                <input
                  type="text"
                  value={draft.profile.siteTitle.en}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      profile: {
                        ...p.profile,
                        siteTitle: { ...p.profile.siteTitle, en: e.target.value },
                      },
                    }))
                  }
                  className="mt-1 w-full rounded-xl bg-white px-3 py-2 text-sm border border-[#1E352F]/15"
                />
              </label>
              <label className="block text-xs font-medium text-[#354B44]">
                นามปากกาช่างภาพ (ไทย)
                <input
                  type="text"
                  value={draft.profile.photographerName.th}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      profile: {
                        ...p.profile,
                        photographerName: {
                          ...p.profile.photographerName,
                          th: e.target.value,
                        },
                      },
                    }))
                  }
                  className="mt-1 w-full rounded-xl bg-white px-3 py-2 text-sm border border-[#1E352F]/15"
                />
              </label>
              <label className="block text-xs font-medium text-[#354B44]">
                Photographer Name (English)
                <input
                  type="text"
                  value={draft.profile.photographerName.en}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      profile: {
                        ...p.profile,
                        photographerName: {
                          ...p.profile.photographerName,
                          en: e.target.value,
                        },
                      },
                    }))
                  }
                  className="mt-1 w-full rounded-xl bg-white px-3 py-2 text-sm border border-[#1E352F]/15"
                />
              </label>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-editorial text-lg font-semibold text-[#1C2623]">
                  {lang === 'th' ? 'รายการเลนส์ในกระเป๋า' : 'Lenses in Bag'}
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setDraft((p) => ({
                      ...p,
                      profile: {
                        ...p.profile,
                        lenses: [
                          ...p.profile.lenses,
                          {
                            id: `lens-${Date.now()}`,
                            name: 'Sony E 35mm f/1.8 OSS',
                            focalRange: '35mm · f/1.8',
                            note: { th: 'เลนส์คู่ใจ', en: 'Favorite lens' },
                          },
                        ],
                      },
                    }))
                  }
                  className="inline-flex items-center gap-1 rounded-full bg-[#233B34] px-3 py-1.5 text-xs text-[#FAF5EC] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{lang === 'th' ? 'เพิ่มเลนส์' : 'Add Lens'}</span>
                </button>
              </div>

              <div className="mt-3 space-y-3">
                {draft.profile.lenses.map((lens, idx) => (
                  <div
                    key={lens.id}
                    className="grid gap-3 sm:grid-cols-12 items-center rounded-xl bg-[#F4EBDD]/70 p-3 border border-[#1E352F]/10"
                  >
                    <input
                      type="text"
                      value={lens.name}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          profile: {
                            ...p.profile,
                            lenses: p.profile.lenses.map((l, i) =>
                              i === idx ? { ...l, name: e.target.value } : l
                            ),
                          },
                        }))
                      }
                      className="sm:col-span-4 rounded-lg bg-white px-3 py-1.5 text-xs border border-[#1E352F]/15"
                    />
                    <input
                      type="text"
                      value={lens.focalRange}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          profile: {
                            ...p.profile,
                            lenses: p.profile.lenses.map((l, i) =>
                              i === idx ? { ...l, focalRange: e.target.value } : l
                            ),
                          },
                        }))
                      }
                      className="sm:col-span-3 rounded-lg bg-white px-3 py-1.5 text-xs font-mono-tech border border-[#1E352F]/15"
                    />
                    <input
                      type="text"
                      value={lens.note.th}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          profile: {
                            ...p.profile,
                            lenses: p.profile.lenses.map((l, i) =>
                              i === idx ? { ...l, note: { ...l.note, th: e.target.value } } : l
                            ),
                          },
                        }))
                      }
                      className="sm:col-span-4 rounded-lg bg-white px-3 py-1.5 text-xs border border-[#1E352F]/15"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((p) => ({
                          ...p,
                          profile: {
                            ...p.profile,
                            lenses: p.profile.lenses.filter((_, i) => i !== idx),
                          },
                        }))
                      }
                      className="sm:col-span-1 justify-self-end p-1.5 text-red-700 hover:bg-red-100 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PUBLISH TO GITHUB PAGES GUIDE */}
        {tab === 'deploy' && (
          <div className="mt-6 rounded-2xl bg-[#FAF5EC] p-6 sm:p-8 paper-shadow-sm border border-[#1E352F]/10 space-y-5">
            <div className="flex items-center gap-2 text-[#D9785F] font-mono-tech text-xs uppercase tracking-wider">
              <GitBranch className="w-4 h-4" />
              <span>GitHub Pages Auto-Deploy</span>
            </div>
            <h2 className="font-editorial text-2xl font-semibold text-[#1C2623]">
              {lang === 'th'
                ? 'อัปเดตเว็บขึ้น GitHub Pages ใน 3 ขั้นตอน'
                : 'Publish Updates to GitHub Pages in 3 Steps'}
            </h2>
            <ol className="list-decimal list-inside space-y-3 text-sm leading-relaxed text-[#2C3E38]">
              <li>
                {lang === 'th'
                  ? 'อัปโหลดรูปและเขียน Story ในหน้านี้ แล้วกดปุ่ม "บันทึกทั้งหมด" ด้านบนขวา'
                  : 'Upload photos & write stories here, then click "Save All Changes" above.'}
              </li>
              <li>
                {lang === 'th'
                  ? 'บน GitHub Repository ของคุณ ไปที่ Settings → Pages → เลือก Source เป็น "GitHub Actions" (ตั้งค่าครั้งเดียว)'
                  : 'In your GitHub Repository, open Settings → Pages → set Source to "GitHub Actions" (one-time setup).'}
              </li>
              <li>
                {lang === 'th'
                  ? 'รันคำสั่งนี้ใน Terminal เพื่อส่งภาพและเรื่องราวใหม่ขึ้นเว็บจริง:'
                  : 'Run these commands in your terminal to publish live:'}
              </li>
            </ol>
            <pre className="rounded-xl bg-[#1C2623] p-4 font-mono-tech text-xs text-[#F4EBDD] overflow-x-auto">
{`git add .
git commit -m "Add new Sony a6000 photo story"
git push origin main`}
            </pre>
            <p className="text-xs text-[#4F655E]">
              {lang === 'th'
                ? 'ไฟล์ .github/workflows/deploy.yml พร้อมใช้งานแล้ว — ทุกครั้งที่ push GitHub Actions จะ Build เป็น Static Site และอัปเดตหน้าเว็บให้ฟรี 100% โดยซ่อนหน้า /admin อัตโนมัติ'
                : 'Your .github/workflows/deploy.yml workflow is ready — every push automatically builds and deploys the static photo book while keeping /admin disabled in production.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
