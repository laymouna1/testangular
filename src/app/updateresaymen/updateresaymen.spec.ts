import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Updateresaymen } from './updateresaymen';

describe('Updateresaymen', () => {
  let component: Updateresaymen;
  let fixture: ComponentFixture<Updateresaymen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Updateresaymen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Updateresaymen);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
