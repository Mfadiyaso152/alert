export type Language = 'ar' | 'en';

export type CampaignCategory = 'all' | 'focus' | 'motion' | 'shared';

export type CampaignId =
  | 'distracted-driving'
  | 'speeding'
  | 'seat-belt'
  | 'following-distance'
  | 'pedestrian-safety'
  | 'tired-driving'
  | 'mobile-phone';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface CampaignItem {
  id: CampaignId;
  number: string;
  category: Exclude<CampaignCategory, 'all'>;
  categoryLabel: BilingualText;
  title: BilingualText;
  headline: BilingualText;
  explanation: BilingualText;
  safetyTip: BilingualText;
  posterTagline: BilingualText;
}

export interface QuizQuestion {
  id: string;
  topic: BilingualText;
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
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
