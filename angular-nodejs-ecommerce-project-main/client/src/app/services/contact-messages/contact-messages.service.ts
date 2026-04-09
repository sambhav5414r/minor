import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ContactMessagesService {
  private readonly API_URL: string = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  getAllMessages() {
    return this.http.get(this.API_URL + '/contact-messages');
  }

  deleteMessage(id: string) {
    return this.http.delete(this.API_URL + '/contact-messages/' + id);
  }
}
