import { Component } from '@angular/core';
import { Task } from '../models/task';

@Component({
  selector: 'app-list-all',
  templateUrl: './list-all.component.html',
  styleUrl: './list-all.component.css'
})
export class ListAllComponent {
  tasks:Task[] = [
    { id: 1, name: "Complete Unit 2", completed: false },
    { id: 2, name: "Learn SQL", completed: true },
    { id: 3, name: "Learn JavaScript", completed: true }
  ];
  newTaskName = '';
  editingTaskId: number | null = null;
  editingTaskName = '';

  addTask() {
    if (!this.newTaskName.trim()) {
      return;
    }
    const newTaskId: number = this.tasks.length > 0 
      ? Math.max(...this.tasks.map(t => t.id)) + 1 
      : 1;
    this.tasks.push({ id: newTaskId, name: this.newTaskName, completed: false });
    this.newTaskName = '';
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(task => task.id !== id);
  }

  startEdit(task: any) {
    this.editingTaskId = task.id;
    this.editingTaskName = task.name;
  }

  saveEdit(task: any) {
    if (this.editingTaskName.trim()) {
      task.name = this.editingTaskName;
    }
    this.cancelEdit();
  }

  cancelEdit() {
    this.editingTaskId = null;
    this.editingTaskName = '';
  }

  toggleComplete(task: any) {
    task.completed = !task.completed;
    console.log("updated task:", task);
  }

 
}
