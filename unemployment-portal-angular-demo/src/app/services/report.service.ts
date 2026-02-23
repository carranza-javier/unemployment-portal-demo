import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MonthlyReport } from '../models/monthly-report.model';

@Injectable({
  providedIn: 'root'
})
export class ReportService {
  
  private apiUrl = 'http://localhost:8080/api/reports';

  constructor(private http: HttpClient) { }

  submitReport(report: MonthlyReport): Observable<any> {
    const formData = new FormData();
    
    // Add form fields
    formData.append('fullName', report.fullName);
    formData.append('avsNumber', report.avsNumber);
    formData.append('email', report.email);
    formData.append('phone', report.phone);
    formData.append('reportMonth', report.reportMonth);
    formData.append('applicationsCount', report.applicationsCount.toString());
    formData.append('availableFullMonth', report.availableFullMonth.toString());
    
    if (report.unavailabilityReason) {
      formData.append('unavailabilityReason', report.unavailabilityReason);
    }
    
    if (report.additionalComments) {
      formData.append('additionalComments', report.additionalComments);
    }
    
    formData.append('companies', JSON.stringify(report.companies));
    
    // Add files
    report.files.forEach((file, index) => {
      formData.append('files', file, file.name);
    });
    
    return this.http.post(this.apiUrl, formData);
  }
}