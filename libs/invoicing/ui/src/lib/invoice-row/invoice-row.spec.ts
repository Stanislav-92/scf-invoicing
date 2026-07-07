import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InvoiceRowComponent } from './invoice-row';

describe('InvoiceRowComponent', () => {
  let component: InvoiceRowComponent;
  let fixture: ComponentFixture<InvoiceRowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvoiceRowComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InvoiceRowComponent);
    fixture.componentRef.setInput('invoice', {
      id: '1',
      invoiceNumber: 'INV-1',
      supplierName: 'A',
      buyerName: 'B',
      amount: 100,
      currency: 'USD',
      dueDate: '2026-01-01',
      status: 'DRAFT',
    });
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
