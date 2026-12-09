package com.backend.taskflow.Entity;

import java.text.DateFormat;
import java.time.LocalDate;

import org.jspecify.annotations.NullMarked;

import io.micrometer.common.lang.Nullable;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity 
@Table (name = "projects")
@Getter 
@Setter 
@AllArgsConstructor 
@NoArgsConstructor 
public class Project {
    
    @Id 
    @GeneratedValue (strategy = GenerationType.IDENTITY)

    private Long id;

    @NotBlank (message = "Proect name is must required") @Column (nullable = false)
    private String project_name;

    @Column (nullable = false)
    private String client_name;

    @Column (nullable = false)
    private LocalDate date;

    @Column(name = "description", columnDefinition = "TEXT")
    private String desc;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "company_id")
    private Company company;

}
