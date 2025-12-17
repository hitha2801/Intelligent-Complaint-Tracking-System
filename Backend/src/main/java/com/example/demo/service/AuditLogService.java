package com.example.demo.service;

import com.example.demo.model.AuditLog;

import java.util.List;

public interface AuditLogService {

    void logStatusChange(Long complaintId, String oldStatus, String newStatus);
    List<AuditLog> getLogsForComplaint(Long complaintId);
}
