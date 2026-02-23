# Unemployment Portal Demo

Quick demo I built to learn Angular after a job interview.

**What it does:**  
Monthly job search report form for unemployed people in Switzerland.

## Tech Stack

**Frontend:** Angular 19, Reactive Forms, Bootstrap, TypeScript  
**Backend:** Java 17, Spring Boot, REST API

## How to Run

**Backend:**
```bash
cd unemployment-portal-backend
./mvnw spring-boot:run
```
Runs on http://localhost:8080

**Frontend:**
```bash
cd unemployment-portal-angular-demo
npm install
ng serve
```
Runs on http://localhost:4200

## Features

- Form validation (required fields, email format)
- Dynamic company list (add/remove rows)
- File upload with preview
- Conditional fields based on user input
- Full Angular + Spring Boot integration

## Notes

Uploaded files saved to `unemployment-portal-backend/uploads/`
