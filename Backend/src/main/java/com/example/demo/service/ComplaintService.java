package com.example.demo.service;

import com.example.demo.model.Complaint;

import java.util.List;

public interface ComplaintService {

    Complaint createComplaint(Long userId, Long categoryId, String description, String priority);
    Complaint assignAgent(Long complaintId, Long agentId);
    Complaint updateStatus(Long complaintId, String newStatus);
    List<Complaint> getByUser(Long userId);
    List<Complaint> getByAgent(Long agentId);
    Complaint getById(Long id);
    List<Complaint> getAllComplaints();
}
