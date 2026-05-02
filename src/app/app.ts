import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html'
})
export class AppComponent {
  newTask: string = '';
  tasks: { name: string; done: boolean }[] = [];
  filter: string = 'all';

  addTask() {
    if (this.newTask.trim()) {
      this.tasks.push({ name: this.newTask, done: false });
      this.newTask = '';
    }
  }

  deleteTask(index: number) {
    this.tasks.splice(index, 1);
  }

  get filteredTasks() {
    if (this.filter === 'done') {
      return this.tasks.filter(t => t.done);
    }

    if (this.filter === 'active') {
      return this.tasks.filter(t => !t.done);
    }

    return this.tasks;
  }
}