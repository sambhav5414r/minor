import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  private API_URL = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
  }

  submitContact(contactData: { fullName: string; email: string; category: string; message: string }) {
    return this.http.post<any>(`${this.API_URL}/contact`, contactData);
  }

  getMessages() {
    return this.http.get<any>(`${this.API_URL}/contact-messages`, {
      headers: this.getAuthHeaders(),
    });
  }

  deleteMessage(id: string) {
    return this.http.delete<any>(`${this.API_URL}/contact-messages/${id}`, {
      headers: this.getAuthHeaders(),
    });
  }
}