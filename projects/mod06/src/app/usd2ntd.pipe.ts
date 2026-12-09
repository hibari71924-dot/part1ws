import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'usd2ntd'
})
export class Usd2ntdPipe implements PipeTransform {

  transform(value: number): number {
    return value *32;
  }

}
