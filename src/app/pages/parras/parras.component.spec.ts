import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParrasComponent } from './parras.component';

describe('ParrasComponent', () => {
  let component: ParrasComponent;
  let fixture: ComponentFixture<ParrasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ParrasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParrasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
