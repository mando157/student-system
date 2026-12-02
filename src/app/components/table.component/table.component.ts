import { Component, computed, effect, inject, input, linkedSignal, signal } from '@angular/core';
import { StudentService } from '../../services/student-service';
import { studentModel } from '../../model/student.model';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-table',
  styleUrl: './table.component.scss',
  templateUrl: './table.component.html',
})
export class TableComponent {
  studentService = inject(StudentService);

  search = signal("");

  searchStudents = computed<studentModel[]>(() => this.studentService.students().filter((data) => {
    if (this.search() == "") {
      return this.studentService.students();
    } else {
      return data.firstName.toLowerCase().includes(this.search().toLowerCase().trim()) ||
        data.lastName.toLowerCase().includes(this.search().toLowerCase().trim()) ||
        data.email.toLowerCase().includes(this.search().toLowerCase().trim()) ||
        data.age.toString().toLowerCase().includes(this.search().toLowerCase().trim()) ||
        data.phone.includes(this.search().trim());
    }
  }));

  removeStudent(studentId: number) {
    return this.studentService.students.set(
      this.studentService.students().filter((data) => {
        return data.id != studentId;
      })
    )
  }
}