export type Language = 'ar' | 'en';

export type SectionId = 'home' | 'about' | 'guide' | 'get-involved';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface SafetyGuideRule {
  number: string;
  title: BilingualText;
  detail: BilingualText;
}

export interface SafetyGuideGroup {
  id: 'drivers' | 'passengers' | 'pedestrians';
  label: BilingualText;
  summary: BilingualText;
  rules: SafetyGuideRule[];
}

export interface ShareMessage {
  id: string;
  context: BilingualText;
  text: BilingualText;
}
