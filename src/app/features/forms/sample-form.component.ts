import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-forms',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="form-container">
      <h3>Create New Record</h3>

      <form [formGroup]="form" (ngSubmit)="submit()">

        <label>Name</label>
        <input formControlName="name" />

        <label>Description</label>
        <textarea formControlName="description"></textarea>

        <button type="submit">Submit</button>
      </form>

      <div *ngIf="submittedData">
        <h4>Submitted Data:</h4>
        <pre>{{ submittedData | json }}</pre>
      </div>
    </div>
  `,
  styles: [`
    .form-container {
      max-width: 400px;
      padding: 20px;
    }

    input, textarea {
      width: 100%;
      margin-bottom: 10px;
      padding: 6px;
    }

    button {
      padding: 6px 12px;
    }
  `]
})
export class SampleFormComponent {

  form!: FormGroup;

  submittedData: any;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: [''],
      description: ['']
    });
  }
  submit() {
    this.submittedData = this.form.value;
  }
}