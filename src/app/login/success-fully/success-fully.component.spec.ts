import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuccessFullyComponent } from './success-fully.component';

describe('SuccessFullyComponent', () => {
  let component: SuccessFullyComponent;
  let fixture: ComponentFixture<SuccessFullyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SuccessFullyComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SuccessFullyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
