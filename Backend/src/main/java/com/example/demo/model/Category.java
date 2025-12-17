package com.example.demo.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Entity
@Table(name = "categories")
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Category name (required)
    @NotBlank(message = "Category name cannot be empty")
    @Size(min = 3, max = 60, message = "Category name must be 3–60 characters")
    private String name;

   
    @Size(min = 5, max = 200, message = "Description must be 5–200 characters")
    @Column(length = 200)
    private String description;

    @Min(value = 1, message = "SLA hours must be at least 1")
    @Column(name = "default_sla_hours")
    private Integer defaultSlaHours;

    public Category() {
    }

    public Category(Long id, String name, String description, Integer defaultSlaHours) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.defaultSlaHours = defaultSlaHours;
    }


    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Integer getDefaultSlaHours() {
        return defaultSlaHours;
    }

    public void setDefaultSlaHours(Integer defaultSlaHours) {
        this.defaultSlaHours = defaultSlaHours;
    }
}
