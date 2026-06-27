import { useParams } from 'react-router-dom';
import { companies } from '../../../constants/companies';
import { MapPin, Phone, Mail, Globe, Users, Landmark, BadgeCheck, Building2 } from 'lucide-react';

export default function ViewCompanyDetails() {
  const { id } = useParams();
  const company = companies.find((c) => c.id === id);

  if (!company) return <p className="p-6 text-gray-500">Company not found.</p>;

  return (
    <div className="p-6 max-w-xl">

      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        {company.logo ? (
          <img src={company.logo} alt={company.name} className="w-16 h-16 rounded-xl border border-gray-100 object-contain bg-gray-50 p-1" />
        ) : (
          <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center">
            <Building2 className="w-8 h-8 text-gray-400" />
          </div>
        )}
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-gray-900">{company.name}</h1>
            {company.verified && <BadgeCheck size={18} className="text-[#6041DC]" />}
          </div>
          <p className="text-sm text-gray-400">{company.industry}</p>
          <div className="flex gap-2 mt-1">
            {company.status === 'Active' && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100">Active</span>
            )}
            {company.hiring && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 border border-blue-100">Hiring</span>
            )}
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-100">
        <Row icon={<MapPin size={14} className="text-red-400" />}   label="Location"  value={company.location} />
        <Row icon={<Users size={14} className="text-violet-500" />} label="Employees" value={company.employees.toLocaleString() + '+'} />
        <Row icon={<Globe size={14} className="text-blue-500" />}   label="Website"   value={company.website} />
        <Row icon={<Phone size={14} className="text-green-500" />}  label="Phone"     value={company.phone} />
        <Row icon={<Mail size={14} className="text-orange-400" />}  label="Email"     value={company.email} />
        <Row icon={<Landmark size={14} className="text-amber-500" />} label="GST"     value={company.gst} />
      </div>

      {/* Description */}
      <p className="mt-4 text-sm text-gray-500 leading-relaxed">{company.description}</p>
    </div>
  );
}

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 text-sm">
      {icon}
      <span className="text-gray-400 w-20 shrink-0">{label}</span>
      <span className="text-gray-800">{value}</span>
    </div>
  );
}