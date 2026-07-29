import { ChangeDetectorRef, Component } from '@angular/core';
import { EmployeeService } from '../employee-service';
import { ActivatedRoute, Router } from '@angular/router';
import { Navbar } from '../navbar/navbar';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-employee',
  imports: [ FormsModule],
  templateUrl: './update-employee.html',
  styleUrl: './update-employee.css',
})
export class UpdateEmployee {

  employee: any = {}
  id: any

  image !: File




  constructor(
    private employeeService: EmployeeService,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {
    this.id = this.route.snapshot.params['id'];
    this.loadEmployee();
  }

  loadEmployee() {
    this.employeeService.getEmployeeById(this.id).subscribe((stored: any) => {
      this.employee = stored.Employee;
      console.log(this.employee);
      this.cdr.detectChanges();

    });
  }


  imagePreview: any;

  onFileChange(event: any) {
    this.image = event.target.files[0];

    if (this.image) {
      this.imagePreview = URL.createObjectURL(this.image);
    }
  }
  updateEmployee() {

    let formData = new FormData();
    formData.append("name", this.employee.name)
    formData.append("mobileNo", this.employee.mobileNo)
    formData.append("email", this.employee.email)
    formData.append("address", this.employee.address)
    formData.append("dob", this.employee.dob)
    formData.append("gender", this.employee.gender)
    formData.append("dep", this.employee.dep)
    
if (this.image) {
  formData.append("file", this.image);
}  
    for (let pair of formData.entries()) {
      console.log(pair[0], pair[1]);
    }


    this.employeeService.updateEmployee(this.id, formData).subscribe({
      next: (res) => {
        alert("Employee Updated Successfully ");
        this.router.navigate(['/employees']);
      },
      error: (err) => {
        alert("Failed to Update Employee ");
        console.log(err);
      }
    });



  }

}
