export type FieldType = "text" | "number" | "date" | "select";

export interface CategoryField {
  key: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  options?: string[];
}

export interface FaqItem { q: string; a: string; }

export interface CategoryConfig {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  fields: CategoryField[];
  faq: FaqItem[];
}

export interface InvoiceItem {
  id: string;
  name: string;
  qty: number;
  unit: string;
  price: number;
  discount: number;
}

export interface InvoiceState {
  businessName: string;
  logoText: string;
  address: string;
  whatsapp: string;
  invoiceNumber: string;
  date: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  items: InvoiceItem[];
  taxPercent: number;
  paymentMethod: string;
  amountPaid: number;
  paymentStatus: string;
  notes: string;
  details: Record<string, string>;
}
