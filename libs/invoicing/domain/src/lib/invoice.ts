import { FinancingOffer } from "./financing-offer";
import { InvoiceStatus } from "./invoice-status";
import { DateTime, ID, Money } from "./scalars";

export type InvoiceBase = {
  id: ID;
  invoiceNumber: string;
  supplierName: string;
  buyerName: string;
  amount: Money;
  currency: string; // ISO 4217, e.g. USD
  dueDate: DateTime;
}

export type DraftInvoice = InvoiceBase & {
  status: InvoiceStatus.DRAFT;
}

export type ApprovedInvoice = InvoiceBase & {
  status: InvoiceStatus.APPROVED;
  financingOffer: FinancingOffer;
}

export type FinancingRequestedInvoice = InvoiceBase & {
  status: InvoiceStatus.FINANCING_REQUESTED;
  financingOffer: FinancingOffer;
};
export type FinancedInvoice = InvoiceBase & {
  status: InvoiceStatus.FINANCED;
};
export type PaidInvoice = InvoiceBase & {
  status: InvoiceStatus.PAID;
};
export type RejectedInvoice = InvoiceBase & {
  status: InvoiceStatus.REJECTED;
};

export type Invoice = 
  DraftInvoice
  | ApprovedInvoice
  | FinancingRequestedInvoice
  | FinancedInvoice
  | PaidInvoice
  | RejectedInvoice;
