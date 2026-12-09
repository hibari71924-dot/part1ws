import { DatePipe, JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Course } from '../model/course';
import { courses, locations } from '../model/coursedb';
import { IdIsExistDirective } from './id-is-exist.directive';
import { CheckEndDateDirective } from './check-end-date.directive';

@Component({
  selector: 'app-course',
  imports: [FormsModule, JsonPipe, DatePipe, IdIsExistDirective, CheckEndDateDirective],
  templateUrl: './course.component.html',
  styles: ``
})
export class CourseComponent {
  course = signal<Course>(courses[0]);
  locations = signal<string[]>(locations);
  submitted = signal<boolean>(false);
  isNew: boolean = false;

  onSubmit(form: NgForm) {
    if (form.valid) {
      this.isNew = false;
      this.submitted.set(true);
    }
  }

  setDate(field: 'startDate' | 'endDate', value: string): void {
    this.course()[field] = value ? new Date(`${value}T00:00:00`) : undefined;
  }


  newCourse() {
    this.isNew = true;
    this.course = signal<Course>({ courseId: '', courseName: '', hours: 0 });
  };





  // formatDate(date: Date | undefined) {
  //   return date?.toISOString().substring(0, 10);
  // }
  // get startDate(): string | undefined {
  //   if (!this.course().startDate) return undefined;
  //   return this.formatDate(this.course().startDate);
  // }
  // set startDate(date: string) {
  //   if (!date) {
  //     this.course().startDate = undefined;
  //     return;
  //   }
  //   this.course().startDate = new Date(date);
  // }

}
