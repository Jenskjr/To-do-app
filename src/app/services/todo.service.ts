import { Injectable } from '@angular/core';
import { Item } from '../model/model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private baseUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  getItems() {
    const todos = this.http.get(`${this.baseUrl}/Items`);
    return todos;
  }

  getItemById(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/Items/${id}`);
  }

  addItem(item: object) {
    return this.http.post(`${this.baseUrl}/Items/`, item);
  }

  updateItem(id: number, post: any): Observable<any> {
    return this.http.put(`${this.baseUrl}${id}`, post);
  }

  deleteItem(item: Item) {
    return this.http.delete(`${this.baseUrl}/Items/${item.id}`);
  }
}
