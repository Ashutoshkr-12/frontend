export type PageId = 'home' | 'about' | 'services' | 'feedback' | 'getconnection' | 'contact' | 'admin';

export type ServicePlan = {
  icon: string;
  price: string;
  name: string;
  description: string;
  features: string[];
  featured?: boolean;
  badge?: string;
};

export type Review = {
  initials: string;
  name: string;
  date: string;
  rating: number;
  message: string;
};

export type Office = {
  name: string;
  address: string;
  phone: string;
  isHq?: boolean;
  pin: { left: string; top: string };
  coords?: string;
};
