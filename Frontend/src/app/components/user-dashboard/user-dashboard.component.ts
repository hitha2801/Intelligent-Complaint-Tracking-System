import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserserviceService } from '../../services/userservice.service';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css'],
  standalone:false
})
export class UserDashboardComponent implements OnInit {

  userName: string = '';
  userId: string | null = null;

  complaints: any[] = [];
  categories: any[] = [];
   auditLogs: any[] = [];
showHistoryModal = false;

  // ✅ CORRECT place for union type
  activeSection: 'view' | 'file' = 'view';

  priorityList: string[] = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

  complaint = {
    userId: '',
    categoryId: '',
    priority: '',
    description: ''
  };

  constructor(
    private userService: UserserviceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.userId = localStorage.getItem('userId');
    this.userName = localStorage.getItem('userName') || 'User';

    if (!this.userId) {
      this.router.navigate(['/login']);
      return;
    }

    this.complaint.userId = this.userId;
    this.loadCategories();
    this.loadComplaints();
  }

  // ✅ No types inside method body
  showSection(section: 'view' | 'file') {
    this.activeSection = section;
  }

  loadComplaints() {
    this.userService.getComplaintsByUser(this.userId!).subscribe(
      (res: any[]) => {
        this.complaints = res;
      },
      (err: any) => {
        console.error(err);
      }
    );
  }

  loadCategories() {
    this.userService.getAllCategories().subscribe(
      (res: any[]) => {
        this.categories = res;
      },
      (err: any) => {
        console.error(err);
      }
    );
  }

  submitComplaint() {
    if (
      !this.complaint.categoryId ||
      !this.complaint.priority ||
      !this.complaint.description
    ) {
      alert('Please fill all fields!');
      return;
    }

    this.userService.fileComplaint(this.complaint).subscribe(
      () => {
        alert('Complaint submitted successfully!');
        this.loadComplaints();
        this.activeSection = 'view'; // ✅ assignment only
      },
      (err: any) => {
        console.error(err);
      }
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
    this.router.navigate(['/']);
  }
}
