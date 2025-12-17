import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserserviceService } from '../../services/userservice.service';

@Component({
  selector: 'app-agent-dashboard',
  templateUrl: './agent-dashboard.component.html',
  styleUrls: ['./agent-dashboard.component.css'],
  standalone: false
})
export class AgentDashboardComponent implements OnInit {

  agentId!: number;
  userName: string = 'Agent';
  complaints: any[] = [];
  auditLogs: any[] = [];   // ✅ REQUIRED
  selectedComplaintId: number | null = null;
showHistoryModal = false;
  constructor(
    private userService: UserserviceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = localStorage.getItem('userId');

    if (!id) {
      this.router.navigate(['/login']);
      return;
    }

    this.agentId = Number(id);
    this.userName = localStorage.getItem('userName') || 'Agent';

    this.loadComplaints();
  }

  loadComplaints(): void {
    this.userService.getComplaintsByAgent(this.agentId).subscribe({
      next: (res: any[]) => {
        this.complaints = res;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  // ✅ STATUS UPDATE (FIXED)
  updateStatus(complaintId: number, status: string): void {
    this.userService.updateComplaintStatus(complaintId, status).subscribe({
      next: () => {
        this.loadComplaints();     // 🔥 refresh UI
        this.auditLogs = [];       // clear history
      },
      error: (err) => {
        console.error(err);
        alert('Failed to update status');
      }
    });
  }


  viewAudit(complaintId: number) {
  this.userService.getAuditLogsByComplaint(complaintId).subscribe({
    next: (res: any[]) => {
      this.auditLogs = res;
      this.showHistoryModal = true;
    },
    error: err => console.error(err)
  });
}

closeHistory() {
  this.showHistoryModal = false;
  this.auditLogs = [];
}


  logout(): void {
    localStorage.clear();
    this.router.navigate(['/']);
  }
}
