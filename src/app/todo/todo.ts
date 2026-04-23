import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoServive } from '../todo-servive';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './todo.html',
  styleUrls: ['./todo.css'],
})
export class TodoComponent implements OnInit {
  todos: any[] = [];

  constructor(private todoService: TodoServive) {}

  ngOnInit() {
    this.todoService.getTodos().subscribe((data) => {
      this.todos = data;
      console.log('todoos', this.todos);
    });
  }
}
