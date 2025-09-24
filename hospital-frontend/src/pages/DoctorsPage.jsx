import { useEffect, useState } from "react";
import {getDoctors} from '../api/DoctorApi';
import {  useNavigate } from "react-router-dom";

export default function DoctorsPage(){

    const [doctors, setDoctors] = useState([]);

    // useEffect(() => {
    //    getPatients().then((response) => 
    //         setPatients(response.data));
    // }, []);

    useEffect(() => {
    const fetchDoctors = async () => {
        const data = await getDoctors();
        setDoctors(data);
    };
    fetchDoctors();
    }, []);

    const navigate = useNavigate();

    return (
        <div>
             <div className="mx-5 py-4">
                <button  onClick={() => navigate("/")}
                 className="border rounded-2xl shadow px-4 py-2 mb-4 bg-green-300 ">Back</button>
            </div>

        <div className="flex flex-col min-h-screen items-center justify-center ">

            <button onClick={() => navigate("/addDoctor")}
            className="border rounded-2xl shadow px-4 py-2 mb-4 bg-green-300 ">Add Doctor</button>

            <div className="border rounded-2xl shadow px-8 py-8 w-full max-w-4xl">
            <h1 className="text-3xl text-center mb-6 underline">Doctor List</h1>
            <table className="table-auto border-collapse border border-gray-300 w-full">
                <thead>
                    <tr>
                        <th className="border rounded-xl px-4 py-2 ">Id</th>
                        <th className="border rounded-xl px-4 py-2 ">Name</th>
                        <th className="border rounded-xl  px-4 py-2 ">Specialization</th>
                        <th className="border rounded-xl  px-4 py-2 ">Experience</th>
                    </tr>
                </thead>

                <tbody>

                    {Array.isArray(doctors) && doctors.length > 0 ? (
                    doctors.map((d) => (
                        <tr key={d.doctorId}>
                            <td className="border rounded-xl  px-4 py-2 ">{d.doctorId}</td>
                            <td className="border rounded-xl  px-4 py-2 ">{d.doctorName}</td>
                            <td className="border rounded-xl  px-4 py-2 ">{d.specialization}</td>
                            <td className="border rounded-xl  px-4 py-2 ">{d.experience}</td>
                        </tr>
                    ))
                ): (
                    <tr>
                        <td colSpan="4" className="border rounded-xl  px-4 py-2 ">
                            No Docors found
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