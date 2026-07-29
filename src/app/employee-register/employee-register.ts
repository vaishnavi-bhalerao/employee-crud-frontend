import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../employee-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-register',
  imports: [FormsModule],
  templateUrl: './employee-register.html',
  styleUrl: './employee-register.css',
})
export class EmployeeRegister {

  image?: File;
  imagePreview: string | null = null;

  employee: any = {};

  constructor(
    private employeeService: EmployeeService,
    private router: Router
  ) { }


  onFileChange(event: any) {

    const file = event.target.files[0];

    if (file) {
      this.image = file;

      this.imagePreview = URL.createObjectURL(file);

      console.log(this.imagePreview);
    }
  }


  saveEmployee() {

    if (!this.image) {
      alert("Please Select File");
      return;
    }


    let formData = new FormData();

    formData.append("name", this.employee.name);
    formData.append("gender", this.employee.gender);
    formData.append("dep", this.employee.dep);
    formData.append("address", this.employee.address);
    formData.append("dob", this.employee.dob);
    formData.append("email", this.employee.email);
    formData.append("mobileNo", this.employee.mobileNo);
    formData.append("salary", String(this.employee.salary));

    // Now image is guaranteed to exist
    formData.append("file", this.image);


    this.employeeService.saveEmployee(formData)
      .subscribe({

        next: (data: any) => {

          console.log(data);

          alert(data.message);

          this.router.navigate(['/employees']);

        },

        error: (err) => {

          console.log(err);

          alert(err.error.message || "Something went wrong");

        }

      });

  }

}