import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsResaymen } from './details-resaymen';

describe('DetailsResaymen', () => {
  let component: DetailsResaymen;
  let fixture: ComponentFixture<DetailsResaymen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DetailsResaymen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailsResaymen);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
