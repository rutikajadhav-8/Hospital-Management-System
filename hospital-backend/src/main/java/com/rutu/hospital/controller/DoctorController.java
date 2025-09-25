package com.rutu.hospital.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.rutu.hospital.dto.DoctorDto;
import com.rutu.hospital.entity.Doctor;
import com.rutu.hospital.service.DoctorService;

@RestController
@RequestMapping("/api/doctors")
@CrossOrigin(origins = "http://localhost:5173")
public class DoctorController {

	@Autowired
	private DoctorService doctorService;

	public DoctorController(DoctorService doctorService) {
		super();
		this.doctorService = doctorService;
	}
	
	@GetMapping
	public Iterable<DoctorDto> getAllDoctors(){
		return doctorService.getAllDoctors();
	}
	
	@PostMapping
	public DoctorDto addDoctor(@RequestBody Doctor doctor) {
		return doctorService.addDoctor(doctor);
	}
	
	@GetMapping("/{doctorId}")
	public DoctorDto getDoctor(@PathVariable("doctorId") Integer doctorId) {
		return doctorService.getDoctor(doctorId);
	}
}
