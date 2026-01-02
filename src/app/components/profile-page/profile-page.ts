import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Header } from '../shared/header/header';

@Component({
  selector: 'app-profile-page',
  imports: [Header, ReactiveFormsModule, CommonModule],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.scss',
})
export class ProfilePage {
  userForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSaveChanges() {
    if (this.userForm.valid) {
      console.log('Form Data:', this.userForm.value);
      // Handle form submission here
    } else {
      console.log('Form is invalid');
    }
  }
}
