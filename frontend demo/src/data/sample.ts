import type {
  Appointment,
  Profile,
  QueueItem,
  StaffAppointment,
  StudentFile,
  Visit,
} from "../types";

export const sampleProfile: Profile = {
  fileNo: "CU/MC/0412",
  name: "Sample Student",
  email: "student@caritasuni.edu.ng",
  phone: "08012345678",
  address: "12 Sample Street, Enugu",
  dob: "2004-05-14",
  department: "Computer Science",
  level: "200",
  regNo: "CU/20/0001",
  nextOfKinName: "Sample Parent",
  nextOfKinAddress: "12 Sample Street, Enugu",
  nextOfKinPhone: "08098765432",
};

export const sampleVisits: Visit[] = [
  {
    id: "1",
    fileNo: "CU/MC/0412",
    date: "2026-10-12",
    complaint: "Fever and headache",
    diagnosis: "Sample diagnosis",
    treatment: "Rest and fluids",
    prescription: "Sample medication",
    attendedBy: "Dr. Sample Staff",
  },
  {
    id: "2",
    fileNo: "CU/MC/0412",
    date: "2026-09-03",
    complaint: "Routine check-up",
    diagnosis: "No issues found",
    treatment: "None needed",
    prescription: "No medication prescribed",
    attendedBy: "Nurse Example",
  },
];

export const sampleAppointments: Appointment[] = [
  {
    id: "1",
    date: "2026-11-24",
    reason: "Follow-up visit",
    status: "confirmed",
  },
  {
    id: "2",
    date: "2026-12-02",
    reason: "General check-up",
    status: "pending",
  },
];

export const sampleStaffAppointments: StaffAppointment[] = [
  {
    id: "1",
    date: "2026-11-24",
    reason: "Follow-up visit",
    status: "pending",
    studentName: "Sample Student",
    fileNo: "CU/MC/0412",
  },
  {
    id: "2",
    date: "2026-11-25",
    reason: "Headache",
    status: "pending",
    studentName: "Ada Example",
    fileNo: "CU/MC/0388",
  },
  {
    id: "3",
    date: "2026-11-26",
    reason: "Check-up",
    status: "confirmed",
    studentName: "Tobi Example",
    fileNo: "CU/MC/0291",
  },
];

export const sampleFiles: StudentFile[] = [
  {
    fileNo: "CU/MC/0412",
    name: "Sample Student",
    regNo: "CU/20/0001",
    department: "Computer Science",
    level: "200",
    phone: "08012345678",
  },
  {
    fileNo: "CU/MC/0388",
    name: "Ada Example",
    regNo: "CU/21/0114",
    department: "Nursing",
    level: "100",
    phone: "08011112222",
  },
  {
    fileNo: "CU/MC/0291",
    name: "Tobi Example",
    regNo: "CU/19/0230",
    department: "Accounting",
    level: "300",
    phone: "08033334444",
  },
];

export const sampleQueue: QueueItem[] = [
  {
    id: "1",
    fileNo: "CU/MC/0412",
    name: "Sample Student",
    level: "200L",
    status: "waiting",
  },
  {
    id: "2",
    fileNo: "CU/MC/0388",
    name: "Ada Example",
    level: "100L",
    status: "in_consultation",
  },
  {
    id: "3",
    fileNo: "CU/MC/0291",
    name: "Tobi Example",
    level: "300L",
    status: "waiting",
  },
];
