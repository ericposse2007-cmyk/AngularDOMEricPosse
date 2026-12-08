import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Segon } from './segon';

describe('Segon', () => {
  let component: Segon;
  let fixture: ComponentFixture<Segon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Segon],
    }).compileComponents();

    fixture = TestBed.createComponent(Segon);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
