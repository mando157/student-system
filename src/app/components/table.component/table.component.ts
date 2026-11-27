import { Component, inject } from '@angular/core';
import { StudentService } from '../../services/student-service';

@Component({
  imports: [],
  selector: 'app-table',
  styleUrl: './table.component.scss',
  templateUrl: './table.component.html',
})
export class TableComponent {
  studentService = inject(StudentService);
  
}
