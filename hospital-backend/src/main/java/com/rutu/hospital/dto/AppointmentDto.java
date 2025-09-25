package com.rutu.hospital.dto;

import java.time.LocalDate;

public class AppointmentDto {

	private Integer appointmentId;
	private LocalDate date;
	private String patientName;
	private int age;
	private String gender;
	private String disease;
	private String doctorName;

	public AppointmentDto() {
	}

	public AppointmentDto(Integer appointmentId, LocalDate date, String patientName, int age, String gender,
			String disease, String doctorName) {
		super();
		this.appointmentId = appointmentId;
		this.date = date;
		this.patientName = patientName;
		this.age = age;
		this.gender = gender;
		this.disease = disease;
		this.doctorName = doctorName;
	}

	public Integer getAppointmentId() {
		return appointmentId;
	}

	public void setAppointmentId(Integer appointmentId) {
		this.appointmentId = appointmentId;
	}

	public LocalDate getDate() {
		return date;
	}

	public void setDate(LocalDate date) {
		this.date = date;
	}

	public String getPatientName() {
		return patientName;
	}

	public void setPatientName(String patientName) {
		this.patientName = patientName;
	}

	public int getAge() {
		return age;
	}

	public void setAge(int age) {
		this.age = age;
	}

	public String getGender() {
		return gender;
	}

	public void setGender(String gender) {
		this.gender = gender;
	}

	public String getDisease() {
		return disease;
	}

	public void setDisease(String disease) {
		this.disease = disease;
	}

	public String getDoctorName() {
		return doctorName;
	}

	public void setDoctorName(String doctorName) {
		this.doctorName = doctorName;
	}
}
