import { CommonModule } from '@angular/common';
import { UserServiceService } from './services/user/user-service.service';
import { Component, OnInit } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    HeaderComponent,
    NavbarComponent,
    FooterComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  isLogged: Boolean = false;

  constructor(private useLog: UserServiceService, private router: Router) { }
  ngOnInit(): void {
    // Show header/footer for all users (both logged in and logged out for public pages)
    // The isLogged variable is used to determine if user is authenticated
    this.isLogged = this.useLog.isLoggedIn();
  }

  isAdminRoute(): boolean {
    const role = localStorage.getItem('role');
    const url = this.router.url;
    return role === 'admin' && url.startsWith('/admin-dashboard');
  }

  title = 'client';
}
