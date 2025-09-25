package com.rutu.hospital.service;

import com.rutu.hospital.repository.*;
import com.rutu.hospital.entity.Appointment ;
import com.rutu.hospital.entity.Doctor;
import com.rutu.hospital.entity.Patient ;
import java.util.stream.Collectors ;
import com.rutu.hospital.dto.AppointmentDto ;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AppointmentService {
	
	@Autowired
	private AppointmentRepository appointmentRepository;
	
	@Autowired
	private PatientRepository patientRepository;
	
	@Autowired
	private DoctorRepository doctorRepository;
	
	public AppointmentService(AppointmentRepository appointmentRepository, PatientRepository patientRepository,
			DoctorRepository doctorRepository) {
		super();
		this.appointmentRepository = appointmentRepository;
		this.patientRepository = patientRepository;
		this.doctorRepository = doctorRepository;
	}

	public Iterable<AppointmentDto> getAllAppointments(){
		return appointmentRepository.findAll().stream().map(a -> new AppointmentDto(
				a.getAppointmentId(),
				a.getDate(),
				a.getPatient().getPatientName(),
				a.getPatient().getAge(),
				a.getPatient().getGender(),
				a.getPatient().getDisease(),
				a.getDoctor().getDoctorName()
				)).collect(Collectors.toList());
	}
	
	public AppointmentDto addAppointment(AppointmentDto appointmentdto) {
		
		//add patient
		Patient patient= new Patient();
		patient.setPatientName(appointmentdto.getPatientName());
		patient.setAge(appointmentdto.getAge());
		patient.setGender(appointmentdto.getGender());
		patient.setDisease(appointmentdto.getDisease());
		Patient savedPatient = patientRepository.save(patient);
		
		Doctor doctor = doctorRepository.findByDoctorName(appointmentdto.getDoctorName()).orElseThrow(null);
		
		//create new appointment
		
		Appointment appointment = new Appointment();
		appointment.setDate(appointmentdto.getDate());
		appointment.setPatient(savedPatient);
		appointment.setDoctor(doctor);
		Appointment saved = appointmentRepository.save(appointment);
		
		return new AppointmentDto(
				saved.getAppointmentId(),
				saved.getDate(),
				saved.getPatient().getPatientName(),
				saved.getPatient().getAge(),
				saved.getPatient().getGender(),
				saved.getPatient().getDisease(),
				saved.getDoctor().getDoctorName()
				);
		
	}
	
	public AppointmentDto getAppointment(Integer appointment_id) {
		return appointmentRepository.findById(appointment_id).map(a -> new AppointmentDto(
				a.getAppointmentId(),
				a.getDate(),
				a.getPatient().getPatientName(),
				a.getPatient().getAge(),
				a.getPatient().getGender(),
				a.getPatient().getDisease(),
				a.getDoctor().getDoctorName()
				)).orElseThrow(null);
	}

}
