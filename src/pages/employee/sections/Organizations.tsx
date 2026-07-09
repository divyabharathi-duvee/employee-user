import { Building2, MapPin, Phone, Mail, Calendar, Briefcase, FileText, Download,EllipsisVertical ,MoreVertical} from 'lucide-react';
import { Card } from '../../../components/Card';
import type { Employee } from '../../../types';
import { companies } from '../../../constants/companies';

interface Props {
  employee: Employee;
  view: 'current' | 'previous';
  onDownloadCertificate: () => void;
}

const InfoRow = ({ icon: Icon, label, value }: { icon: any; label: string; value: string }) => (
  <div className="flex items-start gap-4 py-3 border-b border-gray-50 last:border-0">
    <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
      <Icon className="w-4 h-4 text-blue-600" />
    </div>
    <div className="flex-1">
      <p className="text-xs text-gray-500 mb-0.5">{label}</p>
      <p className="text-sm font-medium text-gray-900">{value || 'N/A'}</p>
    </div>
  </div>
);

export const Organizations = ({ employee, view, onDownloadCertificate }: Props) => {
  const formatDate = (d: string) =>
    d ? new Date(d).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' }) : 'N/A';

  const hasLeft = ['resigned', 'terminated', 'absconded', 'professional_transition'].includes(employee.status);
  const canDownload = hasLeft && !employee.disputed;
  const company = (employee as any).companyId;
  

  if (view === 'current') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Current Organization</h1>
          <p className="text-gray-500 text-sm mt-1">Details about your current employer</p>
        </div>

        {/* Company Banner */}
        <Card>
          <div className="flex justify-between items-start">

            {/* Left Section */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-md flex-shrink-0">
                <Building2 className="w-8 h-8 text-white" />
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {company?.companyName || "N/A"}
                </h2>
                <p className="text-blue-600 text-sm font-medium">
                  {company?.businessCategory || "Technology"}
                </p>

                <span className="inline-block text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full mt-1 font-medium">
                  Current Employer
                </span>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Company Details */}
          <Card>
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-600" /> Company Details
            </h3>
            <div>
              <InfoRow icon={Building2} label="Company Name" value={company?.companyName} />
              <InfoRow icon={MapPin} label="Address" value={company?.address} />
              <InfoRow icon={Phone} label="Phone" value={company?.phoneNumber} />
              <InfoRow icon={Mail} label="Email" value={company?.email} />
              <InfoRow icon={FileText} label="GST Number" value={company?.gstNumber} />
            </div>
          </Card>

          {/* My Role */}
          <Card>
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-purple-600" /> My Role
            </h3>
            <div>
              <InfoRow icon={Briefcase} label="Designation" value={employee.designation} />
              <InfoRow icon={Calendar} label="Date of Joining" value={formatDate(employee.joiningDate)} />
              <InfoRow
                icon={Calendar}
                label="Employment Status"
                value={employee.status.toUpperCase()}
              />
            </div>
          </Card>


        </div>
        {/* Agreement Document */}
        <Card>
          <div className="flex justify-between items-start">
            {/* Left Content */}
            <div className="flex gap-2">
              <div>
                <FileText size={28} className='text-red-500 mt-2' />
              </div>

              <div>
                <h1 className="text-xl font-semibold">Documents</h1>
                <span className="text-gray-500">
                  Upload & Manage Organization Documents
                </span>
              </div>
            </div>

            {/* Right Button */}
            <button className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg">
              <Download size={18} />
              Upload Document
            </button>

          </div>
          {/* table  */}
          <div className="overflow-x-auto mt-10">
              <table className="w-full border-collapse ">
                <thead>
                  <tr className=" bg-gray-100  shadow text-left text-gray-700 ">
                    <th className="px-4 py-3 text-sm font-medium">Document Name</th>
                    <th className="px-4 py-3 text-sm font-medium">Document Type</th>
                    <th className="px-4 py-3 text-sm font-medium">Updated On</th>
                    <th className="px-4 py-3 text-sm font-medium">Status</th>
                    <th className="px-4 py-3 text-sm font-medium text-center">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  <tr className=" shadow hover:bg-gray-50 text-gray-700">
                    <td className="px-4 py-4">GST Certificate.pdf</td>
                    <td className="px-4 py-4">Government</td>
                    <td className="px-4 py-4">06 Jul 2026</td>
                    

                    <td className="px-4 py-4">
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                        Active
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex justify-center gap-3">
                        <button className="text-blue-600 hover:text-blue-700">
                          <Download size={18} />
                        </button>

                        <button className="text-gray-500 hover:text-black">
                          <MoreVertical size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>

                  <tr className=" text-gray-700 shadow hover:bg-gray-50">
                    <td className="px-4 py-4">PAN Card.pdf</td>
                    <td className="px-4 py-4">Identity</td>
                    <td className="px-4 py-4">03 Jul 2026</td>
                    

                    <td className="px-4 py-4">
                      <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700">
                        Pending Signature 
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex justify-center gap-3">
                        <button className="text-blue-600 hover:text-blue-700">
                          <Download size={18} />
                        </button>

                        <button className="text-gray-500 hover:text-black">
                          <EllipsisVertical size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
        </Card>
      </div>
    );
  }

  // Previous Organizations
  const workHistory = employee.workHistory || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Previous Organizations</h1>
        <p className="text-gray-500 text-sm mt-1">Your work history and previous employers</p>
      </div>

      {workHistory.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No Previous Organizations</h3>
            <p className="text-gray-500 text-sm">Your work history will appear here</p>
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          {/* Timeline */}
          <div className="relative">
            {workHistory.map((work: any, index: number) => (
              <div key={index} className="flex gap-4 mb-6">
                {/* Timeline line */}
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 bg-gray-100 border-2 border-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-5 h-5 text-gray-500" />
                  </div>
                  {index < workHistory.length - 1 && (
                    <div className="w-0.5 h-full bg-gray-200 mt-2" />
                  )}
                </div>

                <Card className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">{work.companyName}</h3>
                      <p className="text-blue-600 text-sm font-medium">{work.designation}</p>
                    </div>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      Past
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{formatDate(work.startDate)} → {formatDate(work.endDate)}</span>
                  </div>
                  {work.exitReason && (
                    <div className="mt-2 text-xs text-gray-600 bg-gray-50 rounded-lg px-3 py-2">
                      <strong>Exit Reason:</strong> {work.exitReason}
                    </div>
                  )}
                </Card>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
