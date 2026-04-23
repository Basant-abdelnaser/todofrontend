import { TestBed } from '@angular/core/testing';

import { TodoServive } from './todo-servive';

describe('TodoServive', () => {
  let service: TodoServive;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TodoServive);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
