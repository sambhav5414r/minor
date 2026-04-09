import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

@Component({
  selector: 'app-legal',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './legal.component.html',
  styleUrls: ['./legal.component.css']
})
export class LegalComponent implements OnInit {
  pageType: string = 'terms';
  
  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.url.subscribe(urlSegments => {
      const path = urlSegments[urlSegments.length - 1]?.path;
      if (path === 'terms' || path === 'conditions' || path === 'privacy' || path === 'license' || path === 'pricing' || path === 'docs' || path === 'audition' || path === 'art-status' || path === 'marketing' || path === 'commerce' || path === 'analytics' || path === 'merchandise' || path === 'contact') {
        this.pageType = path;
      } else {
        this.pageType = 'terms';
      }
    });
  }
}

