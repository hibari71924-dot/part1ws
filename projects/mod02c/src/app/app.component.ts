import { Component } from '@angular/core';

import { NavComponent } from './nav/nav.component';

import { FooterComponent } from './footer/footer.component';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [NavComponent, FooterComponent, RouterOutlet],
  template: `
    <div class="container">
      <header class="header">
        <h1>Welcome to {{title}}!</h1>
        <uuu-nav></uuu-nav>
      </header>
      <main class="content">
       <router-outlet />
      </main>
      <section class="footer">
        <footer></footer>
      </section>
    </div>
  `,
  styles: [`
    :host {
      position: fixed;
      inset: 0;
    }

    .container {
      display: grid;
      height: 100%;
      grid-template-rows: minmax(0, 1fr) minmax(0, 8.5fr) minmax(0, 0.5fr);
    }

    .header,
    .content,
    .footer {
      min-height: 0;
      overflow: hidden;
    }

    .header,
    .footer {
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #f2f2f2;
    }

    .header {
      flex-direction: column;
    }

    .header h1 {
      margin: 0 0 0.25em;
    }
  `],
})
export class AppComponent {
  title = 'mod02c';
}
