import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { routes } from '../app.routes';


@Component({
  selector: 'uuu-nav',
  imports: [RouterLink, RouterLinkActive],
  template: `
   <nav>
    <!-- <ul>
      <li>
        <a routerLink="/home" routerLinkActive="active" >Home</a>
      </li>
      <li>
        <a routerLink="/about"  routerLinkActive="active">About</a>
      </li>
    </ul> -->
    <ul>
    @for (route of routeList; track route.path){
      @if (route.title){
        <li routerLinkActive="active">
          <a [routerLink]="route.path">{{route.title}}</a>
        </li>
      }
    }
    </ul>
   </nav>
  `,
  styles: `

  nav {
    background-color: lightgray;
  }
  ul {
    list-style-type: none;
    margin: 0;
    padding: 0;
    display: flex;
    justify-content: center;
    overflow: hidden;
  }
  li a {
    display: block;   
    text-align: center;
    padding: 14px 16px;
    text-decoration: none;
    }
  li a:hover  {
    background-color: black;
    color: white;
     }
 .active {
        background-color: darkgray;
        color: white;
        font-weight: bold;
    }

   
     `

})
export class NavComponent {
  routeList = routes;
}
