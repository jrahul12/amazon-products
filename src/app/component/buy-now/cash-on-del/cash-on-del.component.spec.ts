import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CashOnDelComponent } from './cash-on-del.component';

describe('CashOnDelComponent', () => {
  let component: CashOnDelComponent;
  let fixture: ComponentFixture<CashOnDelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CashOnDelComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CashOnDelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
