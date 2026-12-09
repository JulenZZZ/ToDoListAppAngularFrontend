import { HttpErrorResponse } from '@angular/common/http';
import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatSnackBar, MatSnackBarDismiss } from '@angular/material/snack-bar';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { of, Subject, throwError } from 'rxjs';
import { UserInfo } from '../../models/auth';
import { AuthService } from '../../services/auth.service';
import { LabelService } from '../../services/label.service';
import { LanguageService } from '../../services/language.service';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task';
import { toIsoDate } from '../../shared/due-date';
import { provideLocaleDateAdapter } from '../../shared/locale-date-adapter';
import { mockLabelService } from '../../testing/mocks/label.mock';
import { MOCK_TASKS, mockTask } from '../../testing/mocks/task.mock';
import { typeInto } from '../../testing/utils/test-bed-helpers';
import { CdkDragDrop } from '@angular/cdk/drag-drop';
import { CardsComponent, SORT_MODE_KEY } from './cards.component';

// The user's date sent with a completion, so the statistics count it on their day
const isoDate = jasmine.stringMatching(/^\d{4}-\d{2}-\d{2}$/);

describe('CardsComponent', () => {
  let tasks: jasmine.SpyObj<TaskService>;
  let snackBar: { open: jasmine.Spy };
  let dismissed: Subject<MatSnackBarDismiss>;
  let fixture: ComponentFixture<CardsComponent>;
  const user = signal<Partial<UserInfo> | null>(null);

  beforeEach(() => {
    tasks = jasmine.createSpyObj<TaskService>('TaskService', ['getTasksByUser', 'deleteTask', 'createTask', 'updateTask', 'reorderTasks']);
    tasks.getTasksByUser.and.returnValue(of(MOCK_TASKS));
    tasks.deleteTask.and.returnValue(of(undefined));
    tasks.reorderTasks.and.returnValue(of(undefined));
    tasks.updateTask.and.callFake((id, changes) => {
      const task = MOCK_TASKS.find(t => t.id === id)!;
      return of({ ...task, ...changes, subtasks: task.subtasks });
    });
    localStorage.removeItem(SORT_MODE_KEY);
    user.set(null);
    snackBar = {
      open: jasmine.createSpy('open').and.callFake(() => {
        dismissed = new Subject<MatSnackBarDismiss>();
        return { afterDismissed: () => dismissed };
      })
    };

    TestBed.configureTestingModule({
      imports: [CardsComponent],
      providers: [
        provideNoopAnimations(),
        provideLocaleDateAdapter(),
        { provide: TaskService, useValue: tasks },
        { provide: LabelService, useValue: mockLabelService() },
        { provide: AuthService, useValue: { user } },
        { provide: MatSnackBar, useValue: snackBar }
      ]
    });
    fixture = TestBed.createComponent(CardsComponent);
    fixture.detectChanges();
  });

  const page = () => fixture.nativeElement as HTMLElement;
  const titles = () =>
    Array.from(page().querySelectorAll('mat-card-title')).map(element => element.textContent?.trim());

  function clickDelete(title: string): void {
    page().querySelector<HTMLButtonElement>(`button[aria-label="Delete ${title}"]`)!.click();
    fixture.detectChanges();
  }

  function closeMessage(byUndo: boolean): void {
    dismissed.next({ dismissedByAction: byUndo });
    dismissed.complete();
    fixture.detectChanges();
  }

  function search(text: string): void {
    const input = page().querySelector<HTMLInputElement>('input[type="search"]')!;
    input.value = text;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  }

  describe('undo delete', () => {
    it('hides the task at once and only deletes it when the message closes', () => {
      clickDelete('Buy milk');

      expect(titles()).not.toContain('Buy milk');
      expect(snackBar.open).toHaveBeenCalledWith('"Buy milk" deleted', 'Undo', jasmine.any(Object));
      expect(tasks.deleteTask).not.toHaveBeenCalled();

      closeMessage(false);
      expect(tasks.deleteTask).toHaveBeenCalledOnceWith(1);
      expect(titles()).not.toContain('Buy milk');
    });

    it('puts the task back in its place and never calls the API when Undo is pressed', () => {
      const before = titles();
      clickDelete('Buy milk');

      closeMessage(true);

      expect(tasks.deleteTask).not.toHaveBeenCalled();
      expect(titles()).toEqual(before);
    });

    it('restores the task and explains when the API fails', () => {
      tasks.deleteTask.and.returnValue(throwError(() => new HttpErrorResponse({ status: 500 })));
      clickDelete('Buy milk');

      closeMessage(false);

      expect(titles()).toContain('Buy milk');
      expect(snackBar.open.calls.mostRecent().args[0]).toBe('Could not delete the task.');
    });

    it('confirms pending deletes when leaving the page', () => {
      clickDelete('Buy milk');

      fixture.destroy();

      expect(tasks.deleteTask).toHaveBeenCalledOnceWith(1);
    });
  });

  describe('due dates', () => {
    const daysFromToday = (days: number) => {
      const date = new Date();
      date.setDate(date.getDate() + days);
      return toIsoDate(date);
    };

    function showTasks(list: Task[]): void {
      tasks.getTasksByUser.and.returnValue(of(list));
      fixture.componentInstance.loadTasks();
      fixture.detectChanges();
    }

    it('sends the chosen due date when adding a task', () => {
      tasks.createTask.and.callFake(body => of(mockTask({ id: 9, ...body, subtasks: [] })));

      typeInto(page(), 'title', 'Renew passport');
      typeInto(page(), 'dueDate', '12/24/2026');
      fixture.detectChanges();
      page().querySelector('form.fixed-input')!.dispatchEvent(new Event('submit'));
      fixture.detectChanges();

      expect(tasks.createTask).toHaveBeenCalledWith({ title: 'Renew passport', description: '', dueDate: '2026-12-24' });
      expect(page().querySelector<HTMLInputElement>('[formcontrolname="dueDate"]')!.value).toBe('');
    });

    it('lists pending tasks by due date, without a date last', () => {
      showTasks([
        mockTask({ id: 1, title: 'No date' }),
        mockTask({ id: 2, title: 'Next week', dueDate: daysFromToday(7) }),
        mockTask({ id: 3, title: 'Tomorrow', dueDate: daysFromToday(1) })
      ]);

      expect(titles()).toEqual(['Tomorrow', 'Next week', 'No date']);
    });

    it('marks overdue pending tasks but not completed ones', () => {
      showTasks([
        mockTask({ id: 1, title: 'Late', dueDate: daysFromToday(-2) }),
        mockTask({ id: 2, title: 'Done late', dueDate: daysFromToday(-2), completed: true }),
        mockTask({ id: 3, title: 'Today', dueDate: daysFromToday(0) })
      ]);

      const chips = Array.from(page().querySelectorAll('.due')).map(chip => chip.className);
      expect(page().querySelectorAll('.due-overdue').length).toBe(1);
      expect(page().querySelector('.due-overdue')?.textContent).toContain('Overdue');
      expect(page().querySelector('.due-today')?.textContent).toContain('Due today');
      expect(chips.length).toBe(3);
    });
  });

  describe('drag and drop', () => {
    const component = () => fixture.componentInstance as unknown as { drop(event: CdkDragDrop<Task[], Task[], Task>): void };
    const list = (id: 'pending-list' | 'completed-list') => ({ id }) as never;

    function dropTask(title: string, from: 'pending-list' | 'completed-list', to: typeof from, previousIndex: number, currentIndex: number): void {
      const task = MOCK_TASKS.find(t => t.title === title)!;
      component().drop({
        item: { data: task },
        previousContainer: list(from),
        container: from === to ? list(from) : list(to),
        previousIndex,
        currentIndex
      } as unknown as CdkDragDrop<Task[], Task[], Task>);
      fixture.detectChanges();
    }

    function chooseMyOrder(): void {
      page().querySelector<HTMLButtonElement>('mat-button-toggle[value="custom"] button')!.click();
      fixture.detectChanges();
    }

    it('reorders pending tasks in "My order" and saves the order', () => {
      chooseMyOrder();
      // The same container object on both sides means a move inside the column
      const pending = list('pending-list');
      component().drop({
        item: { data: MOCK_TASKS[1] }, previousContainer: pending, container: pending, previousIndex: 1, currentIndex: 0
      } as unknown as CdkDragDrop<Task[], Task[], Task>);
      fixture.detectChanges();

      expect(titles()).toEqual(['Call the dentist', 'Buy milk', 'Pay rent']);
      expect(tasks.reorderTasks).toHaveBeenCalledOnceWith([2, 1, 3]);
      expect(localStorage.getItem(SORT_MODE_KEY)).toBe('custom');
    });

    it('only lets pending tasks be reordered in "My order", and nothing while searching', () => {
      const pendingList = () => page().querySelector('#pending-list')!;
      expect(fixture.componentInstance['canReorderPending']()).toBeFalse();

      chooseMyOrder();
      expect(fixture.componentInstance['canReorderPending']()).toBeTrue();

      search('milk');
      expect(pendingList().classList).toContain('cdk-drop-list-disabled');
    });

    it('completes a task dropped on the Completed column', () => {
      dropTask('Buy milk', 'pending-list', 'completed-list', 0, 0);

      expect(tasks.updateTask).toHaveBeenCalledOnceWith(1, {
        title: 'Buy milk', description: 'Semi-skimmed', dueDate: null, completed: true, today: isoDate
      });
      const completedTitles = Array.from(page().querySelectorAll('#completed-list mat-card-title')).map(e => e.textContent?.trim());
      expect(completedTitles).toEqual(['Buy milk', 'Pay rent']);
      expect(tasks.reorderTasks).toHaveBeenCalledOnceWith([2, 1, 3]);
    });

    it('puts the task back when the server refuses the move', () => {
      tasks.updateTask.and.returnValue(throwError(() => new HttpErrorResponse({ status: 500 })));

      dropTask('Pay rent', 'completed-list', 'pending-list', 0, 0);

      expect(titles()).toEqual(['Buy milk', 'Call the dentist', 'Pay rent']);
      expect(snackBar.open.calls.mostRecent().args[0]).toBe('Could not move the task.');
      expect(tasks.reorderTasks).not.toHaveBeenCalled();
    });
  });

  describe('checkbox', () => {
    it('completes a pending task from the keyboard-friendly checkbox', () => {
      page().querySelector<HTMLInputElement>('input[aria-label="Mark Buy milk as completed"]')!.click();
      fixture.detectChanges();

      expect(tasks.updateTask).toHaveBeenCalledOnceWith(1, {
        title: 'Buy milk', description: 'Semi-skimmed', dueDate: null, completed: true, today: isoDate
      });
      const completedTitles = Array.from(page().querySelectorAll('#completed-list mat-card-title')).map(e => e.textContent?.trim());
      expect(completedTitles[0]).toBe('Buy milk');
    });

    it('reopens a completed task', () => {
      page().querySelector<HTMLInputElement>('input[aria-label="Mark Pay rent as pending"]')!.click();
      fixture.detectChanges();

      expect(tasks.updateTask.calls.mostRecent().args[1].completed).toBeFalse();
    });
  });

  describe('search', () => {
    it('filters by title and description, ignoring accents and capitals', () => {
      search('BEFORE');
      expect(titles()).toEqual(['Pay rent']);

      search('dentíst');
      expect(titles()).toEqual(['Call the dentist']);
    });

    it('needs every word to match and shows how many tasks match', () => {
      search('buy semi');
      expect(titles()).toEqual(['Buy milk']);
      expect(page().querySelector('.search-hint')?.textContent).toContain('1 of 3 tasks');

      search('buy rent');
      expect(titles()).toEqual([]);
      expect(page().textContent).toContain('No pending tasks match "buy rent"');
    });

    it('focuses the search box with "/" and clears it with Escape', () => {
      const input = page().querySelector<HTMLInputElement>('input[type="search"]')!;
      document.dispatchEvent(new KeyboardEvent('keydown', { key: '/' }));
      expect(document.activeElement).toBe(input);

      search('milk');
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      fixture.detectChanges();

      expect(input.value).toBe('');
      expect(titles().length).toBe(3);
    });
  });

  describe('priorities and labels', () => {
    beforeEach(() => {
      tasks.getTasksByUser.and.returnValue(
        of([
          mockTask({ id: 1, title: 'Buy milk', priority: 1, labelIds: [10] }),
          mockTask({ id: 2, title: 'Send report', priority: 3, labelIds: [11] }),
          mockTask({ id: 3, title: 'Water plants', priority: 0, labelIds: [] })
        ])
      );
      fixture = TestBed.createComponent(CardsComponent);
      fixture.detectChanges();
    });

    function chipsOf(title: string): string[] {
      const card = Array.from(page().querySelectorAll('mat-card')).find(c => c.textContent?.includes(title))!;
      return Array.from(card.querySelectorAll('.task-chip')).map(chip => chip.textContent!.replace('flag', '').trim());
    }

    function openFilters(): void {
      page().querySelector<HTMLButtonElement>('.filter-button')!.click();
      fixture.detectChanges();
    }

    function clickOption(text: string): void {
      const option = Array.from(page().querySelectorAll<HTMLElement>('app-task-filters mat-chip-option')).find(
        chip => chip.textContent!.replace('flag', '').trim() === text
      )!;
      option.querySelector<HTMLElement>('.mdc-evolution-chip__action')!.click();
      fixture.detectChanges();
    }

    it('shows the priority and the labels on each card', () => {
      expect(chipsOf('Buy milk')).toEqual(['Low priority', 'Errands']);
      expect(chipsOf('Send report')).toEqual(['High priority', 'Work']);
      expect(chipsOf('Water plants')).toEqual([]);
    });

    it('filters by priority and by label, and clears the filters', () => {
      openFilters();
      clickOption('High');
      expect(titles()).toEqual(['Send report']);
      expect(page().querySelector('.filter-button')?.getAttribute('aria-label')).toBe('Filter, 1 active');

      clickOption('Low');
      expect(titles()).toEqual(jasmine.arrayWithExactContents(['Buy milk', 'Send report']));

      clickOption('Errands');
      expect(titles()).toEqual(['Buy milk']);

      Array.from(page().querySelectorAll<HTMLButtonElement>('app-task-filters button'))
        .find(button => button.textContent?.includes('Clear filters'))!
        .click();
      fixture.detectChanges();
      expect(titles().length).toBe(3);
    });

    it('says when no task matches the filters', () => {
      openFilters();
      clickOption('Medium');
      expect(page().textContent).toContain('No pending tasks match the filters.');
    });
  });

  describe('checklist', () => {
    beforeEach(() => {
      tasks.getTasksByUser.and.returnValue(
        of([
          mockTask({
            id: 1,
            title: 'Trip',
            subtasks: [
              { id: 5, title: 'Tickets', completed: true },
              { id: 6, title: 'Hotel', completed: false }
            ]
          }),
          mockTask({ id: 2, title: 'Call the dentist', description: '' })
        ])
      );
      tasks.setSubtaskState = jasmine.createSpy('setSubtaskState');
      fixture = TestBed.createComponent(CardsComponent);
      fixture.detectChanges();
    });

    const summary = () => page().querySelector<HTMLButtonElement>('app-task-checklist .summary')!;
    const boxes = () => Array.from(page().querySelectorAll<HTMLInputElement>('app-task-checklist input[type="checkbox"]'));

    it('shows the progress only on cards with a checklist, and opens the list', () => {
      expect(page().querySelectorAll('app-task-checklist').length).toBe(1);
      expect(summary().getAttribute('aria-label')).toBe('Subtasks: 1 of 2 done');
      expect(summary().getAttribute('aria-expanded')).toBe('false');
      expect(boxes().length).toBe(0);

      summary().click();
      fixture.detectChanges();
      expect(summary().getAttribute('aria-expanded')).toBe('true');
      expect(boxes().map(box => box.checked)).toEqual([true, false]);
    });

    it('ticks an item at once and unticks it if saving fails', () => {
      tasks.setSubtaskState.and.returnValue(of({ id: 6, title: 'Hotel', completed: true }));
      summary().click();
      fixture.detectChanges();

      boxes()[1].click();
      fixture.detectChanges();
      expect(tasks.setSubtaskState).toHaveBeenCalledOnceWith(1, 6, true);
      expect(summary().getAttribute('aria-label')).toBe('Subtasks: 2 of 2 done');

      tasks.setSubtaskState.and.returnValue(throwError(() => new HttpErrorResponse({ status: 500 })));
      boxes()[0].click();
      fixture.detectChanges();
      expect(boxes().map(box => box.checked)).toEqual([true, true]);
      expect(snackBar.open).toHaveBeenCalledWith('Could not save the subtask.', 'Close', jasmine.any(Object));
    });

    it('finds tasks by the text of their subtasks', () => {
      search('hotel');
      expect(titles()).toEqual(['Trip']);
    });
  });

  describe('recurring tasks', () => {
    const before = mockTask({
      id: 1,
      title: 'Water plants',
      dueDate: '2026-12-05',
      recurrence: 3,
      subtasks: [{ id: 4, title: 'Balcony', completed: true }]
    });
    const next = { ...before, dueDate: '2026-12-12', subtasks: [{ id: 4, title: 'Balcony', completed: false }] };
    let action: Subject<void>;

    beforeEach(() => {
      tasks.getTasksByUser.and.returnValue(of([before]));
      tasks.updateTask.and.returnValues(of(next), of(before));
      action = new Subject<void>();
      snackBar.open.and.returnValue({ onAction: () => action, afterDismissed: () => new Subject() });
      fixture = TestBed.createComponent(CardsComponent);
      fixture.detectChanges();
    });

    it('says how often the task repeats', () => {
      expect(page().querySelector('mat-card')!.textContent).toContain('Repeats: Weekly');
    });

    it('stays pending on its next date when completed, and Undo puts it back', () => {
      page().querySelector<HTMLInputElement>('input[aria-label="Mark Water plants as completed"]')!.click();
      fixture.detectChanges();

      expect(tasks.updateTask.calls.mostRecent().args[1]).toEqual(
        jasmine.objectContaining({ completed: true, today: jasmine.stringMatching(/^\d{4}-\d{2}-\d{2}$/) })
      );
      expect(page().querySelectorAll('#completed-list mat-card').length).toBe(0);
      expect(page().querySelector<HTMLInputElement>('input[aria-label="Mark Water plants as completed"]')!.checked).toBeFalse();
      expect(snackBar.open.calls.mostRecent().args[0]).toMatch(/^"Water plants" done\. Next time: .*12/);

      action.next();
      fixture.detectChanges();
      expect(tasks.updateTask.calls.mostRecent().args[1]).toEqual({
        title: 'Water plants',
        description: 'Semi-skimmed',
        dueDate: '2026-12-05',
        completed: false,
        subtasks: [{ id: 4, title: 'Balcony', completed: true }],
        undoCompletion: true
      });
    });
  });

  describe('demo', () => {
    const sample = mockTask({
      id: 1,
      title: 'Preparar la presentación',
      description: 'Diapositivas del jueves',
      subtasks: [{ id: 5, title: 'Ensayar', completed: false }]
    });
    const own = mockTask({ id: 2, title: 'Mi tarea', description: 'Mía' });

    beforeEach(() => {
      tasks.getTasksByUser.and.returnValue(of([sample, own]));
    });

    function show(isDemo: boolean) {
      user.set({ isDemo });
      fixture = TestBed.createComponent(CardsComponent);
      fixture.detectChanges();
    }

    it('shows the sample tasks in the current language and leaves the others alone', () => {
      show(true);
      expect(titles()).toEqual(['Prepare the presentation', 'Mi tarea']);
      expect(page().textContent).toContain('Slides for Thursday');

      TestBed.inject(LanguageService).language.set('pl');
      fixture.detectChanges();
      expect(titles()).toEqual(['Przygotować prezentację', 'Mi tarea']);
      page().querySelector<HTMLButtonElement>('app-task-checklist .summary')!.click();
      fixture.detectChanges();
      expect(page().querySelector('app-task-checklist li')?.textContent?.trim()).toBe('Przećwiczyć');
      TestBed.inject(LanguageService).language.set('en');
    });

    it('does not translate the tasks of real accounts', () => {
      show(false);
      expect(titles()).toEqual(['Preparar la presentación', 'Mi tarea']);
    });
  });
});
