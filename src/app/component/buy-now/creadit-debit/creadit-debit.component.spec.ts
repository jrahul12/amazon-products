import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreaditDebitComponent } from './creadit-debit.component';

describe('CreaditDebitComponent', () => {
  let component: CreaditDebitComponent;
  let fixture: ComponentFixture<CreaditDebitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreaditDebitComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreaditDebitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
