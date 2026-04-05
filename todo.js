// Simple Todo App

class TodoApp {
  constructor() {
    this.todos = [];
  }

  addTodo(text) {
    const todo = {
      id: Date.now(),
      text: text,
      done: false
    };
    this.todos.push(todo);
    return todo;
  }

  removeTodo(id) {
    this.todos = this.todos.filter(t => t.id !== id);
  }

  toggleTodo(id) {
    for (let i = 0; i < this.todos.length; i++) {
      if (this.todos[i].id === id) {
        this.todos[i].done = !this.todos[i].done;
      }
    }
  }

  getTodos() {
    return this.todos;
  }

  getPendingCount() {
    let count = 0;
    for (let i = 0; i < this.todos.length; i++) {
      if (!this.todos[i].done) {
        count++;
      }
    }
    return count;
  }
}

module.exports = TodoApp;
