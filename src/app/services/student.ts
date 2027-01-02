
import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private storageKey = 'students';

  private students: Student[] = this.loadStudents();

  private loadStudents(): Student[] {
    const data = localStorage.getItem(this.storageKey);

    return data ? JSON.parse(data) : [];
  }

  private saveStudents(): void {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(this.students)
    );
  }

  getStudents(): Student[] {
    return this.students;
  }

  addStudent(student: Student): void {
    this.students.push(student);
    this.saveStudents();
  }

  updateStudent(student: Student): void {
    const index = this.students.findIndex(
      s => s.id === student.id
    );

    if (index !== -1) {
      this.students[index] = student;
      this.saveStudents();
    }
  }

  deleteStudent(id: number): void {
    this.students = this.students.filter(
      student => student.id !== id
    );

    this.saveStudents();
  }

  searchStudents(query: string): Student[] {
    return this.students.filter(student =>
      student.fullName.toLowerCase().includes(query.toLowerCase())
    );
  }
}
