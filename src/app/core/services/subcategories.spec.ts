import { TestBed } from '@angular/core/testing';

import { Subcategories } from './subcategories';

describe('Subcategories', () => {
  let service: Subcategories;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Subcategories);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
