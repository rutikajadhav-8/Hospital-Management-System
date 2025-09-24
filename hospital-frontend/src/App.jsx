import { Route, Routes } from "react-router-dom"
import HomePage from "./components/HomePage"
import About from "./components/About"
import DoctorsPage from "./pages/DoctorsPage"
import PatientsPage from "./pages/PatientsPage"
import AppointmentsPage from "./pages/AppointmentsPage"
import AddDoctor from "./pages/AddDoctor"
import BookAppointment from "./pages/BookAppointment"

function App() {
 

  return (
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/doctors" element={<DoctorsPage/>}/>
      <Route path="/patients" element={<PatientsPage/>}/>
      <Route path="/appointments" element={<AppointmentsPage/>}/>
      <Route path="/addDoctor" element={<AddDoctor/>}/>
      <Route path="/appointments/book" element ={<BookAppointment/>}/>
    </Routes>
  )
}

export default App
