import { Component, inject, signal } from '@angular/core';
import "bootstrap";
import { FormComponent } from './components/form.component/form.component';
import { TableComponent } from './components/table.component/table.component';
import { StudentService } from './services/student-service';

@Component({
  imports: [FormComponent, TableComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  studentService = inject(StudentService);
}
