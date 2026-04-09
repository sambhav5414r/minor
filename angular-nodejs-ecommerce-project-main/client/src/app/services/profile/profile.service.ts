import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  private readonly API_URL: string = 'http://localhost:3000/api/profile';
  constructor(private http: HttpClient) {}

  getAllProfile() {
    return this.http.get(this.API_URL + '/all');
  }

  getProfile() {
    return this.http.get(this.API_URL + '/view');
  }

  getUserByUsername(username: string) {
    return this.http.get(this.API_URL + '/admin/user/' + username);
  }

  updateProfile(data: any) {
    return this.http.patch(this.API_URL + '/edit', data);
  }

  adminUpdateProfile(data: any) {
    return this.http.patch(this.API_URL + '/admin/edit', data);
  }

  updatePassword(data: any) {
    return this.http.patch(this.API_URL + '/password', data);
  }
  updateImage(data: any) {
    const formData = new FormData();
    formData.append('image', data);
    return this.http.patch(this.API_URL + '/updateImage', formData);
  }

  removeImage() {
    return this.http.patch(this.API_URL + '/removeImage', {});
  }

  getUsersCharts() {
    return this.http.get(this.API_URL + '/charts');
  }
  adminUpdateImage(data: any, username?: string) {
    const formData = new FormData();
    formData.append('image', data);
    if (username) {
      formData.append('username', username);
    }
    return this.http.patch(this.API_URL + '/admin/updateImage', formData);
  }
  adminDeleteUser(username: string) {
    return this.http.delete(this.API_URL + '/admin/delete', {
      body: { username: username },
    });
  }
}
