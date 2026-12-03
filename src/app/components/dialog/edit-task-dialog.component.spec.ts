import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { of } from 'rxjs';
import { Task } from '../../models/task';
import { TaskService } from '../../services/task.service';
import { mockTask } from '../../testing/mocks/task.mock';
import { typeInto } from '../../testing/utils/test-bed-helpers';
import { fromIsoDate } from '../../shared/due-date';
import { provideLocaleDateAdapter } from '../../shared/locale-date-adapter';
import { EditTaskDialogComponent } from './edit-task-dialog.component';

describe('EditTaskDialogComponent', () => {
  const task: Task = mockTask({ id: 3, title: 'Old', description: 'Desc' });

  function setUp(data: Task) {
    const tasks = jasmine.createSpyObj<TaskService>('TaskService', ['updateTask']);
    tasks.updateTask.and.callFake((_id, changes) => of({ ...data, ...changes }));
    TestBed.configureTestingModule({
      imports: [EditTaskDialogComponent],
      providers: [
        provideNoopAnimations(),
        provideLocaleDateAdapter(),
        { provide: TaskService, useValue: tasks },
        { provide: MatDialogRef, useValue: jasmine.createSpyObj('MatDialogRef', ['close']) },
        { provide: MAT_DIALOG_DATA, useValue: { task: data } }
      ]
    });
    const fixture = TestBed.createComponent(EditTaskDialogComponent);
    fixture.detectChanges();
    return { tasks, fixture, page: fixture.nativeElement as HTMLElement };
  }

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

    expect(tasks.updateTask).toHaveBeenCalledWith(3, { title: 'New', description: 'Desc', completed: false, dueDate: null });
    expect(dialogRef.close).toHaveBeenCalledWith(updated);
  });
});
