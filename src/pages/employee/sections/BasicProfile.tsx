import { useState } from 'react';
import { User, Phone, Mail, MapPin, Heart, GraduationCap, Languages, CreditCard, Calendar, Pencil, X, Check, Plus } from 'lucide-react';
import { Card } from '../../../components/Card';
import type { Employee } from '../../../types';
import ProfilePage from "../sections/ProfilePage";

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
        <ProfilePage/>
  );
};
