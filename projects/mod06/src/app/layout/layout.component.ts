import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';

import { FooterComponent } from './footer.component';
import { NavComponent } from './nav.component';

@Component({
  selector: 'layout',
  standalone: true,

imports: [NavComponent, FooterComponent, RouterModule],
  template: `
    <header>
      <h1>Welcome to {{title}}!</h1>
      <uuu-nav></uuu-nav>
    </header>
    <main>
     <router-outlet></router-outlet>
    </main>
    <footer></footer>
  `,
  styles: [`
    :host {
      display: grid;
      grid-template-rows: 1fr 8.5fr 0.5fr;
      height: 100%;
    }

    header,
    main,
    footer {
      min-height: 0;
    }

    header,
    footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background-color: #f2f2f2;
    }

    main {
      overflow: auto;
    }
  `],
})
export class LayoutComponent {
  @Input({required:true}) title = '';
  
}
