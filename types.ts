export interface FormData {
  name: string;
  phone: string;
  email: string;
  businessType: string;
  goal: string;
  currentLink: string;
  features: string[];
  deadline: string;
  budget: string;
  details: string;
}

export type FeatureOption = {
  id: string;
  label: string;
};

export const FEATURE_OPTIONS: FeatureOption[] = [
  { id: 'pages', label: 'Pages' },
  { id: 'booking', label: 'Booking' },
  { id: 'payments', label: 'Payments' },
  { id: 'forms', label: 'Forms' },
  { id: 'seo', label: 'SEO' },
];