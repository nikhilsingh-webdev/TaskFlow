package com.backend.taskflow.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.taskflow.Entity.Task;

public interface TaskRepository extends JpaRepository<Task, Long>{
 
    List<Task> findAllByOrderByWorkDateDescIdDesc();

   List<Task> findByAssigneeEmailOrderByWorkDateDescIdDesc(String email);
}
