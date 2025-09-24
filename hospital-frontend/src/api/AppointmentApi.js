import axios from 'axios';

const APPOINTMENT_API_URL = 'http://localhost:8080/api/appointments';

export const getAppointments = async () =>{
    const response = await axios.get(APPOINTMENT_API_URL);
    return response.data;
};

export const addAppointment = async (appointment) => {
    const response = await axios.post(APPOINTMENT_API_URL, appointment, {
        headers: { "Content-Type": "application/json" },
    });
    return response.data;
};
