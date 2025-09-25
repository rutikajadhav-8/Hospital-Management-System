package com.rutu.hospital.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.rutu.hospital.entity.Patient;

public interface PatientRepository extends JpaRepository<Patient, Integer> {

}
