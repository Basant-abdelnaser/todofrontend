import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoServive } from './todo-servive';
import { TodoComponent } from './todo/todo';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TodoComponent],
  template: `
    <!-- <h1>To-Do List</h1>
    <div *ngFor="let todo of todos" [style.textDecoration]="todo.done ? 'line-through' : 'none'">
      {{ todo.id }} - {{ todo.title }} ({{ todo.done ? 'Done' : 'Pending' }})
    </div> -->
    <app-todo></app-todo>
  `,
})
export class App  {

}
