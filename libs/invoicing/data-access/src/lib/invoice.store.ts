import { computed } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { Invoice, InvoiceStatus, FinancingError } from '@scf-invoicing/domain';
import { mockInvoices } from './mock-invoices';
import { mockRequestFinancing } from './mock-request-financing';

type InvoiceFilters = {
  status: InvoiceStatus | null;
  search: string;
};

type InvoiceState = {
  invoices: Invoice[];
  filters: InvoiceFilters;
  loading: boolean;
  financingError: FinancingError | null;
};

export const InvoiceStore = signalStore(
  { providedIn: 'root' },
  withState<InvoiceState>({
    invoices: [],
    filters: { status: null, search: '' },
    loading: false,
    financingError: null,
  }),
  withMethods((store) => ({
    loadInvoices() {
      patchState(store, { loading: true });
      patchState(store, { invoices: mockInvoices, loading: false })
    },
    setStatusFilter(status: InvoiceStatus | null) {
      patchState(store, {
        filters: { ...store.filters(), status }
      });
    },
    setSearch(search: string) {
      patchState(store, {
        filters: { ...store.filters(), search }
      })
    },
    requestFinancing(invoiceId: string, hasPermission: boolean) {
      const result = mockRequestFinancing(
        store.invoices(),
        invoiceId,
        hasPermission
      );

      if (result.__typename === 'FinancingRequested') {
        patchState(store, {
          invoices: store.invoices().map((invoice) => 
            invoice.id === result.invoice.id ? result.invoice : invoice
          ),
          financingError: null,
        });
      } else {
        patchState(store, { financingError: result });
      }
    }
  })),
  withComputed(({ invoices, filters }) => ({
    filteredInvoices: computed(() => {
      const { status, search } = filters();
      const q = search.trim().toLowerCase();

      return invoices().filter((invoice) => {
        if (status !== null && invoice.status !== status) {
          return false;
        }
        if (
          q &&
          !invoice.invoiceNumber.toLowerCase().includes(q) &&
          !invoice.buyerName.toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      });
    }),
  }))
);
