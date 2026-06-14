/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Doctor {
  id: string;
  name: string;
  specialtyId: string;
  specialtyName: string;
  role: string;
  image: string;
  rating: number;
  education: string[];
  availability: string[];
  bio: string;
  featured: boolean;
}

export interface Specialty {
  id: string;
  name: string;
  icon: string; // Lucide icon name
  shortDesc: string;
  longDesc: string;
  procedures: string[];
  imagingTech: string[];
}

export interface Room {
  id: string;
  name: string;
  description: string;
  image: string;
  amenities: string[];
  sqft: number;
  tier: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  specialtyId: string;
  doctorId: string;
  date: string;
  timeSlot: string;
  notes?: string;
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
  date: string;
}

export interface HealthPackage {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  targetAudience: string;
}
