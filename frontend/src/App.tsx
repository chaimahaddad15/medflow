import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Main from "./Components/Main/Main";
import LoginPage from "./Components/Auth/Login";
<<<<<<< HEAD
import ResetPassword from "./Components/Auth/ResetPassword";
import ResetPasswordConfirm from "./Components/Auth/ResetPasswordConfirm";
=======
>>>>>>> update2
import DashboardAdmin from "./Components/DashboardAdmin/DashboardAdmin";  
import DashSuperAdmin from "./Components/DashSuperAdmin/DashSuperAdmin";  
import DashboardDoctor from "./Components/DashboardDoctor/DashboardDoctor";  
import DashboardPatient from "./Components/DashboardPatient/DashboardPatient";  
import DashboardRecep from "./Components/DashboardRecep/DashboardRecep";  

import AddClinics from "./Components/DashSuperAdmin/AddClinics";
import Clinics from "./Components/DashSuperAdmin/Clinics";
import EditClinic from "./Components/DashSuperAdmin/EditClinic";

import AddDoctors from "./Components/DashboardAdmin/AddDoctors";
import Doctors from "./Components/DashboardAdmin/Doctors";
import EditDoctor from "./Components/DashboardAdmin/EditDoctor";

import AddReceptionists from "./Components/DashboardAdmin/AddReceptionists";
import Receptionists from "./Components/DashboardAdmin/Receptionists";
import EditReceptionist from "./Components/DashboardAdmin/EditReceptionist";
<<<<<<< HEAD
=======
import AllPatients from "./Components/DashboardAdmin/AllPatients";

>>>>>>> update2

import AddPatient from "./Components/DashboardRecep/AddPatient";
import Patients from "./Components/DashboardRecep/Patients";
import EditPatient from "./Components/DashboardRecep/EditPatient";
<<<<<<< HEAD
import AddAppointment from "./Components/DashboardRecep/AddAppointment";
import Calendar from "./Components/DashboardRecep/Calendar";
=======
>>>>>>> update2

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Main />} />
        <Route path="/login" element={<LoginPage />} />
<<<<<<< HEAD
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/reset-password/:token" element={<ResetPasswordConfirm />} />
=======
>>>>>>> update2
        <Route path="/dashboardAdmin" element={<DashboardAdmin />} />
        <Route path="/dashSuperAdmin" element={<DashSuperAdmin />} />
        <Route path="/dashboardDoctor" element={<DashboardDoctor />} />
        <Route path="/dashboardRecep" element={<DashboardRecep />} />
        <Route path="/dashboardPatient" element={<DashboardPatient />} />

        {/* Clinics routes */}
        <Route path="/admin/clinics/new" element={<AddClinics />} />
        <Route path="/admin/clinics" element={<Clinics />} />
        <Route path="/admin/clinics/:id/admin/edit" element={<EditClinic />} />
<<<<<<< HEAD
=======
        <Route path="/admin/allpatients" element={<AllPatients />} />

>>>>>>> update2

        {/* Doctors routes */}
        <Route path="/admin/doctors" element={<Doctors />} />
        <Route path="/admin/doctors/new" element={<AddDoctors />} />
        <Route path="/admin/doctors/:id/doctors/edit" element={<EditDoctor />} />

        {/* Receptionists routes */}
        <Route path="/admin/receptionists" element={<Receptionists />} />
        <Route path="/admin/receptionists/new" element={<AddReceptionists />} />
        <Route path="/admin/receptionists/:id/edit" element={<EditReceptionist />} />

        {/* Patients routes */}
<<<<<<< HEAD
        <Route path="/admin/patients" element={<Patients />} />
        <Route path="/admin/patients/new" element={<AddPatient />} />
        <Route path="/admin/patients/:id/edit" element={<EditPatient />} />

        {/* Receptionist routes */}
        <Route path="/reception/patients" element={<Patients />} />
        <Route path="/reception/patients/new" element={<AddPatient />} />
        <Route path="/reception/patients/:id/edit" element={<EditPatient />} />
        <Route path="/reception/appointments" element={<Calendar />} />
        <Route path="/reception/appointments/new" element={<AddAppointment />} />
=======
        <Route path="/recep/patients" element={<Patients />} />
        <Route path="/recep/patients/new" element={<AddPatient />} />
        <Route path="/recep/patients/:id/edit" element={<EditPatient />} />
>>>>>>> update2
      </Route>
    </Routes>
  );
}

export default App;
