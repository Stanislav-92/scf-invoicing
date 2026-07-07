import { TestBed } from '@angular/core/testing';
import { FinancingErrorCode, InvoiceStatus } from '@scf-invoicing/domain';
import { InvoiceStore } from './invoice.store';

describe('InvoiceStore', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('loadInvoices loads mock invoices', () => {
    const store = TestBed.inject(InvoiceStore);
    store.loadInvoices();

    expect(store.invoices()).toHaveLength(3);
    expect(store.loading()).toBe(false);
  });

  it('filteredInvoices filters by status', () => {
    const store = TestBed.inject(InvoiceStore);
    store.loadInvoices();
    store.setStatusFilter(InvoiceStatus.APPROVED);

    expect(store.filteredInvoices()).toHaveLength(1);
    expect(store.filteredInvoices()[0].id).toBe('inv-1');
  });

  it('filteredInvoices filters by buyer search', () => {
    const store = TestBed.inject(InvoiceStore);
    store.loadInvoices();
    store.setSearch('Marz');

    expect(store.filteredInvoices()).toHaveLength(1);
    expect(store.filteredInvoices()[0].invoiceNumber).toBe('INV-001');
  });

  it('requestFinancing updates approved invoice on success', () => {
    const store = TestBed.inject(InvoiceStore);
    store.loadInvoices();

    store.requestFinancing('inv-1', true);

    const updated = store.invoices().find((i) => i.id === 'inv-1');
    expect(updated?.status).toBe(InvoiceStatus.FINANCING_REQUESTED);
    expect(store.financingError()).toBeNull();
  });

  it('requestFinancing sets error for non-approved invoice', () => {
    const store = TestBed.inject(InvoiceStore);
    store.loadInvoices();

    store.requestFinancing('inv-2', true);

    expect(store.financingError()?.code).toBe(
      FinancingErrorCode.INVOICE_NOT_APPROVED,
    );
  });

  it('requestFinancing sets FORBIDDEN without permission', () => {
    const store = TestBed.inject(InvoiceStore);
    store.loadInvoices();

    store.requestFinancing('inv-1', false);

    expect(store.financingError()?.code).toBe(FinancingErrorCode.FORBIDDEN);
  });
});
