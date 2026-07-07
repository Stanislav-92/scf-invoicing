import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Invoice } from '@scf-invoicing/domain';

@Component({
  selector: 'lib-invoice-row',
  imports: [DecimalPipe],
  templateUrl: './invoice-row.html',
  styleUrl: './invoice-row.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InvoiceRowComponent {
  invoice = input.required<Invoice>();
  canRequestFinancing = input(false);

  requestFinancing = output<string>();
}
