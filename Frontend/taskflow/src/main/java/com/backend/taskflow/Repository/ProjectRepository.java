package com.backend.taskflow.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.taskflow.Entity.Project;

public interface ProjectRepository extends JpaRepository <Project, Long> {
    
}
