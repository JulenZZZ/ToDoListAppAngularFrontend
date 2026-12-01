import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../enviroments/enviroments.prod';
import { TaskService } from './task.service';

describe('TaskService', () => {
  const api = `${environment.apiUrl}/api/tasks`;
  let service: TaskService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(TaskService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads the tasks of the current user', () => {
    service.getTasksByUser().subscribe();
    expect(http.expectOne(`${api}/user`).request.method).toBe('GET');
  });

  it('creates a task with only its title and description', () => {
    service.createTask({ title: 'Buy milk', description: '' }).subscribe();
    const req = http.expectOne(api);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ title: 'Buy milk', description: '' });
  });

  it('updates and deletes by id', () => {
    service.updateTask(7, { title: 'T', description: 'D', completed: true }).subscribe();
    expect(http.expectOne(`${api}/7`).request.method).toBe('PUT');

    service.deleteTask(7).subscribe();
    expect(http.expectOne(`${api}/7`).request.method).toBe('DELETE');
  });
});
