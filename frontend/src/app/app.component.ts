import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  template: `
    <div class="container">
      <h1>{{title}}</h1>
      <p>Welcome to your Sticky Notes app!</p>
      <p>Built with Angular 18.2.5 and Capacitor 6.1.2</p>
      <div class="tech-stack">
        <h3>Tech Stack:</h3>
        <ul>
          <li>Angular 18.2.5</li>
          <li>Capacitor 6.1.2</li>
          <li>Node.js 22.19.0</li>
          <li>TypeScript 5.6</li>
        </ul>
      </div>
    </div>
  `,
  styles: [`
    .container {
      text-align: center;
      padding: 20px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    h1 {
      color: #333;
      margin-bottom: 1rem;
    }
    .tech-stack {
      margin-top: 2rem;
      padding: 1rem;
      background: #f5f5f5;
      border-radius: 8px;
      display: inline-block;
    }
    .tech-stack ul {
      list-style-type: none;
      padding: 0;
    }
    .tech-stack li {
      padding: 0.5rem 0;
      border-bottom: 1px solid #eee;
    }
    .tech-stack li:last-child {
      border-bottom: none;
    }
  `]
})
export class AppComponent {
  title = 'Sticky Notes';
}
