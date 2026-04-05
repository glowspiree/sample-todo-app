// Simple Todo App

class TodoApp {
  constructor() {
    this.todos = [];
  }

  addTodo(text) {
    if (!text || typeof text !== 'string' || !text.trim()) {
      throw new Error('Todo text must be a non-empty string');
    }
    const todo = {
      id: Date.now(),
      text: text.trim(),
      done: false,
      createdAt: new Date().toISOString()
    };
    this.todos.push(todo);
    return todo;
  }

  removeTodo(id) {
    this.todos = this.todos.filter(t => t.id !== id);
  }

  toggleTodo(id) {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.done = !todo.done;
    }
  }

  getTodos() {
    return [...this.todos];
  }

  getPendingCount() {
    return this.todos.filter(t => !t.done).length;
  }

  clearDone() {
    this.todos = this.todos.filter(t => !t.done);
  }
}

module.exports = TodoApp;
