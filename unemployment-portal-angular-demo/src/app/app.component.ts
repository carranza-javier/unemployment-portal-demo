import { Component } from '@angular/core';
import { MonthlyReportFormComponent } from './components/monthly-report-form/monthly-report-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MonthlyReportFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Unemployment Portal';
}