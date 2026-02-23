import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { ReportService } from '../../services/report.service';
@Component({
  selector: 'app-monthly-report-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './monthly-report-form.component.html',
  styleUrls: ['./monthly-report-form.component.css']
})
export class MonthlyReportFormComponent implements OnInit {
  
  reportForm!: FormGroup;
  selectedFiles: File[] = [];
  submitMessage: string = '';
  isSubmitting: boolean = false;
  
  contactTypes = ['Application', 'Interview', 'Email', 'Phone Call'];

  constructor(
    private fb: FormBuilder,
    private reportService: ReportService
  ) {}

  ngOnInit(): void {
    this.reportForm = this.fb.group({
      fullName: ['', Validators.required],
      avsNumber: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      reportMonth: ['', Validators.required],
      applicationsCount: [0, [Validators.required, Validators.min(1)]],
      companies: this.fb.array([this.createCompanyFormGroup()]),
      availableFullMonth: [true],
      unavailabilityReason: [''],
      additionalComments: [''],
      confirmationChecked: [false, Validators.requiredTrue]
    });
  }

  get companies(): FormArray {
    return this.reportForm.get('companies') as FormArray;
  }

  createCompanyFormGroup(): FormGroup {
    return this.fb.group({
      companyName: ['', Validators.required],
      contactDate: ['', Validators.required],
      contactType: ['Application', Validators.required]
    });
  }

  addCompany(): void {
    this.companies.push(this.createCompanyFormGroup());
  }

  removeCompany(index: number): void {
    if (this.companies.length > 1) {
      this.companies.removeAt(index);
    }
  }

  onFileSelected(event: any): void {
    const files: FileList = event.target.files;
    this.selectedFiles = [];
    
    for (let i = 0; i < files.length; i++) {
      this.selectedFiles.push(files[i]);
    }
  }

  removeFile(index: number): void {
    this.selectedFiles.splice(index, 1);
  }

  get isAvailable(): boolean {
    return this.reportForm.get('availableFullMonth')?.value;
  }

  onSubmit(): void {
    if (this.reportForm.valid && this.selectedFiles.length > 0) {
      this.isSubmitting = true;
      this.submitMessage = '';
      
      const reportData = {
        ...this.reportForm.value,
        files: this.selectedFiles
      };

      this.reportService.submitReport(reportData).subscribe({
        next: (response) => {
          this.submitMessage = 'Report submitted successfully! ✅';
          this.isSubmitting = false;
          console.log('Success:', response);
          
          // Reset form after 2 seconds
          setTimeout(() => {
            this.reportForm.reset();
            this.selectedFiles = [];
            this.submitMessage = '';
          }, 2000);
        },
        error: (error) => {
          this.submitMessage = 'Error submitting report. Please try again. ❌';
          this.isSubmitting = false;
          console.error('Error:', error);
        }
      });
    } else {
      this.submitMessage = 'Please fill all required fields and upload at least one file. ⚠️';
    }
  }
}