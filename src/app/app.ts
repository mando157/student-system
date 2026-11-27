import { Component, signal } from '@angular/core';
import "bootstrap";
import { FormComponent } from './components/form.component/form.component';
import { TableComponent } from './components/table.component/table.component';

@Component({
  imports: [FormComponent, TableComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('student-system');
}
