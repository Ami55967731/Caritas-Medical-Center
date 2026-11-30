export type Role = "student" | "staff";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}
