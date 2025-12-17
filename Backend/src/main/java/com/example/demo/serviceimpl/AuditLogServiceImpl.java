package com.example.demo.serviceimpl;

import com.example.demo.model.AuditLog;
import com.example.demo.model.Complaint;
import com.example.demo.repository.AuditLogRepository;
import com.example.demo.repository.ComplaintRepository;
import com.example.demo.service.AuditLogService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AuditLogServiceImpl implements AuditLogService {

    private final AuditLogRepository auditLogRepository;
    private final ComplaintRepository complaintRepository;

    public AuditLogServiceImpl(AuditLogRepository auditLogRepository,
                               ComplaintRepository complaintRepository) {
        this.auditLogRepository = auditLogRepository;
        this.complaintRepository = complaintRepository;
    }
    public void logStatusChange(Long complaintId, String oldStatus, String newStatus) {
        AuditLog log = new AuditLog(complaintId, oldStatus, newStatus);
        auditLogRepository.save(log);
    }


    @Override
    public List<AuditLog> getLogsForComplaint(Long complaintId) {
        return auditLogRepository.findByComplaintId(complaintId);
    }
}
