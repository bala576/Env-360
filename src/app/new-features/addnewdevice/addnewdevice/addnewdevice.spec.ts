import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Addnewdevice } from './addnewdevice';

describe('Addnewdevice', () => {
  let component: Addnewdevice;
  let fixture: ComponentFixture<Addnewdevice>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Addnewdevice]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Addnewdevice);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
