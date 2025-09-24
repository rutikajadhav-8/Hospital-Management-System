import axios from 'axios';

const PATIENT_API_URL = 'http://localhost:8080/api/patients';

export const getPatients = async () =>{
    const response = await axios.get(PATIENT_API_URL);
    return response.data;
};

export const addPatient = async (patient) => {
    const response = await axios.post(PATIENT_API_URL, patient, {
        headers: { "Content-Type": "application/json" },
    });
    return response.data;
};
