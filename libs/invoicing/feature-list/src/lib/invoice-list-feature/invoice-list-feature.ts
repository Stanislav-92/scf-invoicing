import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import {
  InvoiceFiltersComponent,
  InvoiceRowComponent,
} from '@scf-invoicing/invoicing-ui';
import { InvoiceStore } from '@scf-invoicing/invoicing-data-access';
import { AuthStore } from '@scf-invoicing/auth-data-access';
import { ApprovedInvoice, canRequestFinancing, Invoice, InvoiceStatus } from '@scf-invoicing/domain';

@Component({
  selector: 'lib-invoice-list-feature',
  imports: [InvoiceFiltersComponent, InvoiceRowComponent],
  templateUrl: './invoice-list-feature.html',
  styleUrl: './invoice-list-feature.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InvoiceListFeatureComponent implements OnInit {
  protected readonly invoiceStore = inject(InvoiceStore);
  protected readonly authStore = inject(AuthStore);

  ngOnInit(): void {
    this.invoiceStore.loadInvoices();
  }

  canRequest(invoice: Invoice): boolean {
    if (invoice.status !== InvoiceStatus.APPROVED) {
      return false;
    }
    return canRequestFinancing(
      invoice as ApprovedInvoice,
      this.authStore.hasSupplierFinancing(),
    );
  }

  onRequestFinancing(invoiceId: string): void {
    this.invoiceStore.requestFinancing(
      invoiceId,
      this.authStore.hasSupplierFinancing(),
    );
  }
}
