package com.rutu.hospital.repository;

import com.rutu.hospital.entity.Doctor;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface DoctorRepository extends JpaRepository<Doctor, Integer> {
	
	Optional<Doctor> findByDoctorName(String doctorName);

}
