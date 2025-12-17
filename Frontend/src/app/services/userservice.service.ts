import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserserviceService {

  private BASE_URL = 'http://localhost:8084/api';

  constructor(private httpClient: HttpClient) {}

  // ================= AUTH =================

  registerUser(user: any): Observable<any> {
    return this.httpClient.post(
      `${this.BASE_URL}/auth/register`,
      user
    );
  }

  loginUser(loginObj: any): Observable<any> {
    return this.httpClient.post(
      `${this.BASE_URL}/auth/login`,
      loginObj
    );
  }

  // ================= CATEGORY =================

  getAllCategories(): Observable<any[]> {
    return this.httpClient.get<any[]>(
      `${this.BASE_URL}/categories`
    );
  }

  // ================= COMPLAINT =================

  fileComplaint(data: any): Observable<any> {
    return this.httpClient.post(
      `${this.BASE_URL}/complaints`,
      data
    );
  }

  getAllComplaints(): Observable<any[]> {
    return this.httpClient.get<any[]>(
      `${this.BASE_URL}/complaints`
    );
  }

  getComplaintsByUser(userId: number | string | null): Observable<any[]> {
    return this.httpClient.get<any[]>(
      `${this.BASE_URL}/complaints/user/${userId}`
    );
  }

  getComplaintsByAgent(agentId: number): Observable<any[]> {
    return this.httpClient.get<any[]>(
      `${this.BASE_URL}/complaints/agent/${agentId}`
    );
  }

  updateComplaintStatus(complaintId: number, status: string) {
  return this.httpClient.post(
    `http://localhost:8084/api/complaints/${complaintId}/status`,
    { status }
  );
}


  // ================= ADMIN =================

  getAgents(): Observable<any[]> {
    return this.httpClient.get<any[]>(
      `${this.BASE_URL}/users/agents`
    );
  }

  assignComplaint(complaintId: number, agentId: number): Observable<any> {
    return this.httpClient.post(
      `${this.BASE_URL}/complaints/${complaintId}/assign?agentId=${agentId}`,
      {}
    );
  }

  // ================= AUTH STORAGE =================

  setAuthData(id: number, role: string, name?: string) {
    localStorage.setItem('userId', String(id));
    localStorage.setItem('userRole', role);
    if (name) {
      localStorage.setItem('userName', name);
    }
  }

  clearAuthData() {
    localStorage.clear();
  }

  getUserId(): number | null {
    const id = localStorage.getItem('userId');
    return id ? Number(id) : null;
  }

  getUserRole(): string | null {
    return localStorage.getItem('userRole');
  }

  isLoggedIn(): boolean {
    return !!this.getUserId();
  }

getAuditLogsByComplaint(complaintId: number) {
  return this.httpClient.get<any[]>(
    `http://localhost:8084/api/audit/${complaintId}`
  );
}

}
