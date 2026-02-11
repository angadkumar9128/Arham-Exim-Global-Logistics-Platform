
export type Language = 'en' | 'zh';

export interface Service {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  icon: string;
}

export interface NavItem {
  label: Record<Language, string>;
  path: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface InquiryFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  serviceType: string;
  origin: string;
  destination: string;
  message: string;
}

export interface Branch {
  name: Record<Language, string>;
  address: Record<Language, string>;
  phone: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: Record<Language, string>;
  timestamp: number;
}
