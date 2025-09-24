import { useState } from "react";
import { addAppointment } from "../api/AppointmentApi";
import { useNavigate } from "react-router-dom";

export default function BookAppointment(){

    const [date, setDate] = useState('');
    const [patientName, setPatientName] = useState('');
    const [age, setAge] = useState('');
    const [gender, setGender] = useState('');
    const [disease, setDisease] = useState('');
    const [doctorName, setDoctorName] =useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        await addAppointment({ 
             date,
             patientName,
             age:Number(age), 
             gender, 
             disease, 
             doctorName
        });
        alert("Appointment Added Successfully!");
        navigate("/appointments");

    }

    return (
          
        <div className="flex min-h-screen items-center justify-center"> 
    
        <form className="flex flex-col items-center border rounded-2xl shadow px-8 py-8 " onSubmit={handleSubmit}>

            <h1 className="text-3xl text-center mb-6 underline">Add Appointment</h1>

            <div className="flex items-center mb-4 ">
            <label className="text-xl w-40 ">Date :</label>
            <input
               className="border-2 rounded-xl bg-gray-100 w-64 px-4 py-2 "
               type="date"
               placeholder="date"
               value={date}
               onChange={e => setDate(e.target.value)}

            />
            </div>

            <div className="flex items-center mb-4 ">
            <label className="text-xl w-40 ">Patient Name:</label>
            <input
               className="border-2 rounded-xl bg-gray-100 w-64 px-4 py-2"
               type="text"
               placeholder="Enter Patient Name"
               value={patientName}
               onChange={e => setPatientName(e.target.value)}

            />
            </div>

             <div className="flex items-center mb-4 ">
            <label className="text-xl w-40 ">Patient Age:</label>
            <input
               className="border-2 rounded-xl bg-gray-100 w-64 px-4 py-2"
               type="number"
               placeholder="Enter age"
               value={age}
               onChange={e => setAge(e.target.value)}

            />
            </div>

             <div className="flex items-center mb-4 ">
            <label className="text-xl w-40 ">Patient Gender:</label>
            <input
               className="border-2 rounded-xl bg-gray-100 w-64 px-4 py-2"
               type="text"
               placeholder="Enter Patient Gender"
               value={gender}
               onChange={e => setGender(e.target.value)}

            />
            </div>

             <div className="flex items-center mb-4 ">
            <label className="text-xl w-40 ">Patient Disease:</label>
            <input
               className="border-2 rounded-xl bg-gray-100 w-64 px-4 py-2"
               type="text"
               placeholder="Enter Patient Disease"
               value={disease}
               onChange={e => setDisease(e.target.value)}

            />
            </div>

            <div className="flex items-center mb-4 ">
            <label className="text-xl w-40 ">Doctor Name:</label>
            <input
               className="border-2 rounded-xl bg-gray-100 w-64 px-8 py-2 "
               type="text"
               placeholder="Enter Doctor Name"
               value={doctorName}
               onChange={e => setDoctorName(e.target.value)}

            />
            </div>

            <button type="submit" className="border-2 rounded-xl  w-64 py-2 px-8 bg-green-200 mb-4">Submit</button>
        </form>
     </div>
  
  
    );

}