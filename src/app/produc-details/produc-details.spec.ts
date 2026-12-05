import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProducDetails } from './produc-details';

describe('ProducDetails', () => {
  let component: ProducDetails;
  let fixture: ComponentFixture<ProducDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProducDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(ProducDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
