import { Directive, ElementRef, HostListener, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[InTheBox]'
})
export class InTheBoxDirective  {
  @Input() borderStyle: string ="solid 2px red";  

  @HostListener("mouseenter") onMouseEvent(){
    this.putInTheBox(this.borderStyle);
  }
  @HostListener("mouseleave") onMouseLeave(){
    this.putInTheBox("none");
  }

  constructor(private el:ElementRef) {
  //  this.putInTheBox("solid 2px red");
  }


  putInTheBox(borderStyle:string){
    if (this.el){}
    this.el.nativeElement.style.border = borderStyle;
  }

}
