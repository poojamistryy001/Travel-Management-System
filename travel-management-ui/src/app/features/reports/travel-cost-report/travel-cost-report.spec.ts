import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TravelCostReport } from './travel-cost-report';

describe('TravelCostReport', () => {
  let component: TravelCostReport;
  let fixture: ComponentFixture<TravelCostReport>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TravelCostReport],
    }).compileComponents();

    fixture = TestBed.createComponent(TravelCostReport);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
