import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DevelopmentProcess } from './development-process';

describe('DevelopmentProcess', () => {
  let component: DevelopmentProcess;
  let fixture: ComponentFixture<DevelopmentProcess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DevelopmentProcess],
    }).compileComponents();

    fixture = TestBed.createComponent(DevelopmentProcess);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
