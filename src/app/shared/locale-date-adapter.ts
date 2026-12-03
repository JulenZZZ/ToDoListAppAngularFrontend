import { Injectable, Provider } from '@angular/core';
import { DateAdapter, MAT_DATE_FORMATS, MAT_NATIVE_DATE_FORMATS, NativeDateAdapter } from '@angular/material/core';

type Part = 'day' | 'month' | 'year';

/**
 * The native adapter only reads dates the way `Date.parse` does (month first).
 * This one reads typed dates in the order of the current locale: 31/12/2026 in Spanish, 31.12.2026 in Polish.
 */
@Injectable()
export class LocaleDateAdapter extends NativeDateAdapter {
  override parse(value: unknown, parseFormat?: object): Date | null {
    if (typeof value === 'string') {
      const numbers = value.trim().split(/\D+/).filter(Boolean).map(Number);
      if (numbers.length === 3) {
        const parts: Record<Part, number> = { day: 0, month: 0, year: 0 };
        this.partOrder().forEach((part, index) => (parts[part] = numbers[index]));
        const year = parts.year < 100 ? 2000 + parts.year : parts.year;
        const date = new Date(year, parts.month - 1, parts.day);
        // Rejects impossible dates such as 31/02
        return date.getMonth() === parts.month - 1 && date.getDate() === parts.day ? date : this.invalid();
      }
    }
    return super.parse(value, parseFormat);
  }

  private partOrder(): Part[] {
    return new Intl.DateTimeFormat(this.locale)
      .formatToParts(new Date(2000, 10, 22))
      .map(part => part.type)
      .filter((type): type is Part => type === 'day' || type === 'month' || type === 'year');
  }
}

export function provideLocaleDateAdapter(): Provider[] {
  return [
    { provide: DateAdapter, useClass: LocaleDateAdapter },
    { provide: MAT_DATE_FORMATS, useValue: MAT_NATIVE_DATE_FORMATS }
  ];
}
