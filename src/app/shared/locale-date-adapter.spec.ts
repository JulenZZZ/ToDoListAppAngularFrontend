import { TestBed } from '@angular/core/testing';
import { DateAdapter } from '@angular/material/core';
import { LocaleDateAdapter, provideLocaleDateAdapter } from './locale-date-adapter';

describe('LocaleDateAdapter', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideLocaleDateAdapter()] }));

  function adapter(locale: string): LocaleDateAdapter {
    const instance = TestBed.inject(DateAdapter) as LocaleDateAdapter;
    instance.setLocale(locale);
    return instance;
  }

  it('reads typed dates in the order of each language', () => {
    expect(adapter('en-US').parse('12/31/2026')).toEqual(new Date(2026, 11, 31));
    expect(adapter('es-ES').parse('31/12/2026')).toEqual(new Date(2026, 11, 31));
    expect(adapter('pl-PL').parse('31.12.2026')).toEqual(new Date(2026, 11, 31));
    expect(adapter('es-ES').parse('5/1/26')).toEqual(new Date(2026, 0, 5));
  });

  it('rejects dates that do not exist', () => {
    const es = adapter('es-ES');
    expect(es.isValid(es.parse('31/02/2026')!)).toBeFalse();
  });

  it('shows dates in the format of each language', () => {
    const date = new Date(2026, 11, 31);
    expect(adapter('es-ES').format(date, { year: 'numeric', month: 'numeric', day: 'numeric' })).toBe('31/12/2026');
    expect(adapter('pl-PL').format(date, { year: 'numeric', month: 'numeric', day: 'numeric' })).toBe('31.12.2026');
  });
});
