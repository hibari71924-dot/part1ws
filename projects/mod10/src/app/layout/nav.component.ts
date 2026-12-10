import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { routes } from '../app.routes';

@Component({
  selector: 'uuu-nav',
  imports: [RouterLinkActive, RouterLink],
  template: `
<nav>
<ul>
  @for (route of routeList; track route.path) {
    @if (route.title) {
      <li><a [routerLink]="'/' + route.path" routerLinkActive="active">{{ route.title }}</a></li>
    }
  }
</ul>

  </nav>
    `,
  styles: `
    nav {
      background: #17324d;
      border-radius: 10px;
      box-shadow: 0 6px 16px rgba(23, 50, 77, 0.18);
      padding: 0.35rem;
    }

    ul {
      display: flex;
      align-items: center;
      gap: 0.35rem;
      list-style: none;
      margin: 0;
      padding: 0;
    }

    a {
      border-radius: 7px;
      color: #eaf4fb;
      display: block;
      font-weight: 600;
      padding: 0.65rem 1rem;
      text-decoration: none;
      transition: background-color 160ms ease, color 160ms ease;
    }

    a:hover,
    a:focus-visible {
      background: #f2b84b;
      color: #17324d;
      outline: none;
    }
    .active {
        background-color: red;
        color: white;
        font-weight: bold;
    }



    @media (max-width: 480px) {
      ul {
        gap: 0.15rem;
      }

      a {
        padding: 0.55rem 0.75rem;
      }
    }
  `
})
export class NavComponent {
 routeList = routes;
}
