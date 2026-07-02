import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SearchService {
  // This is the 'query' signal called in header.html
  query = signal<string>('');

  updateQuery(val: string) {
    this.query.set(val);
  }

  clear() {
    this.query.set('');
  }
}
