export type AppointmentStatus = "pending" | "confirmed" | "declined";

export interface Appointment {
  id: string;
  date: string;
  reason: string;
  status: AppointmentStatus;
}

export interface StaffAppointment extends Appointment {
  studentName: string;
  fileNo: string;
}

export interface Visit {
  id: string;
  fileNo: string;
  date: string;
  complaint: string;
  diagnosis: string;
  treatment: string;
  prescription: string;
  attendedBy: string;
}

export interface Profile {
  fileNo: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  dob: string;
  department: string;
  level: string;
  regNo: string;
  nextOfKinName: string;
  nextOfKinAddress: string;
  nextOfKinPhone: string;
}

export interface StudentFile {
  fileNo: string;
  name: string;
  regNo: string;
  department: string;
  level: string;
  phone: string;
}

export interface QueueItem {
  id: string;
  fileNo: string;
  name: string;
  level: string;
  status: "waiting" | "in_consultation" | "done";
}
