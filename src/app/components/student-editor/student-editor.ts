  import { Student } from '../../models/student';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-student-editor',
  standalone: false,
  templateUrl: './student-editor.html',
  styleUrl: './student-editor.css'
})
export class StudentEditor implements OnInit {
  editingStudent: Student;

  constructor() {
    this.editingStudent = new Student();
  }

  ngOnInit() {}
}
