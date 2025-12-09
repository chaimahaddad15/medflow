import axios from "axios";

// ✔️ Instance axios patients (OBLIGATOIRE sinon 404)
const axiosPatients = axios.create({
  baseURL: "http://localhost:5000/api/patients",
  headers: { "Content-Type": "application/json" },
});

// ✔️ Token automatique
axiosPatients.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

class PatientService {
  // ----------- CREATE -----------
  create(data) {
    return axiosPatients.post("/", data).then((res) => res.data);
  }

  // ----------- GET ALL -----------
  getAll() {
  return axiosPatients.get("/")
    .then((res) => {
      console.log("RAW Patients RESPONSE:", res.data);
      return res.data;
    });
}

  // ----------- STATS -----------
  getStats() {
    return axiosPatients.get("/stats").then((res) => res.data);
  }

  // ----------- GET BY ID -----------
  getById(id) {
    return axiosPatients.get(`/${id}`).then((res) => res.data);
  }

  // ----------- UPDATE -----------
  update(id, data) {
    return axiosPatients.patch(`/${id}`, data).then((res) => res.data);
  }

  // ----------- DELETE -----------
  delete(id) {
    return axiosPatients.delete(`/${id}`).then((res) => res.data);
  }
    /* ----------- GET PATIENTS ADDED BY SPECIFIC USER ----------- */
  getByAddedBy(userId: string) {
    return axiosPatients.get(`/added-by/${userId}`).then(res => res.data);
  }
}

export default new PatientService();
