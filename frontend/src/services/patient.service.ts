import axios from './axios'; // your axios instance

export interface CreatePatientPayload {
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: string;
  address?: string;
  condition?: string;
  status: string;
  createdById: string; // required
}

export interface UpdatePatientPayload {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: string;
  address?: string;
  condition?: string;
  status?: string;
}

class PatientService {
  private baseUrl = '/api/patients';

  // CREATE
  create(data: CreatePatientPayload) {
    return axios.post(this.baseUrl, data);
  }

  // GET ALL (with search)
  getAll(search?: string) {
    return axios.get(this.baseUrl, {
      params: { search },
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
  update(id: string, data: UpdatePatientPayload) {
    return axios.patch(`${this.baseUrl}/${id}`, data);
  }

  // DELETE
  delete(id: string) {
    return axios.delete(`${this.baseUrl}/${id}`);
  }
}

export default new PatientService();
