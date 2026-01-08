import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SingleCardDashboardComponent } from './single-card-dashboard.component';

describe('SingleCardDashboardComponent', () => {
  let component: SingleCardDashboardComponent;
  let fixture: ComponentFixture<SingleCardDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SingleCardDashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SingleCardDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
