import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InvoiceListFeatureComponent } from './invoice-list-feature';

describe('InvoiceListFeatureComponent', () => {
  let component: InvoiceListFeatureComponent;
  let fixture: ComponentFixture<InvoiceListFeatureComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvoiceListFeatureComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InvoiceListFeatureComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
