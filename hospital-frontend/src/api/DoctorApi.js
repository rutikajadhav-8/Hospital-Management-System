import axios from 'axios';

const DOCTOR_API_URL = 'http://localhost:8080/api/doctors';

export const getDoctors = async () =>{
    const response = await axios.get(DOCTOR_API_URL);
    return response.data;
};

export const addDoctor = async (doctor) => {
    const response = await axios.post(DOCTOR_API_URL, doctor, {
        headers: { "Content-Type": "application/json" },
    });
    return response.data;
};
