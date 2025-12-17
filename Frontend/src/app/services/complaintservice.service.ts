import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class ComplaintserviceService {

  private baseUrl = 'http://localhost:8084/api/complaints';

  constructor(private http: HttpClient) {}

  // USER: create complaint
  createComplaint(userId: number, categoryId: number, description: string): Observable<any> {
    const body = { userId, categoryId, description };
    return this.http.post(this.baseUrl, body);
  }

  // USER: list own complaints
  getComplaintsByUser(userId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/user/${userId}`);
  }

  // AGENT: list assigned complaints
  getComplaintsByAgent(agentId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/agent/${agentId}`);
  }

  // AGENT: update status
  updateStatus(complaintId: number, status: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/${complaintId}/status`, { status });
  }

  // ADMIN: assign complaint to agent
  assignAgent(complaintId: number, agentId: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/${complaintId}/assign?agentId=${agentId}`, {});
  }

  // ADMIN (optional): list all complaints (you need a backend endpoint for this)
  getAllComplaints(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl); // needs GET /api/complaints in backend
  }
}
