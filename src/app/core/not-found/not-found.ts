import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <h1>404 - Page not found</h1>
    <a routerLink="/dashboard">Back to the dashboard</a>
  `,
})
export class NotFound {}
