import { Trophy, Star, MessageSquare, Building2, CheckCircle, AlertTriangle, Flag, Download } from 'lucide-react';
import { Card } from '../../../components/Card';
import { Button } from '../../../components/Button';
import type { Employee } from '../../../types';
import type { EmployeeSection } from '../../../components/employee/EmployeeSidebarLayout';

interface Props {
  employee: Employee;
  onSectionChange: (section: EmployeeSection) => void;
  onAcknowledge: () => void;
  onDispute: () => void;
  onDownloadCertificate: () => void;
}

export const EmployeeOverview = ({ employee, onSectionChange, onAcknowledge, onDispute, onDownloadCertificate }: Props) => {
  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'resigned': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'terminated': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const hasLeft = ['resigned', 'terminated', 'absconded', 'contract_completed'].includes(employee.status);
  const canDownload = hasLeft && !employee.disputed;


  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Overview</h1>
        <p className="text-gray-500 text-sm mt-1">Your employment snapshot at a glance</p>
      </div>

      {/* Status Alerts */}
      {employee.status !== 'active' && !employee.employeeAcknowledged && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-semibold text-yellow-900">Employment Status Changed</p>
            <p className="text-sm text-yellow-800 mt-1">
              Your status is now <strong>{employee.status}</strong>. Please review and acknowledge or dispute.
            </p>
            <div className="flex gap-3 mt-3">
              <Button size="sm" onClick={onAcknowledge}>
                <CheckCircle className="w-4 h-4 mr-1" /> Acknowledge
              </Button>
              <Button size="sm" variant="outline" onClick={onDispute}>
                <Flag className="w-4 h-4 mr-1" /> Dispute
              </Button>
            </div>
          </div>
        </div>
      )}

      {employee.disputed && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-red-900">Dispute Filed</p>
            <p className="text-sm text-red-700 mt-1"><strong>Reason:</strong> {employee.disputeReason}</p>
          </div>
        </div>
      )}

      {/* Hero Card */}
      <Card>
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
            <span className="text-3xl font-bold text-white">
              {employee.name?.charAt(0)?.toUpperCase()}
            </span>
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-2xl font-bold text-gray-900">{employee.name}</h2>
            <p className="text-blue-600 font-medium">{employee.designation}</p>
            <p className="text-gray-500 text-sm mt-1">
              {(employee as any).companyId?.companyName || 'N/A'}
            </p>
<<<<<<< HEAD
            <div className="flex flex-wrap gap-2 mt-3 justify-center sm:justify-start">
              <span className={`text-xs px-3 py-1 rounded-full border font-medium ${getStatusColor(employee.status)}`}>
                {employee.status.toUpperCase()}
              </span>
              <span className="text-xs px-3 py-1 rounded-full bg-purple-100 text-purple-700 border border-purple-200 font-medium">
                {employee.verificationStatus || 'Unverified'}
              </span>
            </div>
=======
           
>>>>>>> main
          </div>
        </div>
      </Card>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <Card>
          <div className="text-center">
            <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
            <p className="text-xl font-bold text-gray-900">4.5</p>
            <p className="text-xs text-gray-500">Avg. Rating</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <Trophy className="w-8 h-8 text-orange-500 mx-auto mb-2" />
            <p className="text-xl font-bold text-gray-900">3</p>
            <p className="text-xs text-gray-500">Achievements</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <MessageSquare className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-xl font-bold text-gray-900">2</p>
            <p className="text-xs text-gray-500">Feedbacks</p>
          </div>
        </Card>
      </div>

      {/* Quick Access Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recent Achievement */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-orange-500" /> Recent Achievement
            </h3>
            <button onClick={() => onSectionChange('achievements')} className="text-sm text-blue-600 hover:underline">View all</button>
          </div>
          <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-xl">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">🏆</div>
            <div>
              <p className="font-medium text-gray-900 text-sm">Employee of the Month</p>
              <p className="text-xs text-gray-500">April 2026</p>
            </div>
          </div>
        </Card>

        {/* Latest Review */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" /> Latest Review
            </h3>
            <button onClick={() => onSectionChange('feedback')} className="text-sm text-blue-600 hover:underline">View all</button>
          </div>
          <div className="p-3 bg-yellow-50 rounded-xl">
            <div className="flex items-center gap-1 mb-1">
              {[1,2,3,4,5].map(i => (
                <Star key={i} className={`w-4 h-4 ${i <= 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
              ))}
              <span className="text-xs text-gray-500 ml-1">4/5</span>
            </div>
            <p className="text-sm text-gray-700 italic">"Great teamwork and excellent work!"</p>
            <p className="text-xs text-gray-500 mt-1">— Manager Review • May 2026</p>
          </div>
        </Card>

        {/* Current Organization */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-600" /> Current Organization
            </h3>
<<<<<<< HEAD
            <button onClick={() => onSectionChange('current-org')} className="text-sm text-blue-600 hover:underline">Details</button>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Company</span>
              <span className="font-medium text-gray-900">{(employee as any).companyId?.companyName || 'N/A'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Joined</span>
              <span className="font-medium text-gray-900">{formatDate(employee.joiningDate)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Role</span>
              <span className="font-medium text-gray-900">{employee.designation}</span>
            </div>
=======
            <button onClick={() => onSectionChange('organization')} className="text-sm text-blue-600 hover:underline">Details</button>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Joined</span>
            <span className="font-medium text-gray-900">{formatDate(employee.joiningDate)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Role</span>
            <span className="font-medium text-gray-900">{employee.designation}</span>
>>>>>>> main
          </div>
        </Card>

        {/* Quick Actions */}
        <Card>
          <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-2">
            <button
              onClick={() => onSectionChange('feedback')}
              className="w-full flex items-center gap-3 p-3 rounded-xl bg-green-50 hover:bg-green-100 transition-colors text-left"
            >
              <MessageSquare className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium text-green-800">Submit Feedback</span>
            </button>
            <button
              disabled={!canDownload}
              onClick={onDownloadCertificate}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors text-left ${
                canDownload ? 'bg-blue-50 hover:bg-blue-100' : 'bg-gray-50 opacity-50 cursor-not-allowed'
              }`}
            >
              <Download className={`w-5 h-5 ${canDownload ? 'text-blue-600' : 'text-gray-400'}`} />
              <div>
                <span className={`text-sm font-medium ${canDownload ? 'text-blue-800' : 'text-gray-500'}`}>
                  Download Certificate
                </span>
                {!canDownload && <p className="text-xs text-gray-400">Available for ex-employees</p>}
              </div>
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};
