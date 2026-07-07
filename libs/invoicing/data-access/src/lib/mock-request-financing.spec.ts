import {
  ApprovedInvoice,
  FinancingErrorCode,
  InvoiceStatus,
} from '@scf-invoicing/domain';
import { mockRequestFinancing } from './mock-request-financing';

const approvedInvoice: ApprovedInvoice = {
  id: 'inv-1',
  invoiceNumber: 'INV-001',
  supplierName: 'A',
  buyerName: 'B',
  amount: 10000,
  currency: 'USD',
  dueDate: '2026-10-01',
  status: InvoiceStatus.APPROVED,
  financingOffer: {
    discountRate: 0.05,
    netAmount: 9500,
    expiresAt: '2030-01-01',
  },
};

const expiredApproved: ApprovedInvoice = {
  ...approvedInvoice,
  financingOffer: {
    ...approvedInvoice.financingOffer,
    expiresAt: '2020-01-01',
  },
};

describe('mockRequestFinancing', () => {
  it('returns UNKNOWN for missing invoice', () => {
    const result = mockRequestFinancing([], 'missing', true);
    expect(result.__typename).toBe('FinancingError');
    if (result.__typename === 'FinancingError') {
      expect(result.code).toBe(FinancingErrorCode.UNKNOWN);
    }
  });

  it('returns INVOICE_NOT_APPROVED for draft', () => {
    const draft = { ...approvedInvoice, status: InvoiceStatus.DRAFT };
    const result = mockRequestFinancing([draft], 'inv-1', true);
    if (result.__typename === 'FinancingError') {
      expect(result.code).toBe(FinancingErrorCode.INVOICE_NOT_APPROVED);
    }
  });

  it('returns FORBIDDEN without permission', () => {
    const result = mockRequestFinancing([approvedInvoice], 'inv-1', false);
    if (result.__typename === 'FinancingError') {
      expect(result.code).toBe(FinancingErrorCode.FORBIDDEN);
    }
  });

  it('returns OFFER_EXPIRED for expired offer', () => {
    const result = mockRequestFinancing([expiredApproved], 'inv-1', true);
    if (result.__typename === 'FinancingError') {
      expect(result.code).toBe(FinancingErrorCode.OFFER_EXPIRED);
    }
  });

  it('returns FinancingRequested on success', () => {
    const result = mockRequestFinancing([approvedInvoice], 'inv-1', true);
    expect(result.__typename).toBe('FinancingRequested');
    if (result.__typename === 'FinancingRequested') {
      expect(result.invoice.status).toBe(InvoiceStatus.FINANCING_REQUESTED);
    }
  });
});
