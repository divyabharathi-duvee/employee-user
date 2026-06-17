import { useState } from 'react';
import { Briefcase, Calendar, Building2, Shield, CheckCircle, GraduationCap, Pencil, X, Check, Plus } from 'lucide-react';
import { Card } from '../../../components/Card';
import type { Employee } from '../../../types';

interface Props { employee: Employee; onUpdateEmployee?: (fields: Partial<Employee>) => void; }

const InfoRow = ({ icon: Icon, label, value, badge }: { icon: any; label: string; value: string; badge?: React.ReactNode }) => (
  <div className="flex items-start gap-4 py-3 border-b border-gray-50 last:border-0">
    <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
      <Icon className="w-4 h-4 text-blue-600" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-xs text-gray-500 mb-0.5">{label}</p>
      <div className="flex items-center gap-2">
        <p className="text-sm font-medium text-gray-900">{value || 'Not provided'}</p>
        {badge}
      </div>
    </div>
  </div>
);

export const ProfessionalProfile = ({ employee, onUpdateEmployee }: Props) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<Employee>>({});
  const [skillInput, setSkillInput] = useState('');

  const addSkill = () => {
    const val = skillInput.trim();
    if (!val) return;
    const existing = formData.skills || [];
    if (!existing.includes(val)) {
      setFormData(prev => ({ ...prev, skills: [...existing, val] }));
    }
    setSkillInput('');
  };

  const removeSkill = (skill: string) => {
    setFormData(prev => ({ ...prev, skills: (prev.skills || []).filter(s => s !== skill) }));
  };

  const startEditing = () => {
    setFormData({
      designation: employee.designation,
      qualification: employee.qualification || '',
      skills: employee.skills || [],
    });
    setIsEditing(true);
  };

  const saveChanges = () => {
    onUpdateEmployee?.(formData);
    setIsEditing(false);
  };

  const cancelEditing = () => {
    setIsEditing(false);
    setFormData({});
  };

  const formatDate = (d: string) =>
    d ? new Date(d).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A';

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      active: 'bg-green-100 text-green-700',
      resigned: 'bg-blue-100 text-blue-700',
      terminated: 'bg-red-100 text-red-700',
      absconded: 'bg-orange-100 text-orange-700',
      contract_completed: 'bg-purple-100 text-purple-700',
    };
    return (
      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors[status] || 'bg-gray-100 text-gray-700'}`}>
        {status.toUpperCase()}
      </span>
    );
  };

  const getVerificationBadge = (status: string) => {
    if (status === 'verified') {
      return (
        <span className="inline-flex items-center gap-1 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
          <CheckCircle className="w-3 h-3" /> Verified
        </span>
      );
    }
    return (
      <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">Pending</span>
    );
  };

  const InputField = ({ label, value, onChange, placeholder = '' }: {
    label: string; value: string; onChange: (v: string) => void; placeholder?: string;
  }) => (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-gray-500">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Professional Profile</h1>
          <p className="text-gray-500 text-sm mt-1">Your employment details and professional information</p>
        </div>
        {onUpdateEmployee && (
          isEditing ? (
            <div className="flex gap-2">
              <button onClick={cancelEditing} className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-4 h-4" /> Cancel
              </button>
              <button onClick={saveChanges} className="flex items-center gap-1.5 px-3 py-2 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
                <Check className="w-4 h-4" /> Save
              </button>
            </div>
          ) : (
            <button onClick={startEditing} className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm transition-colors">
              <Pencil className="w-4 h-4" /> Edit Profile
            </button>
          )
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Employment Details */}
        <Card>
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-blue-600" /> Employment Details
          </h3>
          <div>
            <InfoRow icon={Building2} label="Company" value={(employee as any).companyId?.companyName || 'N/A'} />
            {isEditing ? (
              <div className="py-3">
                <InputField label="Designation" value={formData.designation || ''} onChange={(v) => setFormData(prev => ({ ...prev, designation: v }))} />
              </div>
            ) : (
              <InfoRow icon={Briefcase} label="Designation" value={employee.designation} />
            )}
            <InfoRow icon={Calendar} label="Date of Joining" value={formatDate(employee.joiningDate)} />
            {employee.exitDate && (
              <InfoRow icon={Calendar} label="Exit Date" value={formatDate(employee.exitDate)} />
            )}
            <InfoRow
              icon={Shield}
              label="Employment Status"
              value=""
              badge={getStatusBadge(employee.status)}
            />
            <InfoRow
              icon={CheckCircle}
              label="Verification Status"
              value=""
              badge={getVerificationBadge(employee.verificationStatus || 'pending')}
            />
          </div>
        </Card>

        {/* Qualifications */}
        <Card>
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-purple-600" /> Qualifications
          </h3>
          {isEditing ? (
            <div className="space-y-4 py-2">
              <InputField label="Highest Qualification" value={formData.qualification || ''} onChange={(v) => setFormData(prev => ({ ...prev, qualification: v }))} />
              <div className="flex flex-col gap-2">
                <label className="text-xs text-gray-500">Core Skills</label>
                {/* Existing skill tags */}
                <div className="flex flex-wrap gap-1.5 min-h-[36px] p-2 border border-gray-200 rounded-lg bg-gray-50">
                  {(formData.skills || []).length === 0 && (
                    <span className="text-xs text-gray-400 self-center">No skills added yet</span>
                  )}
                  {(formData.skills || []).map(skill => (
                    <span key={skill} className="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 text-blue-700 border border-blue-100 rounded-full text-xs font-medium">
                      {skill}
                      <button type="button" onClick={() => removeSkill(skill)} className="hover:text-red-500 transition-colors">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                {/* Add new skill */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                    placeholder="e.g. React, Leadership..."
                    className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button type="button" onClick={addSkill} className="flex items-center gap-1 px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
                    <Plus className="w-3.5 h-3.5" /> Add
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div>
                <InfoRow icon={GraduationCap} label="Highest Qualification" value={employee.qualification || ''} />
              </div>
              {/* Skills */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-500 mb-3">Core Skills</p>
                <div className="flex flex-wrap gap-2">
                  {(employee.skills || ['Team Leadership', 'Communication', 'Problem Solving', 'Project Management', 'Analytical Thinking']).map((skill) => (
                    <span
                      key={skill}
                      className="text-xs bg-blue-50 text-blue-700 border border-blue-100 px-3 py-1 rounded-full font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}
        </Card>

        {/* Exit Details (if left) */}
        {employee.exitDate && (
          <Card>
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-red-500" /> Exit Details
            </h3>
            <div>
              <InfoRow icon={Calendar} label="Exit Date" value={formatDate(employee.exitDate)} />
              {employee.exitReason && (
                <InfoRow icon={Shield} label="Exit Reason" value={employee.exitReason} />
              )}
            </div>
          </Card>
        )}

        {/* Professional Summary */}
        <Card>
          <h3 className="font-semibold text-gray-900 mb-4">Professional Summary</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            {employee.name} is a {employee.designation} with a track record of delivering
            quality results. With expertise and dedication, they contribute meaningfully
            to the organization's goals and team success.
          </p>
        </Card>
      </div>
    </div>
  );
};
