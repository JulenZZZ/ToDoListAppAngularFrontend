import { provideHttpClient, withXhr } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../enviroments/enviroments.prod';
import { TaskService } from './task.service';

describe('TaskService', () => {
  const api = `${environment.apiUrl}/api/tasks`;
  let service: TaskService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(withXhr()), provideHttpClientTesting()] });
    service = TestBed.inject(TaskService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads the tasks of the current user', () => {
    service.getTasksByUser().subscribe();
    expect(http.expectOne(`${api}/user`).request.method).toBe('GET');
  });

  it('creates a task with its title, description and due date', () => {
    service.createTask({ title: 'Buy milk', description: '', dueDate: '2026-12-24' }).subscribe();
    const req = http.expectOne(api);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ title: 'Buy milk', description: '', dueDate: '2026-12-24' });
  });

  it('updates and deletes by id', () => {
    service.updateTask(7, { title: 'T', description: 'D', completed: true, dueDate: null }).subscribe();
    expect(http.expectOne(`${api}/7`).request.method).toBe('PUT');

    service.setSubtaskState(7, 4, true).subscribe();
    const tick = http.expectOne(`${api}/7/subtasks/4`);
    expect(tick.request.method).toBe('PUT');
    expect(tick.request.body).toEqual({ completed: true });

    service.reorderTasks([3, 1, 2]).subscribe();
    const order = http.expectOne(`${api}/order`);
    expect(order.request.method).toBe('PUT');
    expect(order.request.body).toEqual([3, 1, 2]);

    service.deleteTask(7).subscribe();
    expect(http.expectOne(`${api}/7`).request.method).toBe('DELETE');
  });
});
