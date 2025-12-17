package com.example.demo.controller;

import com.example.demo.model.Complaint;
import com.example.demo.service.ComplaintService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/api/complaints")
public class ComplaintController {

    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    // ================= USER =================

    @PostMapping
    public Complaint create(@RequestBody CreateComplaintRequest request) {
        return complaintService.createComplaint(
                request.getUserId(),
                request.getCategoryId(),
                request.getDescription(),
                request.getPriority() // ✅ PASS PRIORITY
        );
    }


    // GET COMPLAINTS BY USER
    @GetMapping("/user/{userId}")
    public List<Complaint> getByUser(@PathVariable Long userId) {
        return complaintService.getByUser(userId);
    }

    // ================= ADMIN =================

    // GET ALL COMPLAINTS
    @GetMapping
    public List<Complaint> getAllComplaints() {
        return complaintService.getAllComplaints();
    }

    // ASSIGN AGENT
    @PostMapping("/{id}/assign")
    public Complaint assignAgent(
            @PathVariable Long id,
            @RequestParam Long agentId
    ) {
        return complaintService.assignAgent(id, agentId);
    }

    // ================= AGENT =================

    // GET COMPLAINTS BY AGENT
    @GetMapping("/agent/{agentId}")
    public List<Complaint> getByAgent(@PathVariable Long agentId) {
        return complaintService.getByAgent(agentId);
    }

    @PostMapping("/{id}/status")
    public Complaint updateStatus(@PathVariable Long id,
            @RequestBody UpdateStatusRequest request) {
return complaintService.updateStatus(id, request.getStatus());
}


    // ================= DTOs =================

    public static class CreateComplaintRequest {
        private Long userId;
        private Long categoryId;
        private String description;
        private String priority; // ✅ ADD THIS

        public Long getUserId() { return userId; }
        public void setUserId(Long userId) { this.userId = userId; }

        public Long getCategoryId() { return categoryId; }
        public void setCategoryId(Long categoryId) { this.categoryId = categoryId; }

        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }

        public String getPriority() { return priority; }
        public void setPriority(String priority) { this.priority = priority; }
    }


    public static class UpdateStatusRequest {
        private String status;

        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
    }
}
