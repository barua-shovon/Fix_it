import { Role } from "../../../generated/prisma/enums";

export interface TechnicianPayload {
  skills: string;
  pricing: string;
  experience: number;
  role: Role;
  image?: string;
}

export interface Slot {
  date: string;
  startTime: string;
  endTime: string;
}
