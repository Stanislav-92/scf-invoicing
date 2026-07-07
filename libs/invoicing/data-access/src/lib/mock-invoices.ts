import {
  ApprovedInvoice,
  DraftInvoice,
  FinancedInvoice,
  Invoice,
  InvoiceStatus,
} from '@scf-invoicing/domain';

const approvedInvoice: ApprovedInvoice = {
  id: 'inv-1',
  invoiceNumber: 'INV-001',
  supplierName: 'IF Liberty',
  buyerName: 'Marz Co',
  amount: 150000,
  currency: 'USD',
  dueDate: '2026-10-01',
  status: InvoiceStatus.APPROVED,
  financingOffer: {
    discountRate: 0.05,
    netAmount: 142500,
    expiresAt: '2026-07-15',
  },
};

const draftInvoice: DraftInvoice = {
  id: 'inv-2',
  invoiceNumber: 'INV-002',
  supplierName: 'IF Liberty',
  buyerName: 'Cathedral Ltd',
  amount: 80000,
  currency: 'EUR',
  dueDate: '2026-11-01',
  status: InvoiceStatus.DRAFT,
};

const financedInvoice: FinancedInvoice = {
  id: 'inv-3',
  invoiceNumber: 'INV-003',
  supplierName: 'Global Parts',
  buyerName: 'Kolo Corp',
  amount: 250000,
  currency: 'USD',
  dueDate: '2026-09-15',
  status: InvoiceStatus.FINANCED,
};

export const mockInvoices: Invoice[] = [
  approvedInvoice,
  draftInvoice,
  financedInvoice,
];
