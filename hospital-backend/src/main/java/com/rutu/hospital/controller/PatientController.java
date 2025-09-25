package com.rutu.hospital.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.rutu.hospital.dto.PatientDto;
import com.rutu.hospital.entity.Patient;
import com.rutu.hospital.service.PatientService;

@RestController
@RequestMapping("api/patients")
@CrossOrigin(origins = "http://localhost:5173")
public class PatientController {

	@Autowired
	private PatientService patientService;

	public PatientController(PatientService patientService) {
		super();
		this.patientService = patientService;
	}
	
	@GetMapping
	public Iterable<PatientDto> getAllPatients(){
		return patientService.getAllPatients();
	}
	
	@PostMapping
	public PatientDto addPatient(@RequestBody Patient patient) {
		return patientService.addPatient(patient);
	}
	
	@GetMapping("/{patientId}")
	public PatientDto getPatient( @PathVariable("patientId") Integer patientId) {
		PatientDto dto = patientService.getPatient( patientId);
		return dto;
	}
	
	
	
}
