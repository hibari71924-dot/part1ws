import { Component } from '@angular/core';

@Component({
  selector: 'app-content2',
  imports: [],
  templateUrl: './content2.component.html',
  styles: ``
})
export class Content2Component {

  eventValue: string = "";
  // oninput(event: any) {
  //   this.eventValue = `你輸入: ${event.target.value}`;
  // }


  oninput(event: Event): void {    
    const input = event.target as HTMLInputElement;
    this.eventValue = `你輸入: ${input.value}`;
  }
  canExit=false;
  onmousemove(event: Event) {
    const mouseEvent = event as MouseEvent;

    this.eventValue=`    
      現在位置 x:${mouseEvent.offsetX} y:${ mouseEvent.offsetY} 
      target:${(mouseEvent.target as HTMLElement).tagName} 
      currentTarget:${(event.currentTarget as HTMLElement).tagName}`; 

      const centerX = 75;
      const centerY = 75;
      const targetRange = 10;

      if (Math.abs(mouseEvent.offsetX - centerX) <= targetRange 
          && Math.abs(mouseEvent.offsetY - centerY) <= targetRange) {
        this.canExit = true;
        console.log("canExit");
      } 


  }

  GoHome(event: any) {   
    if (!this.canExit) {
      event.preventDefault();
      alert("你不可以離開這個區域");
    }


   //event.preventDefault();
   //event.stopPropagation();
   //event.stopImmediatePropagation();

    console.log(event.target.tagName);
    console.log(event.currentTarget.tagName);
  }
  onclick(event: any) {
    console.log(`onclick()你點擊了 ${event.target.tagName} 元素`);
  }

}
