import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpiDashComponent } from './upi-dash.component';

describe('UpiDashComponent', () => {
  let component: UpiDashComponent;
  let fixture: ComponentFixture<UpiDashComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UpiDashComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpiDashComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
