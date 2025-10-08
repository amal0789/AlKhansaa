export interface Attachment {
  id: string;
  type: 'image' | 'pdf';
  name: string;
  mime: string;
  url: string; // dataURL
  createdAt: string;
}

export interface Rule {
  id: string;
  type: 'behavior' | 'attendance';
  title: string;
  body: string;
  order: number;
  status: 'published' | 'draft';
  attachments: Attachment[];
  updatedAt: string;
}

export interface Student {
  id: string;
  name: string;
  grade: string;
  section: string;
  category: 'behavior' | 'attendance';
  monthHijri: number; // 1-12
  yearHijri: number;
  reason: string;
  attachments: Attachment[];
  status: 'hidden' | 'published';
  createdAt: string;
}

export interface Settings {
  adminPass: string;
  siteTitle: string;
  logoDataUrl?: string;
  primaryColor?: string;
  secondaryColor?: string;
}

export interface SMSData {
  rules: Rule[];
  students: Student[];
  settings: Settings;
}

export const HIJRI_MONTHS = [
  'محرم',
  'صفر',
  'ربيع الأول',
  'ربيع الثاني',
  'جمادى الأولى',
  'جمادى الآخرة',
  'رجب',
  'شعبان',
  'رمضان',
  'شوال',
  'ذو القعدة',
  'ذو الحجة'
];
