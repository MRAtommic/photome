import type { BilingualText, Lang } from '../types';

export function tText(text: BilingualText | undefined, lang: Lang): string {
  if (!text) return '';
  return text[lang] || text.th || text.en || '';
}

export const UI_COPY = {
  nav: {
    home: { th: 'สารบัญ', en: 'Index' },
    stories: { th: 'บันทึกภาพถ่าย', en: 'Stories' },
    gear: { th: 'กล้องคู่ใจ', en: 'Camera' },
    studio: { th: 'จัดการภาพ', en: 'Studio' },
  },
  hero: {
    scrollPrompt: { th: 'เปิดอ่านสมุดภาพ', en: 'Open the book' },
    cameraStickerHint: { th: 'Sony α6000 สีเทา · 16–50mm', en: 'Gray Sony α6000 · 16–50mm' },
    boxStickerLabel: { th: 'ดูรายละเอียดกล้องและเลนส์', en: 'View camera & lenses' },
  },
  index: {
    heading: { th: 'บันทึกการเดินทาง', en: 'Selected Stories' },
    subheading: {
      th: 'เรื่องเล่าสั้นๆ ระหว่างทาง กับภาพถ่ายที่เก็บไว้ในความทรงจำ',
      en: 'Quiet notes from the road and the frames kept along the way.',
    },
    filterAll: { th: 'ทั้งหมด', en: 'All' },
    filterStreet: { th: 'วัดและเมืองเก่า', en: 'Old Town & Night' },
    filterNature: { th: 'ระหว่างทาง', en: 'Along the Way' },
    filterPortrait: { th: 'ผู้คนและริมคลอง', en: 'Canal & People' },
    framesCount: { th: 'ภาพ', en: 'photos' },
    readStory: { th: 'อ่านต่อ', en: 'Read' },
    hasBeforeAfter: { th: 'เทียบก่อน–หลังแต่งสี', en: 'RAW / Graded' },
  },
  story: {
    backHome: { th: 'กลับสารบัญ', en: 'Back to index' },
    clickToZoom: { th: 'กดที่ภาพเพื่อดูรายละเอียดเต็ม', en: 'Click photo to inspect full detail' },
    beforeLabel: { th: 'ก่อนเกลี่ยสี', en: 'Flat RAW' },
    afterLabel: { th: 'หลังเกลี่ยสี', en: 'Color Graded' },
    dragCompare: { th: 'เลื่อนซ้าย–ขวาเพื่อเทียบสี', en: 'Slide to compare' },
    nextStory: { th: 'บทถัดไป', en: 'Next story' },
    endOfRoll: { th: 'จบบันทึก', en: 'Fin' },
    exifTitle: { th: 'ค่าชัตเตอร์', en: 'Exposure' },
  },
  lightbox: {
    masterBadge: { th: 'ไฟล์ความละเอียดเต็ม', en: 'Full resolution' },
    loadingMaster: { th: 'กำลังเปิดไฟล์เต็ม...', en: 'Loading full frame...' },
    zoomIn: { th: 'ขยาย 100%', en: 'Zoom 100%' },
    zoomReset: { th: 'พอดีจอ', en: 'Fit' },
    dragToPan: { th: 'ลากเพื่อเลื่อนดูภาพ', en: 'Drag to pan' },
    close: { th: 'ปิด', en: 'Close' },
  },
  gear: {
    title: { th: 'กล้องและเลนส์ที่พกติดตัว', en: 'What I Carry' },
    subtitle: {
      th: 'บันทึกทุกเรื่องราวด้วยไฟล์ RAW ก่อนนำมาเกลี่ยสีอย่างเบามือให้ใกล้ความรู้สึกตอนที่ตาเห็นจริง',
      en: 'Shot in RAW and lightly graded to hold onto the warmth of the moment.',
    },
    lensesHeading: { th: 'เลนส์ที่ใช้', en: 'Lenses' },
    workflowHeading: { th: 'การทำสีภาพ', en: 'Color & Detail' },
    close: { th: 'ปิด', en: 'Close' },
  },
  footer: {
    craftNote: {
      th: 'บันทึกภาพถ่ายและเรื่องราวส่วนตัว — ถ่ายด้วย Sony α6000',
      en: 'A personal Thai photo journal — shot on Sony α6000.',
    },
    openStudio: { th: 'เปิดหน้าจัดการภาพ (/admin)', en: 'Open Studio (/admin)' },
  },
} as const;
