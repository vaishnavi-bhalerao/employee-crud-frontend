import { Routes } from '@angular/router';
import { Home } from './home/home';
import { EmployeeRegister } from './employee-register/employee-register';
import { EmployeeList } from './employee-list/employee-list';
import { UpdateEmployee } from './update-employee/update-employee';
import { About } from './about/about';
import { Services } from './services/services';

export const routes: Routes =
    [
        {
            path: '',
            component: Home
        },
        {
            path: 'register-employee',
            component: EmployeeRegister
        },
        {
            path: 'employees',
            component: EmployeeList
        },
        {
            path: 'update/:id',
            component: UpdateEmployee
        }
        ,
        {
            path: 'about',
            component: About
        },
        {
            path: 'services',
            component: Services
        }

    ];
