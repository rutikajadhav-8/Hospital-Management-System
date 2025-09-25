package com.rutu.hospital.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.rutu.hospital.service.AppointmentService;
import com.rutu.hospital.dto.AppointmentDto ;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "http://localhost:5173")
public class AppointmentController {

	@Autowired
	private AppointmentService appointmentService;

	public AppointmentController(AppointmentService appointmentService) {
		super();
		this.appointmentService = appointmentService;
	}
	
	@GetMapping
	public Iterable<AppointmentDto> getAllAppointments(){
		return appointmentService.getAllAppointments();
	}
	
	@PostMapping
	public AppointmentDto addAppointment( @RequestBody AppointmentDto appointmentdto) {
		return appointmentService.addAppointment(appointmentdto);
	}
	
	@GetMapping("/{appointmentId}")
	public AppointmentDto getAppointment(@PathVariable("appointmentId") Integer AppointmentId) {
		return appointmentService.getAppointment(AppointmentId);
	}
	
}
