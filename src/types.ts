export type Lang = 'th' | 'en';

export interface BilingualText {
  th: string;
  en: string;
}

export interface ExifMetadata {
  camera: string;
  lens: string;
  focalLength: string;
  aperture: string;
  shutter: string;
  iso: string;
  dateTaken?: string;
}

export interface PhotoUrls {
  thumb: string;
  display: string;
  master: string;
}

export type ChapterLayout = 'full' | 'split-left' | 'split-right' | 'center-note' | 'before-after';

export interface StoryPhoto {
  id: string;
  urls: PhotoUrls;
  beforeUrl?: string; // Optional flat/ungraded ARW preview for Before/After slider
  width: number;
  height: number;
  layout: ChapterLayout;
  title?: BilingualText;
  caption: BilingualText;
  storyNote?: BilingualText;
  locationNote?: BilingualText;
  exif: ExifMetadata;
}

export type StoryMotif = 'bangkok-street' | 'northern-mist' | 'human-portrait';

export interface PhotoStory {
  id: string;
  slug: string;
  title: BilingualText;
  subtitle: BilingualText;
  location: BilingualText;
  date: string;
  category: 'street' | 'nature' | 'portrait';
  motif: StoryMotif;
  coverPhotoId: string;
  intro: BilingualText;
  outro?: BilingualText;
  photos: StoryPhoto[];
}

export interface LensItem {
  id: string;
  name: string;
  focalRange: string;
  note: BilingualText;
}

export interface PhotographerProfile {
  siteTitle: BilingualText;
  siteTagline: BilingualText;
  photographerName: BilingualText;
  bio: BilingualText;
  location: BilingualText;
  cameraName: string;
  cameraSensor: string;
  workflowNote: BilingualText;
  lenses: LensItem[];
  social?: {
    instagram?: string;
    email?: string;
  };
}

export interface SiteContent {
  profile: PhotographerProfile;
  stories: PhotoStory[];
}
