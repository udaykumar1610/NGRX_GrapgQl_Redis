import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GqlProductComponent } from './gql-product.component';

describe('GqlProductComponent', () => {
  let component: GqlProductComponent;
  let fixture: ComponentFixture<GqlProductComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GqlProductComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GqlProductComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
