import { useState } from "react";
import { addDoctor } from "../api/DoctorApi";
import { useNavigate } from "react-router-dom";

export default function AddDoctor(){

    const [name, setName] = useState('');
    const [specialization, setSpecialization] = useState('');
    const [experience, setExperience] =useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        await addDoctor({doctorName:name, specialization, experience:Number(experience)});
        alert("Doctor Added Successfully!");
        navigate("/doctors");

    }

    return (
          
        <div className="flex min-h-screen items-center justify-center"> 
    
        <form className="flex flex-col items-center border rounded-2xl shadow px-8 py-8 " onSubmit={handleSubmit}>

            <h1 className="text-3xl text-center mb-6 underline">Add Doctor</h1>

            <div className="flex items-center mb-4 ">
            <label className="text-xl w-40 ">Doctor Name:</label>
            <input
               className="border-2 rounded-xl bg-gray-100 w-64 px-4 py-2 "
               type="text"
               placeholder="Enter Doctor Name"
               value={name}
               onChange={e => setName(e.target.value)}

            />
            </div>

            <div className="flex items-center mb-4 ">
            <label className="text-xl w-40 ">Specialization:</label>
            <input
               className="border-2 rounded-xl bg-gray-100 w-64 px-4 py-2"
               type="text"
               placeholder="Enter specialization"
               value={specialization}
               onChange={e => setSpecialization(e.target.value)}

            />
            </div>

            <div className="flex items-center mb-4 ">
            <label className="text-xl w-40 ">Experience:</label>
            <input
               className="border-2 rounded-xl bg-gray-100 w-64 px-8 py-2 "
               type="number"
               placeholder="Enter Experience"
               value={experience}
               onChange={e => setExperience(e.target.value)}

            />
            </div>
            <button type="submit" className="border-2 rounded-xl  w-64 py-2 px-8 bg-green-200 mb-4">Submit</button>
        </form>
     </div>
  
  
    );
}