package com.unemployment.portal_backend.dto;

public class MonthlyReportDTO {
    
    private String fullName;
    private String avsNumber;
    private String email;
    private String phone;
    private String reportMonth;
    private Integer applicationsCount;
    private String companies;
    private Boolean availableFullMonth;
    private String unavailabilityReason;
    private String additionalComments;
    
    // Getters and Setters
    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getAvsNumber() {
        return avsNumber;
    }

    public void setAvsNumber(String avsNumber) {
        this.avsNumber = avsNumber;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getReportMonth() {
        return reportMonth;
    }

    public void setReportMonth(String reportMonth) {
        this.reportMonth = reportMonth;
    }

    public Integer getApplicationsCount() {
        return applicationsCount;
    }

    public void setApplicationsCount(Integer applicationsCount) {
        this.applicationsCount = applicationsCount;
    }

    public String getCompanies() {
        return companies;
    }

    public void setCompanies(String companies) {
        this.companies = companies;
    }

    public Boolean getAvailableFullMonth() {
        return availableFullMonth;
    }

    public void setAvailableFullMonth(Boolean availableFullMonth) {
        this.availableFullMonth = availableFullMonth;
    }

    public String getUnavailabilityReason() {
        return unavailabilityReason;
    }

    public void setUnavailabilityReason(String unavailabilityReason) {
        this.unavailabilityReason = unavailabilityReason;
    }

    public String getAdditionalComments() {
        return additionalComments;
    }

    public void setAdditionalComments(String additionalComments) {
        this.additionalComments = additionalComments;
    }
}