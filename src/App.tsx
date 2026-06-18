import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './contexts/ToastContext';
import { EmployeeLogin } from './pages/employee/EmployeeLogin';
import { EmployeeSetup } from './pages/employee/EmployeeSetup';
import { EmployeeDashboard } from './pages/employee/EmployeeDashboard';
import { EmployeeChangePassword } from './pages/employee/EmployeeChangePassword';
import ErrorPage from './components/ErrorPage';

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
      <Routes>
        {/* EmployMe Routes */}
        <Route path="/employee/login" element={<EmployeeLogin />} errorElement={<ErrorPage />}/>
        <Route path="/employee/setup" element={<EmployeeSetup />} />
        <Route path="/employee/dashboard" element={<EmployeeDashboard />} />
        <Route path="/employee/change-password" element={<EmployeeChangePassword />} />
        <Route path="/error" element={<ErrorPage />} />
        
        <Route path="/" element={<Navigate to="/employee/login" replace />} />
        <Route path="*" element={<Navigate to="/error" replace />} />
      </Routes>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
