import { TestBed } from '@angular/core/testing';
import { CanMatchFn } from '@angular/router';

import { userCanMatchGuard } from './user-can-match-guard';

describe('userCanMatchGuard', () => {
  const executeGuard: CanMatchFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => userCanMatchGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
