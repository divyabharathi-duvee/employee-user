import { EmployeeLogin } from "../pages/employee/EmployeeLogin";
import { EmployeeSetup } from '../pages/employee/EmployeeSetup';
import { EmployeeDashboard } from '../pages/employee/EmployeeDashboard';
import { EmployeeChangePassword } from '../pages/employee/EmployeeChangePassword';
import ErrorPage from '../components/ErrorPage';
import { createBrowserRouter } from 'react-router-dom';


export   const router = createBrowserRouter([
    {
      path:'/employee/login',
      element:<EmployeeLogin/>,
      errorElement:<ErrorPage/>
    },
   
    {
      path:'/',
      element:<EmployeeLogin/>
    },
    {
      path:"/employee/setup" ,
      element:<EmployeeSetup />
    },
    
    {
      path: "/employee/dashboard/:section?",
      element: <EmployeeDashboard />
    },
    {
      path:"/employee/change-password",
      element:<EmployeeChangePassword />
    }

  ]);