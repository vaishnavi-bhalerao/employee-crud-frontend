import { ChangeDetectorRef, Component } from '@angular/core';
import { Navbar } from "../navbar/navbar";
import { EmployeeService } from '../employee-service';
import { disabled } from '@angular/forms/signals';
import { Router } from "@angular/router";

@Component({
  selector: 'app-employee-list',
  imports: [],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList {

  page = 0
  size = 3

  employees: any[] = []
  totalPages = 0
  constructor(private employeeService: EmployeeService, private cdr: ChangeDetectorRef, private router: Router) {
    this.loadEmployees()
  }

  loadEmployees() {
    this.employeeService.getAllEmployee(this.page, this.size).subscribe((data: any) => {

      this.employees = data.content
      this.totalPages = data.totalPages
      console.log(this.employees)
      this.cdr.detectChanges()


    });
  }

  previousPage() {
    if (this.page > 0) {
      this.page--
      this.loadEmployees()
    }
  }

  nextPage() {
    if (this.page < this.totalPages - 1) {
      this.page++
      this.loadEmployees()
    }
  }

  goToUpdatePage(id: number) {
    this.router.navigate(['/update', id])

  }

  deleteEmployee(id: number) {

    if (confirm("Are you sure you want to delete this employee?")) {

      this.employeeService.deleteEmployee(id).subscribe({

        next: (response) => {

          alert(response);

          this.loadEmployees(); // refresh table

        },

        error: (err) => {

          alert(err.error);

        }

      });

    }

  }
}
