import { HttpErrorResponse } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatSnackBar, MatSnackBarDismiss } from '@angular/material/snack-bar';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { of, Subject, throwError } from 'rxjs';
import { TaskService } from '../../services/task.service';
import { MOCK_TASKS } from '../../testing/mocks/task.mock';
import { CardsComponent } from './cards.component';

describe('CardsComponent', () => {
  let tasks: jasmine.SpyObj<TaskService>;
  let snackBar: { open: jasmine.Spy };
  let dismissed: Subject<MatSnackBarDismiss>;
  let fixture: ComponentFixture<CardsComponent>;

  beforeEach(() => {
    tasks = jasmine.createSpyObj<TaskService>('TaskService', ['getTasksByUser', 'deleteTask', 'createTask', 'updateTask']);
    tasks.getTasksByUser.and.returnValue(of(MOCK_TASKS));
    tasks.deleteTask.and.returnValue(of(undefined));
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
        { provide: TaskService, useValue: tasks },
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
});
