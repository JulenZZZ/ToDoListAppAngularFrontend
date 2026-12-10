import { provideHttpClient, withXhr } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { EnvironmentProviders, Provider } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { provideLocaleDateAdapter } from '../../shared/locale-date-adapter';

/** Router, a fake HTTP backend and no-op animations: what most specs need. */
export function provideTestApp(): (Provider | EnvironmentProviders)[] {
  return [provideRouter([]), provideHttpClient(withXhr()), provideHttpClientTesting(), provideNoopAnimations(), provideLocaleDateAdapter()];
}

export function httpTesting(): HttpTestingController {
  return TestBed.inject(HttpTestingController);
}

/** Types into an input found by its formControlName, as a user would. */
export function typeInto(root: HTMLElement, controlName: string, value: string): void {
  const input = root.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[formcontrolname="${controlName}"]`);
  if (!input) {
    throw new Error(`No input with formControlName "${controlName}"`);
  }
  input.value = value;
  input.dispatchEvent(new Event('input'));
}
