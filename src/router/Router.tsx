import { createBrowserRouter, RouterProvider, Navigate, useNavigate, useOutletContext } from 'react-router-dom';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { AppLayout } from '../layouts/AppLayout';
import { EmployeeLogin } from '../pages/employee/EmployeeLogin';
import { EmployeeSetup } from '../pages/employee/EmployeeSetup';
import { EmployeeChangePassword } from '../pages/employee/EmployeeChangePassword';
import SearchOrganizations from '../pages/employee/sections/SearchOrganizations';
import { Achievements } from '../pages/employee/sections/Achievements';
import { FeedbackSection } from '../pages/employee/sections/FeedbackSection';
import ChatBox from '../pages/employee/sections/ChatBox';
import { DocumentsSection } from '../pages/employee/sections/DocumentsSection';
import { EmployeeOverview } from '../pages/employee/sections/EmployeeOverview';
import { BasicProfile } from '../pages/employee/sections/BasicProfile';
import { Organizations } from '../pages/employee/sections/Organizations';
import type { Employee } from '../types';
import ViewCompanyDetails from '../pages/employee/sections/Viewcompanydetails';
import { companies } from '../constants/companies';
import { useParams } from 'react-router-dom';
import ProfilePage from '../pages/employee/sections/ProfilePage';

const OverviewWrapper = () => {
  const { employee, handleAcknowledge, setShowDisputeModal, handleDownloadCertificate } = useOutletContext<{
    employee: Employee;
    handleAcknowledge: () => Promise<void>;
    setShowDisputeModal: (show: boolean) => void;
    handleDownloadCertificate: () => Promise<void>;
  }>();
  const navigate = useNavigate();
  return (
    <EmployeeOverview
      employee={employee}
      onSectionChange={(targetSection) => navigate(`/${targetSection}`)}
      onAcknowledge={handleAcknowledge}
      onDispute={() => setShowDisputeModal(true)}
      onDownloadCertificate={handleDownloadCertificate}
    />
  );
};

const ProfileWrapper = () => {
  const { employee, setEmployee } = useOutletContext<{
    employee: Employee;
    setEmployee: React.Dispatch<React.SetStateAction<Employee | null>>;
  }>();
  return (
    <BasicProfile
      employee={employee}
      onUpdateEmployee={(fields) => setEmployee(prev => prev ? { ...prev, ...fields } : null)}
    />
  );
};

const OrganizationsWrapper = () => {
  const { employee, handleDownloadCertificate } = useOutletContext<{
    employee: Employee;
    handleDownloadCertificate: () => Promise<void>;
  }>();
  return (
    <Organizations
      employee={employee}
      view="current"
      onDownloadCertificate={handleDownloadCertificate}
    />
  );
};

const ViewCompanyDetailsWrapper = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const selectedCompany = companies.find((c: any) => String(c.id) === id);

  if (!selectedCompany) {
    return <Navigate to="/search-company" replace />;
  }

  return (
    <ViewCompanyDetails
      company={selectedCompany as any}
      onBack={() => navigate('/search-company')}
    />
  );
};

export function Router() {
  const router = createBrowserRouter([
    {
      path: '/login',
      element: <EmployeeLogin />,
    },
    {
      path: '/setup',
      element: <EmployeeSetup />,
    },
    {
      path: '/change-password',
      element: (
        <ProtectedRoute>
          <EmployeeChangePassword />
        </ProtectedRoute>
      ),
    },
    // {
    //   path:'/profile',
    //   element:<ProfilePage/>
    // },
    // {
    //   path: '/searchOrganizations/company',
    //   element: (
    //     <ProtectedRoute>
         
    //     </ProtectedRoute>
    //   ),
    // },
    {
      element: (
        <ProtectedRoute>
          <AppLayout />
        </ProtectedRoute>
      ),
      children: [
        {
          path: '/',
          element: <Navigate to="/overview" replace />,
        },
        {
          path: '/dashboard',
          element: <Navigate to="/overview" replace />,
        },
        {
          path: '/overview',
          element: <OverviewWrapper />,
        },
        {
          path: '/profile',
          element: <ProfileWrapper />,
        },
        {
          path: '/organization',
          element: <OrganizationsWrapper />,
        },
        {
          path: '/search-company',
          element: <SearchOrganizations />,
        },
        {
          path: '/achievements',
          element: <Achievements />,
        },
        {
          path: '/feedback',
          element: <FeedbackSection />,
        },
        {
          path: '/chatbox',
          element: <ChatBox />,
        },
        {
          path: '/documents',
          element: <DocumentsSection />,
        },
        {
          path: '/view-comp/:id',
          element: <ViewCompanyDetailsWrapper />,
        },
      ],
    },
    {
      path: '*',
      element: <Navigate to="/login" replace />,
    },
  ]);

  return <RouterProvider router={router} />;
}
