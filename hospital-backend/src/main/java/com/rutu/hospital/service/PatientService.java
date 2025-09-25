package com.rutu.hospital.service;

import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.rutu.hospital.dto.PatientDto;
import com.rutu.hospital.entity.Patient;
import com.rutu.hospital.repository.PatientRepository;

@Service
public class PatientService {
	
	@Autowired
	private PatientRepository patientRepository;

	public PatientService(PatientRepository patientRepository) {
		super();
		this.patientRepository = patientRepository;
	}
	
	public Iterable<PatientDto> getAllPatients(){
		return patientRepository.findAll().stream().map(p -> new PatientDto(
				p.getPatientId(),
				p.getPatientName(),
				p.getAge(),
				p.getGender(),
				p.getDisease()
				)).collect(Collectors.toList());
	}
	
	public PatientDto addPatient(Patient patient) {
		Patient dto = patientRepository.save(patient);
		return new PatientDto(
				dto.getPatientId(),
				dto.getPatientName(),
				dto.getAge(),
				dto.getGender(),
				dto.getDisease()
				);
	}
	
	public PatientDto getPatient(Integer patientId){
		return patientRepository.findById(patientId).map(p -> new PatientDto(
				p.getPatientId(),
				p.getPatientName(),
				p.getAge(),
				p.getGender(),
				p.getDisease()
				)).orElseThrow(null);
	}

}
