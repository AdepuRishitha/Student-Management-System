
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Student } from './models/student';
import { StudentService } from './services/student';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  students: Student[] = [];
  searchText = '';
  editingStudentId: number | null = null;
  errorMessage = '';

  newStudent: Student = {
    id: 0,
    fullName: '',
    email: '',
    course: '',
    age: 0
  };

  constructor(private studentService: StudentService) {
    this.refreshStudents();
  }

  get filteredStudents(): Student[] {
    return this.studentService.searchStudents(this.searchText);
  }

  get totalCourses(): number {
    return new Set(
      this.students.map(s => s.course.trim().toLowerCase())
    ).size;
  }

  get averageAge(): number {
    if (this.students.length === 0) return 0;

    const totalAge = this.students.reduce(
      (sum, student) => sum + student.age, 0
    );

    return Math.round(totalAge / this.students.length);
  }

  validateStudent(): boolean {
    this.errorMessage = '';

    if (this.newStudent.id <= 0) {
      this.errorMessage = 'Student ID must be greater than zero.';
      return false;
    }

    if (this.newStudent.fullName.trim().length < 3) {
      this.errorMessage = 'Name must contain at least 3 characters.';
      return false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(this.newStudent.email.trim())) {
      this.errorMessage = 'Please enter a valid email address.';
      return false;
    }

    if (this.newStudent.course.trim() === '') {
      this.errorMessage = 'Please enter a course.';
      return false;
    }

    if (this.newStudent.age < 16 || this.newStudent.age > 100) {
      this.errorMessage = 'Age must be between 16 and 100.';
      return false;
    }

    const duplicate = this.students.some(
      s => s.id === this.newStudent.id &&
           s.id !== this.editingStudentId
    );

    if (duplicate) {
      this.errorMessage = 'Student ID already exists.';
      return false;
    }

    return true;
  }

  saveStudent(): void {
    if (!this.validateStudent()) return;

    if (this.editingStudentId === null) {
      this.studentService.addStudent({ ...this.newStudent });
    } else {
      this.studentService.updateStudent({
        ...this.newStudent,
        id: this.editingStudentId
      });
    }

    this.refreshStudents();
    this.resetForm();
  }

  editStudent(student: Student): void {
    this.newStudent = { ...student };
    this.editingStudentId = student.id;
    this.errorMessage = '';
  }

  deleteStudent(id: number): void {
    this.studentService.deleteStudent(id);
    this.refreshStudents();

    if (this.editingStudentId === id) {
      this.resetForm();
    }
  }

  refreshStudents(): void {
    this.students = [...this.studentService.getStudents()];
  }

  resetForm(): void {
    this.editingStudentId = null;
    this.errorMessage = '';

    this.newStudent = {
      id: 0,
      fullName: '',
      email: '',
      course: '',
      age: 0
    };
  }
}
