import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { StudentService } from '../../services/student';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm {

  private fb = inject(FormBuilder);
  private studentService = inject(StudentService);

  message = '';

  studentForm = this.fb.nonNullable.group({
    fullName: ['', [
      Validators.required,
      Validators.minLength(2)
    ]],
    email: ['', [
      Validators.required,
      Validators.email
    ]],
    course: ['', Validators.required],
    age: [16, [
      Validators.required,
      Validators.min(16),
      Validators.max(100)
    ]]
  });

  saveStudent(): void {

    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      this.message = 'Please enter valid student details.';
      return;
    }

    const student: Student = {
      id: Date.now(),
      ...this.studentForm.getRawValue()
    };

    this.studentService.addStudent(student);

    this.message = 'Student added successfully!';

    this.studentForm.reset();
  }
}