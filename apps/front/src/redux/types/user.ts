import { Role } from ".";
import { Vehicle } from ".";

export interface User {
  first_name: string;
  last_name: string;
  email_address: string;
  phone_number: number;
  idUser: number;
  idRole: number;
  idVehicle: number;
  role: Role;
  vehicle: Vehicle;
  createdAt: string;
}
