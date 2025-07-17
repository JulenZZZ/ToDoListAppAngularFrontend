import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { Task } from '../models/task';
import { environment } from '../../enviroments/enviroments.prod';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  getTasksByUser(): Observable<Task[]>{

    return this.http.get<Task[]>(`${this.apiUrl}/api/tasks/user`).pipe(
      tap(tasks => console.log('Fetched tasks:', tasks)),
      catchError(err =>{
        console.log('Error fetching tasks: ',err)
        return throwError(() => err)
      })
    );

  }

  getTaskById(id:number): Observable<Task>{

    return this.http.get<Task>(`${this.apiUrl}/api/tasks/${id}`)

  }

  createTask(task: Task): Observable<Task>{

    return this.http.post<Task>(`${this.apiUrl}/api/tasks`,task);

  }

  deleteTask(id: number): Observable<void>{

    return this.http.delete<void>(`${this.apiUrl}/api/tasks/${id}`);

  }

  editTask(id:number, taskDto:any): Observable<void>{

    return this.http.put<void>(`${this.apiUrl}/api/tasks/${id}`, taskDto);
    
  }

  
}
