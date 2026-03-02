import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListresAymen } from './listres-aymen';

describe('ListresAymen', () => {
  let component: ListresAymen;
  let fixture: ComponentFixture<ListresAymen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListresAymen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListresAymen);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
