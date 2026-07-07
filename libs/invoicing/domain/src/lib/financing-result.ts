import { FinancingRequestedInvoice } from "./invoice"

export enum FinancingErrorCode {
  INVOICE_NOT_APPROVED = 'INVOICE_NOT_APPROVED',
  OFFER_EXPIRED = 'OFFER_EXPIRED',
  FORBIDDEN = 'FORBIDDEN',
  UNKNOWN = 'UNKNOWN',
}

export type FinancingRequested = {
  __typename: 'FinancingRequested';
  invoice: FinancingRequestedInvoice;
}

export type FinancingError = {
  __typename: 'FinancingError';
  code: FinancingErrorCode;
  message: string;
}

export type RequestFinancingResult = FinancingRequested | FinancingError;
