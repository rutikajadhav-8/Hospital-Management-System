import { useEffect, useState } from "react";
import {getPatients} from '../api/PatientApi';
import { useNavigate } from "react-router-dom";

export default function PatientsPage(){

    const [patients, setPatients] = useState([]);

    const navigate = useNavigate();

    // useEffect(() => {
    //    getPatients().then((response) => 
    //         setPatients(response.data));
    // }, []);

    useEffect(() => {
    const fetchPatients = async () => {
        const data = await getPatients();
        setPatients(data);
    };
    fetchPatients();
    }, []);

    return (
        <div>
             <div className="mx-5 py-4">
                <button  onClick={() => navigate("/")}
                 className="border rounded-2xl shadow px-4 py-2 mb-4 bg-green-300 ">Back</button>
            </div>

        <div className="flex flex-col min-h-screen items-center justify-center ">

            <div className="border rounded-2xl shadow px-8 py-8 w-full max-w-4xl">
            <h1 className="text-3xl text-center mb-6 underline">Patient List</h1>
            <table className="table-auto border-collapse border border-gray-300 w-full">
                <thead>
                    <tr>
                        <th className="border rounded-xl px-4 py-2 ">Id</th>
                        <th className="border rounded-xl px-4 py-2 ">Name</th>
                        <th className="border rounded-xl  px-4 py-2 ">Age</th>
                        <th className="border rounded-xl  px-4 py-2 ">Gender</th>
                        <th className="border rounded-xl  px-4 py-2 ">Disease</th>
                    </tr>
                </thead>

                <tbody>

                    {Array.isArray(patients) && patients.length > 0 ? (
                    patients.map((p) => (
                        <tr key={p.patientId}>
                            <td className="border rounded-xl  px-4 py-2 ">{p.patientId}</td>
                            <td className="border rounded-xl  px-4 py-2 ">{p.patientName}</td>
                            <td className="border rounded-xl  px-4 py-2 ">{p.age}</td>
                            <td className="border rounded-xl  px-4 py-2 ">{p.gender}</td>
                            <td className="border rounded-xl  px-4 py-2 ">{p.disease}</td>
                        </tr>
                    ))
                ): (
                    <tr>
                        <td colSpan="5" className="border rounded-xl  px-4 py-2 ">
                            No patients found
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