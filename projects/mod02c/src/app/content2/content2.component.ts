import { Component } from '@angular/core';

@Component({
  selector: 'uuu-content2',
  imports: [],
  templateUrl: './content2.component.html',
  styles: ``
})
export class Content2Component {

  countries = ['All','USA','UK','India','Japan','AAA']
  country = 'USA';

  db = [
    { name: 'Lisa', country: 'USA', age: 20 },
    { name: 'John', country: 'UK', age: 30 },
    { name: 'Ravi', country: 'India', age: 25 },
    { name: 'Yuki', country: 'Japan', age: 22 },
    { name: 'Hiroshi', country: 'Japan', age: 28 },
    { name: 'Emma', country: 'USA', age: 35 },
    { name: 'Sakura', country: 'Japan', age: 26 },
    { name: 'David', country: 'UK', age: 32 },
    { name: 'Amit', country: 'India', age: 29 },
    { name: 'Kenji', country: 'Japan', age: 31 },
    { name: 'Sophia', country: 'USA', age: 27 },

  ]

  member = this.db;

  onchange(value: string){
    this.country = value;

    if(value === 'All'){
      this.member =this.db;
      return;
    }
    this.member = this.db.filter((m) => m.country === value);
  }
}
