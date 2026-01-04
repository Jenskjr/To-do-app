import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Item } from './model/model';
import { ItemComponent } from './item/item.component';
import { TodoService } from './services/todo.service';

@Component({
  standalone: true,
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [CommonModule, ItemComponent],
})
export class AppComponent {
  componentTitle = 'My To Do List';
  filter: 'all' | 'active' | 'done' = 'all';
  items: any = []; // declaration
  filteredItems: any = []; // declaration

  constructor(private todoService: TodoService) {}

  ngOnInit() {
    this.getItems();
  }

  getItems() {
    this.todoService.getItems().subscribe((data) => {
      this.items = data;
      this.filteredItems = data;
    });

    // unsubscribe
  }

  filterItems(filter: 'all' | 'active' | 'done') {
    this.filter = filter;

    if (filter === 'all') {
      this.filteredItems = this.items;
    } else if (filter === 'active') {
      this.filteredItems = this.items.filter((x: any) => x.done === false);
    } else if (filter === 'done') {
      this.filteredItems = this.items.filter((x: any) => x.done === true);
    } else this.filteredItems = [];
  }

  addItem(description: string) {
    const item = {description: description, done: false}
    this.todoService.addItem(item);
  }

  deleteItem(item: Item) {
    this.todoService.deleteItem(item);
  }
}
