import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { EMPTY, throwError } from 'rxjs';
import { LabelService } from '../../services/label.service';
import { mockLabelService } from '../../testing/mocks/label.mock';
import { LabelsDialogComponent } from './labels-dialog.component';

describe('LabelsDialogComponent', () => {
  let labels: ReturnType<typeof mockLabelService>;
  let dialogRef: jasmine.SpyObj<MatDialogRef<LabelsDialogComponent, number[]>>;
  let snackBar: { open: jasmine.Spy };

  function setUp() {
    labels = mockLabelService();
    dialogRef = jasmine.createSpyObj('MatDialogRef', ['close', 'backdropClick', 'keydownEvents']);
    dialogRef.backdropClick.and.returnValue(EMPTY);
    dialogRef.keydownEvents.and.returnValue(EMPTY);
    snackBar = { open: jasmine.createSpy('open') };
    TestBed.configureTestingModule({
      imports: [LabelsDialogComponent],
      providers: [
        provideNoopAnimations(),
        { provide: LabelService, useValue: labels },
        { provide: MatDialogRef, useValue: dialogRef },
        { provide: MatSnackBar, useValue: snackBar }
      ]
    });
    const fixture = TestBed.createComponent(LabelsDialogComponent);
    fixture.detectChanges();
    return { fixture, page: fixture.nativeElement as HTMLElement };
  }

  const button = (page: HTMLElement, text: string) =>
    Array.from(page.querySelectorAll<HTMLButtonElement>('button')).find(b => b.textContent?.includes(text))!;

  function typeName(page: HTMLElement, selector: string, value: string) {
    const input = page.querySelector<HTMLInputElement>(selector)!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
  }

  it('lists the labels and creates a new one, returning its id on close', () => {
    const { fixture, page } = setUp();
    expect(Array.from(page.querySelectorAll('.label-row .chip-text')).map(e => e.textContent)).toEqual(['Errands', 'Work']);

    typeName(page, '.new-label input', '  Home  ');
    page.querySelector<HTMLButtonElement>('.new-label .swatch.label-green')!.click();
    fixture.detectChanges();
    button(page, 'Add label').click();
    fixture.detectChanges();

    expect(labels.create).toHaveBeenCalledOnceWith({ name: 'Home', color: 'green' });
    expect(page.querySelector<HTMLInputElement>('.new-label input')!.value).toBe('');

    button(page, 'Done').click();
    expect(dialogRef.close).toHaveBeenCalledWith([100]);
  });

  it('asks before deleting a label', () => {
    const { fixture, page } = setUp();
    page.querySelector<HTMLButtonElement>('button[aria-label="Delete Work"]')!.click();
    fixture.detectChanges();
    expect(page.querySelector('.confirm')?.textContent).toContain('Delete "Work"?');
    expect(labels.remove).not.toHaveBeenCalled();

    button(page, 'Delete Work').click();
    fixture.detectChanges();
    expect(labels.remove).toHaveBeenCalledOnceWith(11);
    expect(page.querySelector('.confirm')).toBeNull();
  });

  it('renames a label in place', () => {
    const { fixture, page } = setUp();
    page.querySelector<HTMLButtonElement>('button[aria-label="Edit Errands"]')!.click();
    fixture.detectChanges();
    typeName(page, '.label-row input', 'Shopping');
    fixture.detectChanges();
    button(page, 'Save').click();
    fixture.detectChanges();

    expect(labels.update).toHaveBeenCalledOnceWith(10, { name: 'Shopping', color: 'orange' });
  });

  it('explains a duplicate name', () => {
    const { fixture, page } = setUp();
    labels.create.and.returnValue(throwError(() => new HttpErrorResponse({ status: 409, error: { code: 'duplicate_label' } })));
    typeName(page, '.new-label input', 'work');
    fixture.detectChanges();
    button(page, 'Add label').click();

    expect(snackBar.open).toHaveBeenCalledWith('You already have a label with that name.', 'Close', jasmine.any(Object));
  });
});
