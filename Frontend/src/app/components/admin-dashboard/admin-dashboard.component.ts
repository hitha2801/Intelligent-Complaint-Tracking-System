import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserserviceService } from '../../services/userservice.service';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css'],
  standalone: false
})


export class AdminDashboardComponent implements OnInit {
totalComplaints = 0;
openCount = 0;
inProgressCount = 0;
resolvedCount = 0;

  userName: string = '';
  complaints: any[] = [];
  agents: any[] = [];
  auditLogs: any[] = [];
showHistoryModal = false;


  // stores selected agent per complaint
  selectedAgent: { [key: number]: number } = {};

  constructor(
    private userService: UserserviceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.userName = localStorage.getItem('userName') || 'Admin';
    this.loadComplaints();
    this.loadAgents();
  }

  loadComplaints() {
  this.userService.getAllComplaints().subscribe({
    next: (res: any[]) => {
      this.complaints = res;

      this.totalComplaints = res.length;
      this.openCount = res.filter(c => c.status === 'CREATED').length;
      this.inProgressCount = res.filter(c => c.status === 'IN_PROGRESS').length;
      this.resolvedCount = res.filter(c => c.status === 'RESOLVED').length;
    },
    error: err => console.error(err)
  });
}


  loadAgents() {
    this.userService.getAgents().subscribe(
      (res: any[]) => this.agents = res,
      err => console.error(err)
    );
  }

  assignAgent(complaintId: number) {
    const agentId = this.selectedAgent[complaintId];

    if (!agentId) {
      alert('Please select an agent');
      return;
    }

    this.userService.assignComplaint(complaintId, agentId).subscribe(
      () => {
        alert('Agent assigned successfully');
        this.loadComplaints();
      },
      err => console.error(err)
    );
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
  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
