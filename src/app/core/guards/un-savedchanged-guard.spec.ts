import { TestBed } from '@angular/core/testing';
import { CanDeactivateFn } from '@angular/router';

import { unSavedchangedGuard } from './un-savedchanged-guard';

describe('unSavedchangedGuard', () => {
  const executeGuard: CanDeactivateFn<unknown> = (...guardParameters) =>
    TestBed.runInInjectionContext(() => unSavedchangedGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
