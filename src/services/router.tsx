import { EmployeeLogin } from "../pages/employee/EmployeeLogin";
import { EmployeeSetup } from '../pages/employee/EmployeeSetup';
import { EmployeeDashboard } from '../pages/employee/EmployeeDashboard';
import { EmployeeChangePassword } from '../pages/employee/EmployeeChangePassword';
import ErrorPage from '../components/ErrorPage';
import { createBrowserRouter } from 'react-router-dom';
import Company from "../pages/employee/sections/Company";
import ViewCompanyDetails from "../pages/employee/sections/Viewcompanydetails";


export   const router = createBrowserRouter([
    {
      path:'/login',
      element:<EmployeeLogin/>,
      errorElement:<ErrorPage/>
    },
   
    {
      path:'/',
      element:<EmployeeLogin/>
    },
    {
      path:"/setup" ,
      element:<EmployeeSetup />
    },
    
    {
      path: "/:section?",
      element: <EmployeeDashboard />
    },

    {
      path:"/searchOrganizations/company",
      element: <Company />
    },
    {
      path:"/change-password",
      element:<EmployeeChangePassword />
    }

  ]);