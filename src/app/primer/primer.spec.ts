import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Primer } from './primer';

describe('Primer', () => {
  let component: Primer;
  let fixture: ComponentFixture<Primer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Primer],
    }).compileComponents();

    fixture = TestBed.createComponent(Primer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
