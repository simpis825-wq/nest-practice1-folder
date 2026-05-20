import { Controller,Get,Post,Param,Body} from '@nestjs/common';
import { StudentService } from './student.service';

@Controller('students')
export class StudentController {
    //Dependency Injection:
    //A dependency is any object, value, function or service that a class needs to work but does not create itself. 
    // in simple : You receive what you need instead of creating it
    constructor(private readonly studentService: StudentService) {}


    // Get Students
    @Get()
    getAllStudents() {
        return this.studentService.getAllStudents();
    }

    // Get Student by ID
    @Get(':id')
    getStudentById(@Param('id') id: string) {
        return this.studentService.getStudentById(Number(id));
    }

    //Post/students
    @Post()
    addStudent(@Body() student: any) {
        return this.studentService.addStudent(student);
    }
}
