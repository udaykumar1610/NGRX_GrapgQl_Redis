import { TestBed } from '@angular/core/testing';

import { GqlProductService } from './gql-product.service';

describe('GqlProductService', () => {
  let service: GqlProductService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GqlProductService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
