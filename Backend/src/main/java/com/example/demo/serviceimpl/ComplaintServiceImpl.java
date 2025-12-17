package com.example.demo.serviceimpl;

import com.example.demo.model.AuditLog;
import com.example.demo.model.Category;
import com.example.demo.model.Complaint;
import com.example.demo.model.User;
import com.example.demo.repository.AuditLogRepository;
import com.example.demo.repository.CategoryRepository;
import com.example.demo.repository.ComplaintRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.ComplaintService;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ComplaintServiceImpl implements ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final AuditLogRepository auditLogRepository;

    public ComplaintServiceImpl(
            ComplaintRepository complaintRepository,
            UserRepository userRepository,
            CategoryRepository categoryRepository,
            AuditLogRepository auditLogRepository
    ) {
        this.complaintRepository = complaintRepository;
        this.userRepository = userRepository;
        this.categoryRepository = categoryRepository;
        this.auditLogRepository = auditLogRepository;
    }

    // ✅ CREATE COMPLAINT (Priority + SLA FIXED)
    @Override
    public Complaint createComplaint(
            Long userId,
            Long categoryId,
            String description,
            String priority
    ) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        Complaint complaint = new Complaint();
        complaint.setUser(user);
        complaint.setCategory(category);
        complaint.setDescription(description);

        // ✅ FIX: Use selected priority (NOT default)
        complaint.setPriority(priority);

        complaint.setStatus("CREATED");
        complaint.setCreatedAt(LocalDateTime.now());

        // ✅ SLA DEADLINE AUTO-CALCULATION
        if (category.getDefaultSlaHours() != null) {
            complaint.setDeadline(
                    complaint.getCreatedAt()
                            .plusHours(category.getDefaultSlaHours())
            );
        }

        Complaint savedComplaint = complaintRepository.save(complaint);

        // ✅ INITIAL STATUS HISTORY ENTRY
        auditLogRepository.save(
                new AuditLog(
                        savedComplaint.getId(),
                        null,
                        "CREATED"
                )
        );

        return savedComplaint;
    }

    // ✅ ASSIGN AGENT (ADMIN)
    @Override
    public Complaint assignAgent(Long complaintId, Long agentId) {
        Complaint complaint = getById(complaintId);

        User agent = userRepository.findById(agentId)
                .orElseThrow(() -> new RuntimeException("Agent not found"));

        String oldStatus = complaint.getStatus();

        complaint.setAssignedAgent(agent);
        complaint.setStatus("IN_PROGRESS");

        Complaint updated = complaintRepository.save(complaint);

        // ✅ LOG STATUS CHANGE
        auditLogRepository.save(
                new AuditLog(
                        complaintId,
                        oldStatus,
                        "IN_PROGRESS"
                )
        );

        return updated;
    }

    // ✅ UPDATE STATUS (AGENT)
    @Override
    public Complaint updateStatus(Long complaintId, String newStatus) {
        Complaint complaint = getById(complaintId);

        if ("RESOLVED".equalsIgnoreCase(complaint.getStatus())) {
            throw new RuntimeException("Complaint already resolved");
        }

        String oldStatus = complaint.getStatus();
        complaint.setStatus(newStatus);

        Complaint updated = complaintRepository.save(complaint);

        // ✅ STATUS HISTORY LOG
        auditLogRepository.save(
                new AuditLog(
                        complaintId,
                        oldStatus,
                        newStatus
                )
        );

        return updated;
    }

    // ✅ GET COMPLAINTS BY USER
    @Override
    public List<Complaint> getByUser(Long userId) {
        return complaintRepository.findByUserId(userId);
    }

    // ✅ GET COMPLAINTS BY AGENT
    @Override
    public List<Complaint> getByAgent(Long agentId) {
        return complaintRepository.findByAssignedAgentId(agentId);
    }

    // ✅ GET BY ID
    @Override
    public Complaint getById(Long id) {
        return complaintRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Complaint not found"));
    }

    // ✅ GET ALL COMPLAINTS (ADMIN)
    @Override
    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAll();
    }
}
