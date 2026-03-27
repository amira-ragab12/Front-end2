import { CanDeactivateFn } from '@angular/router';
import { ICanComponentDeactivate } from '../models/canDeactivate.model';
import { Component } from '@angular/core';

export const unSavedchangedGuard: CanDeactivateFn<ICanComponentDeactivate> = (
  component,
  currentRoute,
  currentState,
  nextState,
) => {
  return component.canDeactivate ? component.canDeactivate() : true;
};
