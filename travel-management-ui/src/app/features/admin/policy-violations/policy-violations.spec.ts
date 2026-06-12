import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyViolations } from './policy-violations';

describe('PolicyViolations', () => {
  let component: PolicyViolations;
  let fixture: ComponentFixture<PolicyViolations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PolicyViolations],
    }).compileComponents();

    fixture = TestBed.createComponent(PolicyViolations);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
