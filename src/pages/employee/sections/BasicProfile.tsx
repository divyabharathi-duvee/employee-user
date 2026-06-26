import { useState } from 'react';
import { User, Phone, Mail, MapPin, Heart, GraduationCap, Languages, CreditCard, Calendar, Pencil, X, Check, Plus } from 'lucide-react';
import { Card } from '../../../components/Card';
import type { Employee } from '../../../types';
import SearchEmployeeDetails from './SearchEmployeeDetials';

interface Props { employee: Employee; 
 onUpdateEmployee?: (fields: Partial<Employee>) => void; }

const InfoRow = ({ icon: Icon, label, value }: { icon: any; label: string; value: string }) => (
  <div className="flex items-start gap-4 py-3 border-b border-gray-50 last:border-0">
    <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
      <Icon className="w-4 h-4 text-blue-600" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-xs text-gray-500 mb-0.5">{label}</p>
      <p className="text-sm font-medium text-gray-900 truncate">{value || 'Not provided'}</p>
    </div>
  </div>
);

export const BasicProfile = ({ employee, onUpdateEmployee }: Props) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<Employee>>({});
  const [langInput, setLangInput] = useState('');

  const addLanguage = () => {
    const val = langInput.trim();
    if (!val) return;
    const existing = formData.languagesKnown || [];
    if (!existing.includes(val)) {
      setFormData(prev => ({ ...prev, languagesKnown: [...existing, val] }));
    }
    setLangInput('');
  };

  const removeLanguage = (lang: string) => {
    setFormData(prev => ({ ...prev, languagesKnown: (prev.languagesKnown || []).filter(l => l !== lang) }));
  };

  const startEditing = () => {
    setFormData({
      name: employee.name,
      phoneNumber: employee.phoneNumber,
      email: employee.email || '',
      address: employee.address || '',
      bloodGroup: employee.bloodGroup || '',
      qualification: employee.qualification || '',
      languagesKnown: employee.languagesKnown || [],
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

  const maskAadhar = (aadhar: string) => {
    if (!aadhar) return 'N/A';
    const clean = aadhar.replace(/\s/g, '');
    return `XXXX XXXX ${clean.slice(-4)}`;
  };

  const maskPAN = (pan: string) => {
    if (!pan) return 'N/A';
    return `${pan.slice(0, 2)}XXXXXXX${pan.slice(-1)}`;
  };

  const InputField = ({ label, value, onChange, placeholder = '', type = 'text' }: {
    label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string;
  }) => (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-gray-500">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );

  return (
    // <div className="space-y-6">
    //   <div className="flex items-center justify-between">
    //     <div>
    //       <h1 className="text-2xl font-bold text-gray-900">Basic Profile</h1>
    //       <p className="text-gray-500 text-sm mt-1">Your personal information and identity documents</p>
    //     </div>
    //     {onUpdateEmployee && (
    //       isEditing ? (
    //         <div className="flex gap-2">
    //           <button onClick={cancelEditing} className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
    //             <X className="w-4 h-4" /> Cancel
    //           </button>
    //           <button onClick={saveChanges} className="flex items-center gap-1.5 px-3 py-2 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
    //             <Check className="w-4 h-4" /> Save
    //           </button>
    //         </div>
    //       ) : (
    //         <button onClick={startEditing} className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm transition-colors">
    //           <Pencil className="w-4 h-4" /> Edit Profile
    //         </button>
    //       )
    //     )}
    //   </div>

    //   {/* Profile Avatar */}
    //   <Card>
    //     <div className="flex items-center gap-5">
    //       <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center shadow-md flex-shrink-0">
    //         <span className="text-3xl font-bold text-white">{employee.name?.charAt(0)?.toUpperCase()}</span>
    //       </div>
    //       <div>
    //         <h2 className="text-xl font-bold text-gray-900">{employee.name}</h2>
    //         <p className="text-blue-600 font-medium">{employee.designation}</p>
    //         <p className="text-sm text-gray-500 mt-1">
    //           Employee · {(employee as any).companyId?.companyName || 'N/A'}
    //         </p>
    //       </div>
    //     </div>
    //   </Card>

    //   <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
    //     {/* Personal Info */}
    //     <Card>
    //       <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
    //         <User className="w-5 h-5 text-blue-600" /> Personal Information
    //       </h3>
    //       {isEditing ? (
    //         <div className="space-y-3">
    //           <InputField label="Phone Number" value={formData.name || ''} onChange={(v) => setFormData(prev => ({ ...prev, name: v }))} />
    //           <InputField label="Phone Number" value={formData.phoneNumber || ''} onChange={(v) => setFormData(prev => ({ ...prev, phoneNumber: v }))} />
    //           <InputField label="Email Address" value={formData.email || ''} onChange={(v) => setFormData(prev => ({ ...prev, email: v }))} />
    //           <div className="flex flex-col gap-1">
    //             <label className="text-xs text-gray-500">Address</label>
    //             <textarea
    //               value={formData.address || ''}
    //               onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
    //               rows={3}
    //               className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
    //             />
    //           </div>
    //         </div>
    //       ) : (
    //         <div>
    //           <InfoRow icon={User} label="Full Name" value={employee.name} />
    //           <InfoRow icon={Calendar} label="Date of Birth" value={formatDate(employee.dateOfBirth)} />
    //           <InfoRow icon={Phone} label="Phone Number" value={employee.phoneNumber} />
    //           <InfoRow icon={Mail} label="Email Address" value={employee.email || ''} />
    //           <InfoRow icon={MapPin} label="Address" value={employee.address || ''} />
    //         </div>
    //       )}
    //     </Card>

    //     {/* Additional Info */}
    //     <Card>
    //       <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
    //         <Heart className="w-5 h-5 text-red-500" /> Additional Details
    //       </h3>
    //       {isEditing ? (
    //         <div className="space-y-3">
    //           <InputField label="Blood Group" value={formData.bloodGroup || ''} onChange={(v) => setFormData(prev => ({ ...prev, bloodGroup: v }))} />
    //           <InputField label="Qualification" value={formData.qualification || ''} onChange={(v) => setFormData(prev => ({ ...prev, qualification: v }))} />
    //           <div className="flex flex-col gap-2">
    //             <label className="text-xs text-gray-500">Languages Known</label>
    //             {/* Existing tags */}
    //             <div className="flex flex-wrap gap-1.5 min-h-[32px]">
    //               {(formData.languagesKnown || []).map(lang => (
    //                 <span key={lang} className="inline-flex items-center gap-1 px-2.5 py-1 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-full text-xs font-medium">
    //                   {lang}
    //                   <button type="button" onClick={() => removeLanguage(lang)} className="hover:text-red-500 transition-colors">
    //                     <X className="w-3 h-3" />
    //                   </button>
    //                 </span>
    //               ))}
    //             </div>
    //             {/* Add new */}
    //             <div className="flex gap-2">
    //               <input
    //                 type="text"
    //                 value={langInput}
    //                 onChange={(e) => setLangInput(e.target.value)}
    //                 onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addLanguage())}
    //                 placeholder="e.g. Tamil, English..."
    //                 className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    //               />
    //               <button type="button" onClick={addLanguage} className="flex items-center gap-1 px-3 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors">
    //                 <Plus className="w-3.5 h-3.5" /> Add
    //               </button>
    //             </div>
    //           </div>
    //         </div>
    //       ) : (
    //         <div>
    //           <InfoRow icon={Heart} label="Blood Group" value={employee.bloodGroup || ''} />
    //           <InfoRow icon={GraduationCap} label="Qualification" value={employee.qualification || ''} />
    //           <InfoRow
    //             icon={Languages}
    //             label="Languages Known"
    //             value={employee.languagesKnown?.join(', ') || ''}
    //           />
    //         </div>
    //       )}
    //     </Card>

    //     {/* Identity Documents */}
    //     <Card className="lg:col-span-2">
    //       <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
    //         <CreditCard className="w-5 h-5 text-purple-600" /> Identity Documents
    //       </h3>
    //       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    //         <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
    //           <p className="text-xs text-gray-500 mb-1">Aadhar Number</p>
    //           <p className="text-lg font-bold text-gray-900 tracking-widest">
    //             {maskAadhar(employee.aadharNumber)}
    //           </p>
    //           <p className="text-xs text-green-600 mt-1">✓ Verified Identity</p>
    //         </div>
    //         <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
    //           <p className="text-xs text-gray-500 mb-1">PAN Number</p>
    //           <p className="text-lg font-bold text-gray-900 tracking-widest">
    //             {maskPAN(employee.panNumber)}
    //           </p>
    //           <p className="text-xs text-blue-600 mt-1">Tax Identity</p>
    //         </div>
    //       </div>
    //     </Card>
    //   </div>
    // </div>

    <SearchEmployeeDetails/>
  );
};
