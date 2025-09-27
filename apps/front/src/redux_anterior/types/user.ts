import { Role } from ".";

export interface User {
  first_name: string;
  last_name: string;
  email_address: string;
  phone_number: number;
  idUser: number;
  idRole: number;
  role: Role;
  createdAt: string;
}
