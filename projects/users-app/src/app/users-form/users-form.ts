import { Component, inject, Input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { UserState, userStore } from '../../store/user.store';

@Component({
  selector: 'app-users-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './users-form.html',
  styleUrl: './users-form.scss',
})
export class UsersForm {
  formBuilder = inject(FormBuilder);
  userForm!: FormGroup;
  userStore = inject(userStore);
  @Input() id = 0;

  ngOnInit() {
    this.initForm();
  }

  initForm() {
    this.userForm = this.formBuilder.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      gender: ['M'],
    });

    if (this.id) {
      let userData = this.userStore.entities().find((user: UserState) => user.id === +this.id);
      this.userForm.patchValue(userData!);
    }
  }

  submitForm() {
    if (this.userForm.valid) {
      let userData = this.userForm.value;
      if (this.id) {
        this.userStore.updateUser(+this.id, userData);
      } else {
        this.userStore.addUser(userData);
      }
    }
  }
}
