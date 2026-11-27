import { Service, signal } from '@angular/core';
import { studentModel } from '../model/student.model';

@Service()
export class StudentService {

    public students = signal<studentModel[]>([
        {
            firstName: "Mark",
            lastName: "Otto",
            email: "mark@example.com",
            age: 21,
            phone: "+20123456789",
        },
        {
            firstName: "Jacob",
            lastName: "Thornton",
            email: "jacob@example.com",
            age: 24,
            phone: "+20123456789",
        }
    ]);
}
