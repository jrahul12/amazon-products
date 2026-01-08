import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuyNowMainComponent } from './buy-now-main.component';

describe('BuyNowMainComponent', () => {
  let component: BuyNowMainComponent;
  let fixture: ComponentFixture<BuyNowMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BuyNowMainComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuyNowMainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
