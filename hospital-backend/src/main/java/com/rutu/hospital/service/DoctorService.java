package com.rutu.hospital.service;

import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.rutu.hospital.dto.DoctorDto;
import com.rutu.hospital.entity.Doctor;
import com.rutu.hospital.repository.DoctorRepository;

@Service
public class DoctorService {
	
	@Autowired
	private DoctorRepository doctorRepository;

	public DoctorService(DoctorRepository doctorRepository) {
		super();
		this.doctorRepository = doctorRepository;
	}

	public Iterable<DoctorDto> getAllDoctors(){
		return doctorRepository.findAll().stream().map(d -> new DoctorDto(
				d.getDoctorId(),
				d.getDoctorName(),
				d.getSpecialization(),
				d.getExperience()
				)).collect(Collectors.toList());
	}
	
	public DoctorDto addDoctor(Doctor doctor) {
		Doctor doc = doctorRepository.save(doctor);
				return new DoctorDto(
					doc.getDoctorId(),
					doc.getDoctorName(),
					doc.getSpecialization(),
					doc.getExperience()
				);
	}
	
	public DoctorDto getDoctor(Integer doctorId) {
		return doctorRepository.findById(doctorId).map(d -> new DoctorDto(
				d.getDoctorId(),
				d.getDoctorName(),
				d.getSpecialization(),
				d.getExperience()
				)).orElseThrow(null);
	}
}
