export type UserRole = "attendee" | "event_admin" | "platform_admin";

export interface TavanaEvent {
  id: string;
  slug: string;
  title: string;
  summary: string;
  stage: string;
  holderName: string;
  venue: string;
  format: "in_person" | "online" | "hybrid";
  dateFa: string;
  startsAt: string;
  endsAt: string;
  priceIrr: number;
  studentPriceIrr: number;
  capacity: number;
  registeredCount: number;
  coverUrl: string;
  cardNumber: string;
  sessions: {
    time: string;
    title: string;
  }[];
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  category: "fum_student" | "other_student" | "free";
  studentId?: string;
  nationalId?: string;
  university: string;
  specialty: string;
  isStudentVerified: boolean;
}