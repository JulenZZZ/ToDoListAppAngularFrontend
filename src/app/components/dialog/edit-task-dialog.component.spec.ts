import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { of } from 'rxjs';
import { Task } from '../../models/task';
import { TaskService } from '../../services/task.service';
import { mockTask } from '../../testing/mocks/task.mock';
import { typeInto } from '../../testing/utils/test-bed-helpers';
import { EditTaskDialogComponent } from './edit-task-dialog.component';

describe('EditTaskDialogComponent', () => {
  const task: Task = mockTask({ id: 3, title: 'Old', description: 'Desc' });

  it('saves the changes and returns the updated task', () => {
    const updated = { ...task, title: 'New' };
    const tasks = jasmine.createSpyObj<TaskService>('TaskService', ['updateTask']);
    tasks.updateTask.and.returnValue(of(updated));
    const dialogRef = jasmine.createSpyObj<MatDialogRef<EditTaskDialogComponent, Task>>('MatDialogRef', ['close']);

    TestBed.configureTestingModule({
      imports: [EditTaskDialogComponent],
      providers: [
        provideNoopAnimations(),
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

    expect(tasks.updateTask).toHaveBeenCalledWith(3, { title: 'New', description: 'Desc', completed: false });
    expect(dialogRef.close).toHaveBeenCalledWith(updated);
  });
});
