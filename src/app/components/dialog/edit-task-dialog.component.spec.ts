import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { of } from 'rxjs';
import { Task } from '../../models/task';
import { LabelService } from '../../services/label.service';
import { TaskService } from '../../services/task.service';
import { mockLabelService } from '../../testing/mocks/label.mock';
import { mockTask } from '../../testing/mocks/task.mock';
import { typeInto } from '../../testing/utils/test-bed-helpers';
import { fromIsoDate, toIsoDate } from '../../shared/due-date';
import { provideLocaleDateAdapter } from '../../shared/locale-date-adapter';
import { EditTaskDialogComponent, editTaskDialogSize } from './edit-task-dialog.component';

describe('EditTaskDialogComponent', () => {
  const task: Task = mockTask({ id: 3, title: 'Old', description: 'Desc' });

  function setUp(data: Task) {
    const tasks = jasmine.createSpyObj<TaskService>('TaskService', ['updateTask']);
    tasks.updateTask.and.callFake((_id, changes) => of({ ...data, ...changes, subtasks: data.subtasks }));
    TestBed.configureTestingModule({
      imports: [EditTaskDialogComponent],
      providers: [
        provideNoopAnimations(),
        provideLocaleDateAdapter(),
        { provide: TaskService, useValue: tasks },
        { provide: LabelService, useValue: mockLabelService() },
        { provide: MatDialogRef, useValue: jasmine.createSpyObj('MatDialogRef', ['close']) },
        { provide: MAT_DIALOG_DATA, useValue: { task: data } }
      ]
    });
    const fixture = TestBed.createComponent(EditTaskDialogComponent);
    fixture.detectChanges();
    return { tasks, fixture, page: fixture.nativeElement as HTMLElement };
  }

  it('names the task in the header, with its due date or that it is done', () => {
    const overdue = setUp(mockTask({ id: 5, title: 'Pay rent', dueDate: '2000-01-01' })).page;
    expect(overdue.querySelector('.subtitle')?.textContent?.trim()).toBe('Pay rent');
    expect(overdue.querySelector('.status-overdue')).not.toBeNull();
    TestBed.resetTestingModule();

    const done = setUp(mockTask({ id: 6, completed: true, dueDate: '2000-01-01' })).page;
    expect(done.querySelector('.status-done')?.textContent).toContain('Completed');
    expect(done.querySelector('.status-overdue')).toBeNull();
    TestBed.resetTestingModule();

    const noDate = setUp(mockTask({ id: 7, dueDate: null })).page;
    expect(noDate.querySelector('.status')).toBeNull();
  });

  it('has a close button with an accessible name', () => {
    const { page } = setUp(task);
    expect(page.querySelector('.close-button')?.getAttribute('aria-label')).toBe('Close');
  });

  it('fills the screen on phones and keeps a fixed width elsewhere', () => {
    expect(editTaskDialogSize(true)).toEqual(jasmine.objectContaining({ width: '100vw', panelClass: 'full-screen-dialog' }));
    expect(editTaskDialogSize(false)).toEqual(jasmine.objectContaining({ width: '480px' }));
  });

  it('shows the current due date and saves a new one as YYYY-MM-DD', () => {
    const { tasks, fixture, page } = setUp(mockTask({ id: 4, dueDate: '2026-12-05' }));
    const input = page.querySelector<HTMLInputElement>('[formcontrolname="dueDate"]')!;
    expect(fromIsoDate('2026-12-05')!.getTime()).toBe(new Date(input.value).getTime());

    typeInto(page, 'dueDate', '12/31/2026');
    fixture.componentInstance.onSubmit();

    expect(tasks.updateTask.calls.mostRecent().args[1].dueDate).toBe('2026-12-31');
  });

  it('removes the due date with the cross', () => {
    const { tasks, fixture, page } = setUp(mockTask({ id: 4, dueDate: '2026-12-05' }));

    page.querySelector<HTMLButtonElement>('button[aria-label="Remove due date"]')!.click();
    fixture.detectChanges();
    fixture.componentInstance.onSubmit();

    expect(tasks.updateTask.calls.mostRecent().args[1].dueDate).toBeNull();
  });

  it('saves the changes and returns the updated task', () => {
    const updated = { ...task, title: 'New' };
    const tasks = jasmine.createSpyObj<TaskService>('TaskService', ['updateTask']);
    tasks.updateTask.and.returnValue(of(updated));
    const dialogRef = jasmine.createSpyObj<MatDialogRef<EditTaskDialogComponent, Task>>('MatDialogRef', ['close']);

    TestBed.configureTestingModule({
      imports: [EditTaskDialogComponent],
      providers: [
        provideNoopAnimations(),
        provideLocaleDateAdapter(),
        { provide: TaskService, useValue: tasks },
        { provide: LabelService, useValue: mockLabelService() },
        { provide: MatDialogRef, useValue: dialogRef },
        { provide: MAT_DIALOG_DATA, useValue: { task } }
      ]
    });
    const fixture = TestBed.createComponent(EditTaskDialogComponent);
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector<HTMLInputElement>('[formcontrolname="title"]')?.value).toBe('Old');
    typeInto(page, 'title', '  New  ');
    fixture.componentInstance.onSubmit();

    expect(tasks.updateTask).toHaveBeenCalledWith(3, {
      title: 'New',
      description: 'Desc',
      completed: false,
      dueDate: null,
      priority: 0,
      labelIds: [],
      recurrence: 0,
      today: jasmine.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
      subtasks: []
    });
    expect(dialogRef.close).toHaveBeenCalledWith(updated);
  });

  it('shows the task priority and labels and saves new ones', async () => {
    const { tasks, fixture, page } = setUp(mockTask({ id: 8, priority: 1, labelIds: [10] }));
    // The chip listbox selects its chips a microtask after they render.
    await fixture.whenStable();
    fixture.detectChanges();
    const pressed = () =>
      Array.from(page.querySelectorAll('mat-button-toggle.mat-button-toggle-checked')).map(
        toggle => toggle.textContent!.replace('flag', '').trim()
      );
    expect(pressed()).toEqual(['Low']);
    const selected = () =>
      Array.from(page.querySelectorAll('mat-chip-option.mat-mdc-chip-selected')).map(chip => chip.textContent!.trim());
    expect(selected()).toEqual(['Errands']);

    Array.from(page.querySelectorAll<HTMLButtonElement>('mat-button-toggle button'))
      .find(button => button.textContent?.includes('High'))!
      .click();
    Array.from(page.querySelectorAll<HTMLElement>('mat-chip-option'))
      .find(chip => chip.textContent?.includes('Work'))!
      .querySelector<HTMLElement>('.mdc-evolution-chip__action')!
      .click();
    fixture.detectChanges();
    fixture.componentInstance.onSubmit();

    const changes = tasks.updateTask.calls.mostRecent().args[1];
    expect(changes.priority).toBe(3);
    expect(changes.labelIds).toEqual([10, 11]);
  });

  describe('checklist', () => {
    const withChecklist = () =>
      setUp(
        mockTask({
          id: 9,
          subtasks: [
            { id: 1, title: 'Tickets', completed: true },
            { id: 2, title: 'Hotel', completed: false }
          ]
        })
      );
    const rows = (page: HTMLElement) =>
      Array.from(page.querySelectorAll<HTMLInputElement>('.item-input')).map(input => input.value);
    const sent = (tasks: jasmine.SpyObj<TaskService>) => tasks.updateTask.calls.mostRecent().args[1].subtasks;

    it('adds items with Enter and saves the whole list, new items without an id', () => {
      const { tasks, fixture, page } = withChecklist();
      expect(rows(page)).toEqual(['Tickets', 'Hotel']);

      const input = page.querySelector<HTMLInputElement>('.new-item-field input')!;
      input.value = '  Pack  ';
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
      fixture.detectChanges();
      expect(rows(page)).toEqual(['Tickets', 'Hotel', 'Pack']);
      expect(input.value).toBe('');

      fixture.componentInstance.onSubmit();
      expect(sent(tasks)).toEqual([
        { id: 1, title: 'Tickets', completed: true },
        { id: 2, title: 'Hotel', completed: false },
        { id: undefined, title: 'Pack', completed: false }
      ]);
    });

    it('renames, removes and drops blank items', () => {
      const { tasks, fixture, page } = withChecklist();
      const [tickets, hotel] = Array.from(page.querySelectorAll<HTMLInputElement>('.item-input'));
      hotel.value = 'Book hotel';
      hotel.dispatchEvent(new Event('input'));
      tickets.value = '   ';
      tickets.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      fixture.componentInstance.onSubmit();
      expect(sent(tasks)).toEqual([{ id: 2, title: 'Book hotel', completed: false }]);

      page.querySelector<HTMLButtonElement>('button[aria-label="Remove Book hotel"]')!.click();
      fixture.detectChanges();
      expect(rows(page)).toEqual(['   ']);
    });

    it('moves an item with Alt and the arrow keys', () => {
      const { tasks, fixture, page } = withChecklist();
      const hotel = page.querySelectorAll<HTMLInputElement>('.item-input')[1];

      hotel.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', altKey: true }));
      fixture.detectChanges();
      expect(rows(page)).toEqual(['Hotel', 'Tickets']);

      fixture.componentInstance.onSubmit();
      expect(sent(tasks)!.map(item => item.id)).toEqual([2, 1]);
    });

    it('stops adding at 50 items', () => {
      const many = Array.from({ length: 50 }, (_, i) => ({ id: i + 1, title: `Item ${i}`, completed: false }));
      const { page } = setUp(mockTask({ id: 10, subtasks: many }));
      expect(page.querySelector<HTMLInputElement>('.new-item-field input')!.disabled).toBeTrue();
      expect(page.textContent).toContain('A task can have up to 50 subtasks.');
    });
  });

  it('repeats from today when the task has no due date, and saves how often', () => {
    const { tasks, fixture, page } = setUp(mockTask({ id: 11, dueDate: null }));
    const select = page.querySelector<HTMLSelectElement>('select[formcontrolname="recurrence"]')!;
    expect(select.selectedOptions[0].textContent?.trim()).toBe('Does not repeat');

    select.selectedIndex = 3;
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    expect(page.textContent).toContain('When you complete it, it comes back on its next date.');

    fixture.componentInstance.onSubmit();
    const changes = tasks.updateTask.calls.mostRecent().args[1];
    expect(changes.recurrence).toBe(3);
    expect(changes.dueDate).toBe(toIsoDate(new Date()));
  });
});
