import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { InvoiceListFeatureComponent } from '@scf-invoicing/invoicing-feature-list';

@Component({
  imports: [InvoiceListFeatureComponent, RouterModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'demo';
}
