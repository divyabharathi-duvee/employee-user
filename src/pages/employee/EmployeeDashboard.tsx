import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { employeePortalAPI } from '../../services/employeePortalAPI';
import { EmployeeSidebarLayout } from '../../components/employee/EmployeeSidebarLayout';
import type { EmployeeSection } from '../../components/employee/EmployeeSidebarLayout';
import { EmployeeOverview } from './sections/EmployeeOverview';
import { BasicProfile } from './sections/BasicProfile';
import { ProfessionalProfile } from './sections/ProfessionalProfile';
import { Organizations } from './sections/Organizations';
import { Achievements } from './sections/Achievements';
import { FeedbackSection } from './sections/FeedbackSection';
import { DocumentsSection } from './sections/DocumentsSection';
import { AlertTriangle } from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import type { Employee } from '../../types';

export const EmployeeDashboard = () => {
  const navigate = useNavigate();
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState<EmployeeSection>('overview');
  const [showDisputeModal, setShowDisputeModal] = useState(false);
  const [disputeReason, setDisputeReason] = useState('');
  const [disputeLoading, setDisputeLoading] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const data = await employeePortalAPI.getProfile();
      setEmployee(data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadCertificate = async () => {
    try {
      const certData = await employeePortalAPI.getCertificate();
      const fmt = (d: string) => new Date(d).toLocaleDateString('en-IN');
      const content = `EMPLOYMENT CERTIFICATE\n\nThis certifies that ${certData.employeeName} was employed with ${certData.company.name} as ${certData.designation}.\n\nPeriod: ${fmt(certData.joiningDate)} ${certData.exitDate ? 'to ' + fmt(certData.exitDate) : '(Current)'}\nStatus: ${certData.status.toUpperCase()}\n\nCompany: ${certData.company.name}\nAddress: ${certData.company.address}\n\nDate of Issue: ${fmt(certData.generatedDate)}\n\nThis is a computer-generated certificate.`;
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Employment_Certificate_${certData.employeeName.replace(/\s+/g, '_')}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading certificate:', error);
    }
  };

  const handleAcknowledge = async () => {
    try {
      await employeePortalAPI.acknowledge();
      fetchProfile();
    } catch (error) {
      console.error('Error acknowledging:', error);
    }
  };

  const handleDispute = async () => {
    if (!disputeReason.trim()) return;
    setDisputeLoading(true);
    try {
      await employeePortalAPI.dispute(disputeReason);
      setShowDisputeModal(false);
      setDisputeReason('');
      fetchProfile();
    } catch (error) {
      console.error('Error filing dispute:', error);
    } finally {
      setDisputeLoading(false);
    }
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <EmployeeOverview
            employee={employee!}
            onSectionChange={setActiveSection}
            onAcknowledge={handleAcknowledge}
            onDispute={() => setShowDisputeModal(true)}
            onDownloadCertificate={handleDownloadCertificate}
          />
        );
      case 'basic-profile':
        return <BasicProfile employee={employee!} onUpdateEmployee={(fields) => setEmployee(prev => prev ? { ...prev, ...fields } : null)} />;
      case 'professional-profile':
        return <ProfessionalProfile employee={employee!} onUpdateEmployee={(fields) => setEmployee(prev => prev ? { ...prev, ...fields } : null)} />;
      case 'current-org':
        return <Organizations employee={employee!} view="current" onDownloadCertificate={handleDownloadCertificate} />;
      case 'previous-org':
        return <Organizations employee={employee!} view="previous" onDownloadCertificate={handleDownloadCertificate} />;
      case 'achievements':
        return <Achievements />;
      case 'documents':
        return <DocumentsSection />;
      case 'feedback':
        return <FeedbackSection />;
      default:
        return null;
    }
  };


  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md">
          <div className="text-center">
            <AlertTriangle className="w-16 h-16 text-red-600 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-900 mb-2">Profile Not Found</h2>
            <p className="text-gray-600 mb-4">Unable to load your profile.</p>
            <Button onClick={() => navigate('/employee/login')}>Back to Login</Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <>
      <EmployeeSidebarLayout
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        employeeName={employee.name}
        employeeDesignation={employee.designation}
      >
        {renderSection()}
      </EmployeeSidebarLayout>

      {/* Dispute Modal */}
      {showDisputeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Flag Incorrect Information</h3>
            <p className="text-sm text-gray-600 mb-4">
              Provide details about what is incorrect. HR will review your case.
            </p>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[120px] text-sm"
              placeholder="Describe what information is incorrect and why..."
              value={disputeReason}
              onChange={(e) => setDisputeReason(e.target.value)}
            />
            <div className="flex gap-3 mt-4">
              <Button onClick={handleDispute} disabled={disputeLoading} className="flex-1">
                {disputeLoading ? 'Filing...' : 'File Dispute'}
              </Button>
              <Button
                onClick={() => { setShowDisputeModal(false); setDisputeReason(''); }}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
