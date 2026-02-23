export interface MonthlyReport {
  fullName: string;
  avsNumber: string;
  email: string;
  phone: string;
  reportMonth: string;
  applicationsCount: number;
  companies: CompanyContact[];
  availableFullMonth: boolean;
  unavailabilityReason?: string;
  files: File[];
  additionalComments?: string;
  confirmationChecked: boolean;
}

export interface CompanyContact {
  companyName: string;
  contactDate: string;
  contactType: string;
}