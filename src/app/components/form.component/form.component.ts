import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { StudentService } from '../../services/student-service';

@Component({
  imports: [FormsModule],
  selector: 'app-form',
  styleUrl: './form.component.scss',
  templateUrl: './form.component.html',
})
export class FormComponent {
  studentService = inject(StudentService);

  public submitForm(form: NgForm) {
    if (form.valid && !this.isExists(form)) {
      this.studentService.addStudent(form.value);
      form.reset();
    }
  }

  isExists(form: NgForm): boolean {
    let email = form.value.email,
      phone = form.value.phone;

    if (this.studentService.emailIsExist(email)) {
      return true;
    } else if (this.studentService.phoneIsExist(phone)) {
      return true;
    }
    return false;
  }
}
