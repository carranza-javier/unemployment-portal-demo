import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthlyReportForm } from './monthly-report-form';

describe('MonthlyReportForm', () => {
  let component: MonthlyReportForm;
  let fixture: ComponentFixture<MonthlyReportForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonthlyReportForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MonthlyReportForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
