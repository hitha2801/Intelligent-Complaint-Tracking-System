import { Component, OnInit } from '@angular/core';
import { UserserviceService } from '../../services/userservice.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-file-complaint',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './file-complaint.component.html',
  styleUrls: ['./file-complaint.component.css']
})

export class FileComplaintComponent implements OnInit {

  categories: any[] = [];
  priorities: string[] = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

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
    const uid = localStorage.getItem('userId');
    if (!uid) {
      this.router.navigate(['/login']);
      return;
    }

    this.complaint.userId = uid;
    this.loadCategories();
  }

  loadCategories() {
    this.userService.getAllCategories().subscribe({
      next: (res) => {
        console.log('✅ Categories received:', res);
        this.categories = res;
      },
      error: (err) => {
        console.error('❌ Error loading categories', err);
      }
    });
  }

  submitComplaint() {
    if (!this.complaint.categoryId || !this.complaint.priority || !this.complaint.description) {
      alert('Please fill all fields');
      return;
    }

    this.userService.fileComplaint(this.complaint).subscribe({
      next: () => {
        alert('Complaint submitted successfully');
        this.router.navigate(['/user-dashboard']);
      },
      error: (err) => {
        console.error(err);
        alert('Failed to submit complaint');
      }
    });
  }
}
