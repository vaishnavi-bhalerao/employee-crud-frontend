import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {

  private URL = "https://employee-crud-backend-183m.onrender.com";

  constructor(private http: HttpClient) { }

  saveEmployee(data: FormData) {
    return this.http.post(this.URL + '/save', data);
  }

  getAllEmployee(page: number, size: number) {
    return this.http.get(`${this.URL}/all?page=${page}&size=${size}`);
  }

  getEmployeeById(id: number) {
    return this.http.get(this.URL + '/' + id);
  }

  updateEmployee(id: number, formdata: FormData) {
    return this.http.put(this.URL + '/update/' + id, formdata);
  }

  deleteEmployee(id: number) {
    return this.http.delete(
      this.URL + '/delete/' + id,
      { responseType: 'text' }
    );
  }
}