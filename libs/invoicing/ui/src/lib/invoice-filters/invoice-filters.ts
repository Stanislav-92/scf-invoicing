import { ChangeDetectionStrategy, Component, input, output } from "@angular/core";
import { InvoiceStatus } from "@scf-invoicing/domain";

@Component({
  selector: 'lib-invoice-filters',
  imports: [],
  templateUrl: './invoice-filters.html',
  styleUrl: './invoice-filters.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InvoiceFiltersComponent {
  status = input<InvoiceStatus | null>(null);
  search = input('');

  statusChange = output<InvoiceStatus | null>();
  searchChange = output<string>();

  onStatusChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.statusChange.emit(value === '' ? null : (value as InvoiceStatus))
  }

  onSearchChange(event: Event): void {
    this.searchChange.emit((event.target as HTMLInputElement).value);
  }
}