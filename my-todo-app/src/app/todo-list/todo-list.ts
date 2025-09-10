import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-todo-list',
  imports: [FormsModule, CommonModule],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList {
  count = signal<number>(1);
  newTask: any;
  taskArray = [
    { taskName: 'Brush Teeth', isCompleted: false, isReadOnly: true }
  ];

  updateCount() {
    let arrayLength = this.taskArray.length;
    this.count.update(value => value = arrayLength);
  }
  onSubmit(form: NgForm) {
    this.taskArray.push({
      taskName: form.controls['newTask'].value,
      isCompleted: false,
      isReadOnly: true,
    });
    this.updateCount();
    form.reset();
    console.log(form);
  }

  onDelete(index: number) { 
    this.taskArray.splice(index,1);
        this.updateCount();
  }
  onEdit(index:number) {
      this.taskArray[index].isReadOnly = false;
  }
  onSave(index:number,newTaskName: string) {
    this.taskArray[index].taskName = newTaskName;
      this.taskArray[index].isReadOnly = true;
  }
  onComplete(index: number) {
    this.taskArray[index].isCompleted = true;
  }
}
