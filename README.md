# Caritas Medical Center – Backend

## 1. Project Overview

Caritas Medical Center is a web-based medical filing management system designed for Caritas University, Amorji-Nike, Enugu.

The system aims to digitize and streamline the university clinic's existing manual record-keeping process by providing a centralized platform for managing student medical records, patient information, medical consultations, appointments and clinic documentation.

Currently, the clinic relies heavily on physical files and paper-based documentation for storing and retrieving students' medical information. This project seeks to reduce dependence on physical records, improve information accessibility, minimize documentation errors and make clinic operations more efficient.

The backend will serve as the central processing layer of the application, handling authentication, database operations, business logic, data validation and communication between the frontend and database.

**Important:** The existing frontend is a demonstration interface. The backend is expected to provide the actual functionality and connect the frontend to a persistent database.

---

## 2. Backend Objectives

The backend should:

- Provide secure authentication and authorization.
- Manage student and patient information.
- Create, store and retrieve electronic medical records.
- Maintain students' medical history.
- Manage medical consultations and clinical documentation.
- Handle appointment scheduling.
- Allow authorized medical personnel to access and update patient records.
- Provide administrative management of clinic operations.
- Maintain records of important activities performed within the system.
- Ensure that medical information is stored securely and can be retrieved when needed.

---

## 3. User Roles and Access Control

The system should support different user roles with appropriate permissions.

### A. Student / Patient

Students should be able to:

- Register or access their accounts.
- Log in securely.
- View their personal profile.
- View their medical information where permitted.
- Request or schedule clinic appointments.
- View appointment status.
- View their appointment history.
- Receive notifications about appointments and relevant updates.

Students should only have access to their own medical information.

### B. Medical Personnel

Authorized medical personnel should be able to:

- Log in through the staff authentication system.
- View registered students and patient records.
- Search for patients using their registration number, name or other identifiers.
- Access patient medical histories.
- Create new medical records.
- Record consultation details.
- Update relevant medical documentation.
- Manage appointments.
- View appointment schedules.
- Record diagnoses, prescriptions and treatment information where authorized.

### C. Administrator

The administrator should have access to system management features, including:

- Managing student and staff accounts.
- Creating and managing staff accounts.
- Assigning user roles and permissions.
- Viewing registered users.
- Managing clinic records.
- Monitoring appointment activities.
- Accessing system activity logs.
- Managing general system configurations.

Access to sensitive medical information must remain restricted to authorized personnel.

---

## 4. Core Backend Functionalities

### 4.1 Authentication and Authorization

The backend should implement a secure authentication system.

Required functionalities:

- Student registration and login.
- Staff login.
- Administrator login.
- Password hashing.
- Authentication token generation.
- Token validation.
- Role-based access control.
- Password reset functionality.
- Session expiration and logout.

The backend should ensure that users cannot access resources outside their assigned permissions.

### 4.2 Student Management

The backend should maintain a centralized database of registered students.

Student information should include:

- Full name.
- Matriculation number.
- Email address.
- Phone number.
- Faculty.
- Department.
- Level.
- Gender, where required for legitimate clinical purposes.
- Date of birth, where required.
- Contact or emergency contact information.

The system should prevent duplicate student records using unique identifiers such as matriculation numbers.

### 4.3 Electronic Medical Records Management

This is one of the most important components of the application.

Each student should have an individual medical record containing relevant information such as:

- Patient identification details.
- Medical history.
- Previous consultations.
- Known allergies.
- Existing medical conditions.
- Diagnoses.
- Prescriptions.
- Treatment history.
- Relevant clinical observations.
- Medical documents and attachments, where applicable.

Medical personnel should be able to create, retrieve and update records according to their permissions.

The system should preserve previous medical entries and maintain an audit trail of changes rather than silently overwriting historical clinical information.

### 4.4 Appointment Management

The backend should handle appointment scheduling between students and the clinic.

Required functionalities:

- Students can request appointments.
- Students can select available appointment dates and times.
- The backend validates appointment availability.
- Staff can view appointment requests.
- Staff can approve, reject or reschedule appointments.
- Students can view appointment status.
- Appointments can be marked as completed or cancelled.
- The system should prevent conflicting appointments based on clinic scheduling rules.

Appointment statuses may include:

- Pending
- Approved
- Rejected
- Rescheduled
- Completed
- Cancelled

### 4.5 Consultation Management

The backend should support documentation of medical consultations.

Medical personnel should be able to:

- Retrieve a patient's medical record.
- Create a new consultation entry.
- Record consultation dates.
- Document symptoms and clinical observations.
- Record diagnoses.
- Add treatment and prescription details.
- Save consultation notes.
- Associate consultations with the relevant patient.

Each consultation should be linked to the appropriate patient and medical personnel responsible for the entry.

### 4.6 Notifications

The backend should provide a notification mechanism for important system updates.

Examples include:

- Successful appointment requests.
- Appointment approval or rejection.
- Appointment rescheduling.
- Appointment reminders.
- Important account notifications.


### 4.7 Dashboard Data

The backend should provide the information required by the frontend dashboards.

**Student Dashboard:**
- Student profile information.
- Upcoming appointments.
- Recent appointment history.
- Relevant notifications.

**Staff Dashboard:**
- Total registered patients.
- Upcoming appointments.
- Pending appointment requests.
- Recent consultations.
- Relevant clinic activity.

**Administrator Dashboard:**
- Total registered students.
- Total registered medical personnel.
- Total appointments.
- Appointment statistics.
- General system activity.

Dashboard statistics should be generated from actual database records rather than hardcoded values.



---

## 6. API Development

The backend should expose RESTful API endpoints that the React frontend can consume.

Suggested API structure:

### Authentication

```http
POST /api/auth/register
POST /api/auth/login
POST /api/auth/staff/login
POST /api/auth/forgot-password
POST /api/auth/reset-password
POST /api/auth/logout
GET  /api/auth/me
```

### Student Management

```http
GET    /api/students
GET    /api/students/:id
POST   /api/students
PUT    /api/students/:id
DELETE /api/students/:id
```

### Medical Records

```http
GET  /api/medical-records
GET  /api/medical-records/:id
GET  /api/medical-records/student/:studentId
POST /api/medical-records
PUT  /api/medical-records/:id
```

### Appointments

```http
GET    /api/appointments
GET    /api/appointments/:id
POST   /api/appointments
PUT    /api/appointments/:id
PATCH  /api/appointments/:id/status
DELETE /api/appointments/:id
```

### Consultations

```http
GET  /api/consultations
GET  /api/consultations/:id
POST /api/consultations
PUT  /api/consultations/:id
```

### Notifications

```http
GET   /api/notifications
PATCH /api/notifications/:id/read
PATCH /api/notifications/read-all
```

### Dashboard

```http
GET /api/dashboard/student
GET /api/dashboard/staff
GET /api/dashboard/admin
```

These endpoints are proposed API contracts. 

---

## 7. Technology Requirements

The backend technology stack  should support the frontend workflow.


---

## 8. Security and Data Protection


The backend should implement:

- Secure password hashing.
- Role-based access control.
- Protected API endpoints.
- Input validation and sanitization.
- Secure token management.
- Protection against unauthorized data access.
- Restricted access to medical records.
- Audit logs for sensitive operations.
- Secure database connections.
- Appropriate backup and recovery procedures.

Medical records should not be publicly accessible.

Students must only access their own records, while medical personnel should only access information necessary for their assigned responsibilities.

Changes to medical records should be traceable, including the user responsible and the date of the change.


---

## 9. Expected Backend Deliverables

At the end of development, the backend should provide:

- A fully functional REST API.
- A properly structured PostgreSQL database.
- Authentication and authorization.
- Student and staff management.
- Electronic medical records management.
- Appointment scheduling and management.
- Consultation documentation.
- Notification functionality.
- Dashboard data endpoints.
- API documentation.
- Database migrations and seed data where appropriate.
- Environment configuration instructions.
- Deployment documentation.

---


## 10. Project Goal

The ultimate goal of Caritas Medical Center is to provide a reliable, secure and centralized digital platform for managing student medical records and clinic operations.

By replacing manual filing with electronic medical documentation, the system aims to improve record retrieval, reduce paperwork, support appointment management, preserve medical history and improve the overall efficiency of healthcare administration within Caritas University.

**Project:** Caritas Medical Center  
**Institution:** Caritas University, Amorji-Nike, Enugu  
**Project Type:** Web-Based Medical Filing Management System  
**Frontend:** React + Vite  
**Backend:** To be developed  
**Database:** PostgreSQL (proposed)
