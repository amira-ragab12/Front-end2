import { TestBed } from '@angular/core/testing';

import { CartServiece } from './cart.serviece';

describe('CartServiece', () => {
  let service: CartServiece;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartServiece);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
