import { Component, effect, inject, signal, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { StudentService } from '../../services/student-service';
import { NgClass } from '@angular/common';
import { Trim } from '../../directives/trim';

@Component({
  imports: [FormsModule, Trim],
  selector: 'app-form',
  styleUrl: './form.component.scss',
  templateUrl: './form.component.html',
})
export class FormComponent {
  studentService = inject(StudentService);

  formElement = viewChild<NgForm>("form");

  constructor() {
    effect(() => {
      const student = this.studentService.editStudentInfo();
      const form = this.formElement();

      if (student && form) {
        form.setValue({
          id: student.id,
          firstName: student.firstName,
          lastName: student.lastName,
          email: student.email,
          age: student.age,
          phone: student.phone
        });
      }
    }
    )
  }

  public submitForm(form: NgForm, _form: HTMLFormElement) {
    if (form.valid && this.studentService.formType() == 'add' && !this.isExists(form)) {
      this.studentService.addStudent(form.value);
      form.reset();
    } else if (form.valid && this.studentService.formType() == 'edit' && !this.isExists(form)) {
      let newStudents = this.studentService.students().map((student) => {
        if (this.studentService.editStudentInfo()?.id == student.id) {
          return {
            id: form.value.id,
            firstName: form.value.firstName,
            lastName: form.value.lastName,
            email: form.value.email,
            age: form.value.age,
            phone: form.value.phone
          }
        }

        return student;
      });

      this.studentService.students.set(newStudents);

      form.reset();
      this.studentService.resetForm(_form);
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
