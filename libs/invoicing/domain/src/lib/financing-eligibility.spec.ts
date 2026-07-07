import { InvoiceStatus } from './invoice-status';
import { canRequestFinancing } from './financing-eligibility';
import { ApprovedInvoice } from './invoice';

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
    expiresAt: '2026-12-31',
  },
};

describe('canRequestFinancing', () => {
  it('returns true when user has supplier:financing permission', () => {
    expect(canRequestFinancing(approvedInvoice, true)).toBe(true);
  });
  it('returns false when user lacks permission', () => {
    expect(canRequestFinancing(approvedInvoice, false)).toBe(false);
  });
});
