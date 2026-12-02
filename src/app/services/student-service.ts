import { effect, input, Service, signal } from '@angular/core';
import { studentModel } from '../model/student.model';

@Service()
export class StudentService {

    public students = signal<studentModel[]>([]);

    public studentId = signal<number>(0);

    public totalStudents = signal(0);

    public editStudentInfo = signal<studentModel | null>(null);

    constructor() {
        let data = localStorage.getItem("studentsData");

        if (localStorage.getItem("studentsData") === null) {
            localStorage.setItem("studentsData", JSON.stringify([]));
        } else {
            this.students.set(data ? JSON.parse(data) : []);
        }

        this.studentId.set(Math.max(0, ...this.students().map((data) => data.id ?? 0)));


        effect(() => {
            localStorage.setItem("studentsData", JSON.stringify(this.students()));
            this.totalStudents.set(this.students().length);
        });
    }

    addStudent(student: studentModel) {
        this.studentId.update((id) => {
            id++;
            return id;
        });
        this.students.update((data) => [...data, { ...student, id: this.studentId() }]);
    }

    emailIsExist(email: string): boolean {
        return this.students().some(student => student.email === email);
    }

    phoneIsExist(phone: string): boolean {
        return this.students().some(student => student.phone === phone);
    }

    editStudent(student: studentModel) {
        this.editStudentInfo.set(student);
    }

}
