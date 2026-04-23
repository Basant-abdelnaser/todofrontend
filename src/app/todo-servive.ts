import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TodoServive {
  private http = inject(HttpClient);

  getTodos() {
    return this.http.get<any[]>('http://localhost:3000/api/todos');
  }
}
