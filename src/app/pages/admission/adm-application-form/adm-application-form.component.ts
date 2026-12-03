import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ADMISSION } from '../shared/admission.config';

@Component({
  selector: 'app-adm-application-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './adm-application-form.component.html',
  styleUrl: './adm-application-form.component.css'
})
export class AdmApplicationFormComponent {
  private fb = inject(FormBuilder);
  cfg = ADMISSION;

  submitted = false;
  success = false;

  levels = ['UG', 'PG', 'Ph.D.', 'Diploma'];
  genders = ['Male', 'Female', 'Other'];
  categories = ['General', 'OBC', 'SC', 'ST', 'Other'];
  qualifications = ['10th', '12th', 'Graduation', 'Post-graduation'];
  exams = ['None', 'NEET', 'PNST', 'CAT', 'GATE', 'GPAT', 'Other'];

  // Programme list prototype se li gayi hai, official list se confirm karein
  programmes = [
    { level: 'UG', name: 'BCA' },
    { level: 'UG', name: 'BCA (Cloud Computing)' },
    { level: 'UG', name: 'BCA (Cyber Security & System Administration)' },
    { level: 'UG', name: 'B.Tech in Computer Science and Engineering' },
    { level: 'UG', name: 'B.Pharm' },
    { level: 'UG', name: 'B.Sc. Nursing' },
    { level: 'UG', name: 'B.Ed.' },
    { level: 'UG', name: 'B.Sc. (Hons) Agriculture' },
    { level: 'UG', name: 'BAMS' },
    { level: 'UG', name: 'B.Sc. Forensic Science' },
    { level: 'PG', name: 'MCA' },
    { level: 'PG', name: 'M.Tech in Computer Science and Engineering' },
    { level: 'PG', name: 'M.Pharm' },
    { level: 'PG', name: 'MA (Journalism & Mass Communication)' },
    { level: 'PG', name: 'M.A. (Education)' },
    { level: 'PG', name: 'M.Sc. Agriculture (Agronomy)' },
    { level: 'PG', name: 'M.Lib.I.Sc' },
    { level: 'Ph.D.', name: 'Ph.D. in Computer Science and Engineering' },
    { level: 'Ph.D.', name: 'Ph.D. in Ayurveda' },
    { level: 'Ph.D.', name: 'Ph.D. (Education)' },
    { level: 'Ph.D.', name: 'Ph.D. in Physical Education' },
    { level: 'Diploma', name: 'D.Pharm' }
  ];

  form = this.fb.group({
    level: ['', Validators.required],
    programme: ['', Validators.required],

    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    fatherName: ['', Validators.required],
    dob: ['', Validators.required],
    gender: ['', Validators.required],
    category: ['', Validators.required],

    email: ['', [Validators.required, Validators.email]],
    mobile: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
    address: ['', Validators.required],
    city: ['', Validators.required],
    state: ['', Validators.required],
    pincode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],

    qualification: ['', Validators.required],
    institute: ['', Validators.required],
    year: ['', [Validators.required, Validators.min(1990), Validators.max(2026)]],
    percentage: ['', [Validators.required, Validators.min(1), Validators.max(100)]],
    exam: ['None'],
    examScore: [''],

    declaration: [false, Validators.requiredTrue]
  });

  // File inputs: sirf file object rakhte hain (upload backend se jodna hai)
  files: { photo?: File; idProof?: File; marksheet?: File } = {};

  get filteredProgrammes() {
    return this.programmes.filter(p => p.level === this.form.value.level);
  }

  onLevelChange(): void {
    this.form.patchValue({ programme: '' });
  }

  onFile(e: Event, key: 'photo' | 'idProof' | 'marksheet'): void {
    const file = (e.target as HTMLInputElement).files?.[0];
    this.files[key] = file;
  }

  bad(name: string): boolean {
    const c = this.form.get(name);
    return !!c && c.invalid && (c.touched || this.submitted);
  }

  badFile(key: 'photo' | 'idProof' | 'marksheet'): boolean {
    return this.submitted && !this.files[key];
  }

  onSubmit(): void {
    this.submitted = true;
    this.success = false;
    this.form.markAllAsTouched();

    const filesOk = !!(this.files.photo && this.files.idProof && this.files.marksheet);
    if (this.form.invalid || !filesOk) {
      document.querySelector('.is-invalid')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // TODO: yahan backend API ko POST karein (FormData me form.value + files)
    console.log('Application payload', this.form.value, this.files);
    this.success = true;
  }

  onReset(): void {
    this.form.reset({ exam: 'None', declaration: false });
    this.files = {};
    this.submitted = false;
    this.success = false;
  }
}


