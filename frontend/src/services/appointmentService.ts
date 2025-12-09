import axios from './axios';

export interface CreateAppointmentPayload {
  patientId: string;
  doctorId: string;
  date: string; // ISO date string
  time: string; // e.g., "09:00 AM"
  type?: 'IN_PERSON' | 'VIDEO_CONSULT';
  reason?: string;
  duration?: number;
}

export interface UpdateAppointmentPayload {
  date?: string;
  time?: string;
  type?: 'IN_PERSON' | 'VIDEO_CONSULT';
  status?: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | 'NO_SHOW';
  reason?: string;
  duration?: number;
  notes?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  time: string;
  type: 'IN_PERSON' | 'VIDEO_CONSULT';
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | 'NO_SHOW';
  reason?: string;
  duration: number;
  notes?: string;
  patient?: {
    id: string;
    firstName: string;
    lastName: string;
    email?: string;
    phone?: string;
  };
  doctor?: {
    id: string;
    firstName: string;
    lastName: string;
    email?: string;
  };
}

class AppointmentService {
  private readonly baseUrl: string;

  constructor() {
    const API_BASE = 'http://127.0.0.1:5000/api';
    this.baseUrl = `${API_BASE}/appointments`;
  }

  // CREATE
  create(data: CreateAppointmentPayload) {
    return axios.post(this.baseUrl, data);
  }

  // GET ALL (with filters)
  getAll(date?: string, doctorId?: string, patientId?: string) {
    return axios.get(this.baseUrl, {
      params: { date, doctorId, patientId },
    });
  }

  // GET CALENDAR EVENTS
  getCalendarEvents(startDate?: string, endDate?: string, doctorId?: string) {
    return axios.get(`${this.baseUrl}/calendar/events`, {
      params: { startDate, endDate, doctorId },
    });
  }

  // GET AVAILABLE SLOTS
  getAvailableSlots(doctorId: string, date: string) {
    return axios.get(`${this.baseUrl}/available-slots`, {
      params: { doctorId, date },
    });
  }

  // GET STATS
  getStats() {
    return axios.get(`${this.baseUrl}/stats`);
  }

  // GET ONE
  getById(id: string) {
    return axios.get(`${this.baseUrl}/${id}`);
  }

  // UPDATE
  update(id: string, data: UpdateAppointmentPayload) {
    return axios.patch(`${this.baseUrl}/${id}`, data);
  }

  // DELETE
  delete(id: string) {
    return axios.delete(`${this.baseUrl}/${id}`);
  }
}

export default new AppointmentService();
