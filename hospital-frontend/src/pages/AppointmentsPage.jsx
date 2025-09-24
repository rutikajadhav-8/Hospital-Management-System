
import { useEffect, useState } from "react";
import {getAppointments} from '../api/AppointmentApi';
import { useNavigate } from "react-router-dom";

export default function PatientsPage(){

    const [appointments, setAppointments] = useState([]);

    const navigate = useNavigate();

    // useEffect(() => {
    //    getPatients().then((response) => 
    //         setPatients(response.data));
    // }, []);

    useEffect(() => {
    const fetchAppointments = async () => {
        const data = await getAppointments();
        setAppointments(data);
    };
    fetchAppointments();
    }, []);

    return (
        <div>
            <div className="mx-5 py-4">
                <button  onClick={() => navigate("/")}
                 className="border rounded-2xl shadow px-4 py-2 mb-4 bg-green-300 ">Back</button>
            </div>
       
        <div className="flex flex-col min-h-screen items-center justify-center ">

            <div className="border rounded-2xl shadow px-8 py-8 w-full max-w-4xl">
            <h1 className="text-3xl text-center mb-6 underline">Appointment List</h1>
            <table className="table-auto border-collapse border border-gray-300 w-full">
                <thead>
                    <tr>
                        <th className="border rounded-xl px-4 py-2 ">Id</th>
                        <th className="border rounded-xl px-4 py-2 ">Date</th>
                        <th className="border rounded-xl  px-4 py-2 ">Patient Name</th>
                        <th className="border rounded-xl  px-4 py-2 ">Patient Age</th>
                        <th className="border rounded-xl  px-4 py-2 ">Patient Gender</th>
                        <th className="border rounded-xl  px-4 py-2 ">Patient Disease</th>
                        <th className="border rounded-xl  px-4 py-2 ">Doctor Name</th>
                    </tr>
                </thead>

                <tbody>

                    {Array.isArray(appointments) && appointments.length > 0 ? (
                    appointments.map((a) => (
                        <tr key={a.appointmentId}>
                            <td className="border rounded-xl  px-4 py-2 ">{a.appointmentId}</td>
                            <td className="border rounded-xl  px-4 py-2 ">{a.date}</td>
                            <td className="border rounded-xl  px-4 py-2 ">{a.patientName}</td>
                             <td className="border rounded-xl  px-4 py-2 ">{a.age}</td>
                              <td className="border rounded-xl  px-4 py-2 ">{a.gender}</td>
                               <td className="border rounded-xl  px-4 py-2 ">{a.disease}</td>
                            <td className="border rounded-xl  px-4 py-2 ">{a.doctorName}</td>
                        </tr>
                    ))
                ): (
                    <tr>
                        <td colSpan="7" className="border rounded-xl  px-4 py-2 ">
                            No appointment found
                        </td>
                    </tr>

                )}
                </tbody>
            </table>
            </div>
        </div>
      </div>
    );
}