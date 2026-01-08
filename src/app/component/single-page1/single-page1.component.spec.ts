import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SinglePage1Component } from './single-page1.component';

describe('SinglePage1Component', () => {
  let component: SinglePage1Component;
  let fixture: ComponentFixture<SinglePage1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SinglePage1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SinglePage1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
