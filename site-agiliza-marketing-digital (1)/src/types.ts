export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  created_at: string;
  status: 'novos' | 'interessou' | 'não_interessou' | 'fechado';
  archived: boolean;
  scheduledDate?: string;
  reminderNotes?: string;
}

declare global {
  interface Window {
    fbq: any;
    _fbq: any;
    dataLayer: any[];
  }
}
