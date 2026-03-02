import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddResAymen } from './add-res-aymen';

describe('AddResAymen', () => {
  let component: AddResAymen;
  let fixture: ComponentFixture<AddResAymen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddResAymen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddResAymen);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
