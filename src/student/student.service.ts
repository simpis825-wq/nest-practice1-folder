import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StudentService {
    private students = [
        { id: 1, name: 'simpi', age:'22'},
        { id: 2, name: 'prachi', age:'23' },
        { id:3, name:'vaishnavi', age:'21'}
    ];
    getAllStudents() {
        return this.students;
    }

    getStudentById(id: number) {
        const student =  this.students.find(student => student.id === id);
        if (!student) {
            throw new NotFoundException(`Student with id ${id} not found`);
        }
        return student;
    }

    addStudent(student:any) {
        this.students.push(student);
        return{
            message:"Student is added",
            student
        };
    }
}


