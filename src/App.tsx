import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './contexts/ToastContext';
<<<<<<< HEAD
import { EmployeeLogin } from './pages/employee/EmployeeLogin';
import { EmployeeSetup } from './pages/employee/EmployeeSetup';
import { EmployeeDashboard } from './pages/employee/EmployeeDashboard';
import { EmployeeChangePassword } from './pages/employee/EmployeeChangePassword';

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
      <Routes>
        {/* EmployMe Routes */}
        <Route path="/employee/login" element={<EmployeeLogin />} />
        <Route path="/employee/setup" element={<EmployeeSetup />} />
        <Route path="/employee/dashboard" element={<EmployeeDashboard />} />
        <Route path="/employee/change-password" element={<EmployeeChangePassword />} />
        
        <Route path="/" element={<Navigate to="/employee/login" replace />} />
        <Route path="*" element={<Navigate to="/employee/login" replace />} />
      </Routes>
      </ToastProvider>
    </BrowserRouter>
  );
}

=======
import {router} from "../src/services/router"
import { RouterProvider } from 'react-router-dom';


function App() {

  return (
  
    <>
    <ToastProvider>
    <RouterProvider router={router}/>
    </ToastProvider>
    </>
  );
}
>>>>>>> main
export default App;
