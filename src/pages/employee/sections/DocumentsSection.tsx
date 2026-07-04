import { useState } from 'react';
import {
  FolderOpen, Building2, GraduationCap, Upload, Plus,
  Trash2, Check, AlertCircle, Paperclip,
  ChevronDown, CreditCard, ShieldCheck,
} from 'lucide-react';
import { Card } from '../../../components/Card';

const BANKING_KEY = 'employee_banking_info';
const CUSTOM_DOCS_KEY = 'employee_custom_docs';
const COMMON_DOCS_KEY = 'employee_common_docs';

const COMMON_DOC_TYPES = [
  { key: 'aadhaar',          label: 'Aadhaar Card',      description: '12-digit UIDAI unique identity proof', required: true  },
  { key: 'pan',              label: 'PAN Card',           description: 'Income Tax Permanent Account Number',  required: false },
  { key: 'voter_id',         label: 'Voter ID',           description: 'Election Commission of India card',    required: false },
  { key: 'driving_license',  label: 'Driving License',    description: 'Motor Vehicles Department license',     required: false },
  { key: 'ration_card',      label: 'Ration Card',        description: 'Public Distribution System card',      required: false },
] as const;

interface BankingInfo {
  uanNumber: string;
  accountNumber: string;
  ifscCode: string;
  panNumber: string;
  documentUploaded: boolean;
  documentName?: string;
}

interface CommonDoc {
  key: string;
  label: string;
  fileName?: string;
  fileExt?: string;
  fileSize?: string;
  uploaded: boolean;
}

interface CustomDoc {
  id: string;
  name: string;
  fileName?: string;
  fileExt?: string;
  fileSize?: string;
  uploaded: boolean;
}

const getInitialBanking = (): BankingInfo => {
  try {
    return (
      JSON.parse(localStorage.getItem(BANKING_KEY) || 'null') || {
        uanNumber: '',
        accountNumber: '',
        ifscCode: '',
        panNumber: '',
        documentUploaded: false,
      }
    );
  } catch {
    return { uanNumber: '', accountNumber: '', ifscCode: '', panNumber: '', documentUploaded: false };
  }
};

const getInitialCustomDocs = (): CustomDoc[] => {
  try {
    return JSON.parse(localStorage.getItem(CUSTOM_DOCS_KEY) || '[]');
  } catch {
    return [];
  }
};

const getInitialCommonDocs = (): CommonDoc[] => {
  try {
    return JSON.parse(localStorage.getItem(COMMON_DOCS_KEY) || '[]');
  } catch {
    return [];
  }
};

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1048576).toFixed(1)} MB`;
};

const getExtColor = (ext: string) => {
  const e = ext.toLowerCase();
  if (e === 'pdf') return 'bg-red-100 text-red-700';
  if (['doc', 'docx'].includes(e)) return 'bg-blue-100 text-blue-700';
  if (['xls', 'xlsx', 'csv'].includes(e)) return 'bg-green-100 text-green-700';
  if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(e)) return 'bg-purple-100 text-purple-700';
  if (['ppt', 'pptx'].includes(e)) return 'bg-orange-100 text-orange-700';
  if (['zip', 'rar', '7z'].includes(e)) return 'bg-yellow-100 text-yellow-700';
  return 'bg-gray-100 text-gray-600';
};

export const DocumentsSection = () => {
  const [activeTab, setActiveTab] = useState<'banking' | 'education' | 'custom'>('banking');

  const [banking, setBanking] = useState<BankingInfo>(getInitialBanking);
  const [bankingSaved, setBankingSaved] = useState(false);
  const [bankingErrors, setBankingErrors] = useState<Partial<Record<string, string>>>({});

  const [customDocs, setCustomDocs] = useState<CustomDoc[]>(getInitialCustomDocs);
  const [newDocName, setNewDocName] = useState('');
  const [addingDoc, setAddingDoc] = useState(false);

  const [commonDocs, setCommonDocs] = useState<CommonDoc[]>(getInitialCommonDocs);
  const [showDocDropdown, setShowDocDropdown] = useState(false);

  const availableTypes = COMMON_DOC_TYPES.filter(t => !commonDocs.find(d => d.key === t.key));

  const handleAddCommonDoc = (key: string) => {
    const typeInfo = COMMON_DOC_TYPES.find(t => t.key === key)!;
    const newDoc: CommonDoc = { key, label: typeInfo.label, uploaded: false };
    const updated = [...commonDocs, newDoc];
    setCommonDocs(updated);
    localStorage.setItem(COMMON_DOCS_KEY, JSON.stringify(updated));
    setShowDocDropdown(false);
  };

  const handleCommonDocUpload = (key: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const ext = file.name.split('.').pop() || '';
      const updated = commonDocs.map(d =>
        d.key === key
          ? { ...d, uploaded: true, fileName: file.name, fileExt: ext, fileSize: formatFileSize(file.size) }
          : d
      );
      setCommonDocs(updated);
      localStorage.setItem(COMMON_DOCS_KEY, JSON.stringify(updated));
    }
  };

  const handleDeleteCommonDoc = (key: string) => {
    const updated = commonDocs.filter(d => d.key !== key);
    setCommonDocs(updated);
    localStorage.setItem(COMMON_DOCS_KEY, JSON.stringify(updated));
  };

  const validateBanking = () => {
    const errors: Partial<Record<string, string>> = {};
    if (!banking.uanNumber.trim()) errors.uanNumber = 'UAN Number is required';
    if (!banking.accountNumber.trim()) errors.accountNumber = 'Account Number is required';
    if (!banking.ifscCode.trim()) {
      errors.ifscCode = 'IFSC Code is required';
    } else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(banking.ifscCode.toUpperCase())) {
      errors.ifscCode = 'Invalid IFSC format (e.g. SBIN0001234)';
    }
    if (!banking.panNumber.trim()) {
      errors.panNumber = 'PAN Number is required';
    } else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(banking.panNumber.toUpperCase())) {
      errors.panNumber = 'Invalid PAN format (e.g. ABCDE1234F)';
    }
    setBankingErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveBanking = () => {
    if (!validateBanking()) return;
    localStorage.setItem(BANKING_KEY, JSON.stringify(banking));
    setBankingSaved(true);
    setTimeout(() => setBankingSaved(false), 3000);
  };

  const handleBankingDocUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setBanking(prev => ({ ...prev, documentUploaded: true, documentName: file.name }));
  };

  const handleAddDoc = () => {
    if (!newDocName.trim()) return;
    const doc: CustomDoc = { id: Date.now().toString(), name: newDocName.trim(), uploaded: false };
    const updated = [...customDocs, doc];
    setCustomDocs(updated);
    localStorage.setItem(CUSTOM_DOCS_KEY, JSON.stringify(updated));
    setNewDocName('');
    setAddingDoc(false);
  };

  const handleCustomDocUpload = (docId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const ext = file.name.split('.').pop() || '';
      const updated = customDocs.map(d =>
        d.id === docId
          ? { ...d, uploaded: true, fileName: file.name, fileExt: ext, fileSize: formatFileSize(file.size) }
          : d
      );
      setCustomDocs(updated);
      localStorage.setItem(CUSTOM_DOCS_KEY, JSON.stringify(updated));
    }
  };

  const handleDeleteDoc = (docId: string) => {
    const updated = customDocs.filter(d => d.id !== docId);
    setCustomDocs(updated);
    localStorage.setItem(CUSTOM_DOCS_KEY, JSON.stringify(updated));
  };

  const isBankingComplete =
    banking.uanNumber && banking.accountNumber && banking.ifscCode && banking.panNumber;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          {/* <FolderOpen className="w-7 h-7 text-blue-600" /> */}
           Employee Documents
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Manage your banking details, common requirements, and custom documents
        </p>
      </div>

      {/* Folder Tab Navigation */}
      <div className="flex flex-wrap gap-1 bg-gray-100 p-1 rounded-xl w-fit">
        <button
          onClick={() => setActiveTab('banking')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'banking'
              ? 'bg-white text-gray-900 shadow'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <Building2 className="w-4 h-4" />
          Banking Information
          <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-red-100 text-red-600 font-semibold">
            Required
          </span>
        </button>
        <button
          onClick={() => setActiveTab('education')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'education'
              ? 'bg-white text-gray-900 shadow'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          Common Requirements
        </button>
        <button
          onClick={() => setActiveTab('custom')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'custom'
              ? 'bg-white text-gray-900 shadow'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <Paperclip className="w-4 h-4" />
          Custom Documents
        </button>
      </div>

      {/* ── BANKING TAB ── */}
      {activeTab === 'banking' && (
        <div className="space-y-5">
          {/* Mandatory Notice */}
          <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800">
              <span className="font-semibold">Banking information is mandatory.</span>{' '}
              Required for salary processing and PF/ESI compliance.
            </p>
          </div>

          <Card>
            <div className="space-y-5">
              {/* Card Header */}
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-blue-600" /> Banking Details
                </h2>
                {isBankingComplete && (
                  <span className="flex items-center gap-1 text-xs text-green-700 bg-green-100 px-2.5 py-1 rounded-full font-medium">
                    <Check className="w-3 h-3" /> Complete
                  </span>
                )}
              </div>

              {/* 2-col responsive grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* UAN Number */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    UAN Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={banking.uanNumber}
                    onChange={e => {
                      setBanking(p => ({ ...p, uanNumber: e.target.value }));
                      setBankingErrors(p => ({ ...p, uanNumber: '' }));
                    }}
                    placeholder="e.g. 100123456789"
                    className={`w-full px-3 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                      bankingErrors.uanNumber ? 'border-red-400 bg-red-50' : 'border-gray-200'
                    }`}
                  />
                  {bankingErrors.uanNumber && (
                    <p className="text-xs text-red-500 mt-1">{bankingErrors.uanNumber}</p>
                  )}
                </div>

                {/* Account Number */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Account Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={banking.accountNumber}
                    onChange={e => {
                      setBanking(p => ({ ...p, accountNumber: e.target.value }));
                      setBankingErrors(p => ({ ...p, accountNumber: '' }));
                    }}
                    placeholder="e.g. 0012345678901"
                    className={`w-full px-3 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                      bankingErrors.accountNumber ? 'border-red-400 bg-red-50' : 'border-gray-200'
                    }`}
                  />
                  {bankingErrors.accountNumber && (
                    <p className="text-xs text-red-500 mt-1">{bankingErrors.accountNumber}</p>
                  )}
                </div>

                {/* IFSC Code */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    IFSC Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={banking.ifscCode}
                    onChange={e => {
                      setBanking(p => ({ ...p, ifscCode: e.target.value.toUpperCase() }));
                      setBankingErrors(p => ({ ...p, ifscCode: '' }));
                    }}
                    placeholder="e.g. SBIN0001234"
                    className={`w-full px-3 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase tracking-widest transition-colors ${
                      bankingErrors.ifscCode ? 'border-red-400 bg-red-50' : 'border-gray-200'
                    }`}
                  />
                  {bankingErrors.ifscCode && (
                    <p className="text-xs text-red-500 mt-1">{bankingErrors.ifscCode}</p>
                  )}
                </div>

                {/* PAN Number */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    PAN Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={banking.panNumber}
                    onChange={e => {
                      setBanking(p => ({ ...p, panNumber: e.target.value.toUpperCase() }));
                      setBankingErrors(p => ({ ...p, panNumber: '' }));
                    }}
                    placeholder="e.g. ABCDE1234F"
                    className={`w-full px-3 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase tracking-widest transition-colors ${
                      bankingErrors.panNumber ? 'border-red-400 bg-red-50' : 'border-gray-200'
                    }`}
                  />
                  {bankingErrors.panNumber && (
                    <p className="text-xs text-red-500 mt-1">{bankingErrors.panNumber}</p>
                  )}
                </div>
              </div>

              {/* Bank Document Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Bank Document{' '}
                  <span className="text-gray-400 text-xs font-normal">(Passbook / Cancelled Cheque)</span>
                </label>
                <label
                  className={`flex items-center gap-3 px-4 py-3 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${
                    banking.documentUploaded
                      ? 'border-green-400 bg-green-50 hover:bg-green-100'
                      : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
                  }`}
                >
                  <input
                    type="file"
                    className="hidden"
                    onChange={handleBankingDocUpload}
                  />
                  {banking.documentUploaded ? (
                    <>
                      <div className="w-9 h-9 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Check className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-green-700">Document uploaded</p>
                        <p className="text-xs text-green-600 truncate max-w-xs">{banking.documentName}</p>
                      </div>
                      <span className="ml-auto text-xs text-green-600 underline">Replace</span>
                    </>
                  ) : (
                    <>
                      <div className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Upload className="w-5 h-5 text-gray-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-700">Click to upload</p>
                        <p className="text-xs text-gray-400">PDF, JPG, PNG (max 5 MB)</p>
                      </div>
                    </>
                  )}
                </label>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between flex-wrap gap-3 pt-2 border-t border-gray-100">
                <p className="text-xs text-gray-400">
                  <span className="text-red-500">*</span> All fields are mandatory
                </p>
                <button
                  onClick={handleSaveBanking}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    bankingSaved
                      ? 'bg-green-600 text-white'
                      : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  {bankingSaved ? (
                    <>
                      <Check className="w-4 h-4" /> Saved!
                    </>
                  ) : (
                    'Save Banking Info'
                  )}
                </button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* ── COMMON REQUIREMENTS TAB ── */}
      {activeTab === 'education' && (
        <div className="space-y-4">

          {/* Click-outside backdrop for dropdown */}
          {showDocDropdown && (
            <div className="fixed inset-0 z-[5]" onClick={() => setShowDocDropdown(false)} />
          )}

          {/* Tab Header */}
          <div className="flex items-start justify-between flex-wrap gap-3">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Common Requirements</h2>
              <p className="text-sm text-gray-500 mt-0.5">
                Select a document type, then upload the corresponding file
              </p>
            </div>

            {/* Dropdown trigger */}
            <div className="relative z-10">
              <button
                onClick={() => setShowDocDropdown(p => !p)}
                disabled={availableTypes.length === 0}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700
                           disabled:opacity-40 disabled:cursor-not-allowed
                           text-white rounded-xl text-sm font-medium transition-colors"
              >
                <Plus className="w-4 h-4" />
                Select Document
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showDocDropdown ? 'rotate-180' : ''}`} />
              </button>

              {showDocDropdown && (
                <div className="absolute right-0 top-full mt-1.5 w-68 bg-white border border-gray-200
                               rounded-xl shadow-xl z-20 overflow-hidden"
                     style={{ minWidth: '260px' }}>
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-4 pt-3 pb-1">
                    Available Documents
                  </p>
                  {availableTypes.map(type => (
                    <button
                      key={type.key}
                      onClick={() => handleAddCommonDoc(type.key)}
                      className="w-full flex items-start gap-3 px-4 py-3 hover:bg-blue-50
                                 transition-colors text-left border-t border-gray-100 first:border-0"
                    >
                      <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CreditCard className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">
                          {type.label}
                          {type.required && (
                            <span className="ml-1.5 text-[10px] text-red-500 font-bold">Required</span>
                          )}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">{type.description}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Aadhaar mandatory notice (only when not added yet) */}
          {!commonDocs.find(d => d.key === 'aadhaar') && (
            <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-amber-800">
                <span className="font-semibold">Aadhaar Card is required.</span>{' '}
                Select it from the dropdown above — it is mandatory for all employees.
              </p>
            </div>
          )}

          {/* Empty state */}
          {commonDocs.length === 0 && (
            <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-12 text-center">
              <ShieldCheck className="w-12 h-12 text-gray-200 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">No identity documents added yet</p>
              <p className="text-gray-400 text-sm mt-1">
                Click <span className="font-medium text-gray-500">"Select Document"</span> to add Aadhaar, PAN, Voter ID, or other ID proofs
              </p>
            </div>
          )}

          {/* All-added notice */}
          {availableTypes.length === 0 && commonDocs.length > 0 && (
            <div className="flex items-center gap-2 px-4 py-3 bg-green-50 border border-green-200 rounded-xl">
              <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
              <p className="text-sm text-green-800 font-medium">All available document types have been added.</p>
            </div>
          )}

          {/* Document cards */}
          <div className="space-y-3">
            {commonDocs.map(doc => {
              const typeInfo = COMMON_DOC_TYPES.find(t => t.key === doc.key)!;
              return (
                <div
                  key={doc.key}
                  className="bg-white border border-gray-200 rounded-2xl p-4 hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-center gap-3 flex-wrap sm:flex-nowrap">

                    {/* Icon */}
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      doc.uploaded ? 'bg-green-100' : 'bg-orange-50'
                    }`}>
                      <CreditCard className={`w-5 h-5 ${doc.uploaded ? 'text-green-600' : 'text-orange-400'}`} />
                    </div>

                    {/* Label + description + upload status */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-semibold text-gray-900 text-sm">{doc.label}</p>
                        {typeInfo.required && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-red-100 text-red-600 font-semibold">
                            Required
                          </span>
                        )}
                        {doc.uploaded && (
                          <span className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full bg-green-100 text-green-700 font-semibold">
                            <Check className="w-2.5 h-2.5" /> Uploaded
                          </span>
                        )}
                        {doc.fileExt && (
                          <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold uppercase ${getExtColor(doc.fileExt)}`}>
                            {doc.fileExt}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">{typeInfo.description}</p>
                      <div className="flex items-center gap-1.5 mt-1 text-xs">
                        {doc.uploaded ? (
                          <>
                            <Check className="w-3 h-3 text-green-600" />
                            <span className="text-green-600 truncate max-w-[200px]">{doc.fileName}</span>
                            {doc.fileSize && <span className="text-gray-400">· {doc.fileSize}</span>}
                          </>
                        ) : (
                          <span className="text-gray-400">No file uploaded — only {doc.label} accepted here</span>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 flex-shrink-0 ml-auto">
                      <label className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                                        cursor-pointer transition-colors ${
                        doc.uploaded
                          ? 'bg-green-50 text-green-700 hover:bg-green-100'
                          : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                      }`}>
                        <input
                          type="file"
                          className="hidden"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={e => handleCommonDocUpload(doc.key, e)}
                        />
                        <Upload className="w-3.5 h-3.5" />
                        {doc.uploaded ? 'Replace' : 'Upload File'}
                      </label>
                      <button
                        onClick={() => handleDeleteCommonDoc(doc.key)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                        title="Remove document"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* ── CUSTOM DOCUMENTS TAB ── */}
      {activeTab === 'custom' && (
        <div className="space-y-4">
          {/* Tab Header */}
          <div className="flex items-start justify-between flex-wrap gap-3">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Custom Documents</h2>
              <p className="text-sm text-gray-500 mt-0.5">
                Upload any document — name it yourself, all file types accepted
              </p>
            </div>
            <button
              onClick={() => setAddingDoc(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-colors"
            >
              <Plus className="w-4 h-4" /> Add Document
            </button>
          </div>

          {/* Accepted types chips */}
          <div className="flex flex-wrap gap-1.5">
            {['PDF', 'DOC', 'DOCX', 'XLS', 'XLSX', 'PPT', 'JPG', 'PNG', 'ZIP', 'Any type...'].map(t => (
              <span key={t} className="text-[11px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 font-medium">
                {t}
              </span>
            ))}
          </div>

          {/* Add Document Form */}
          {addingDoc && (
            <Card>
              <div className="space-y-3">
                <h3 className="font-semibold text-gray-900">New Document</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Document Name
                  </label>
                  <input
                    autoFocus
                    type="text"
                    value={newDocName}
                    onChange={e => setNewDocName(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleAddDoc()}
                    placeholder="e.g. Offer Letter, ID Proof, Experience Certificate, NOC..."
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex gap-2 justify-end">
                  <button
                    onClick={() => { setAddingDoc(false); setNewDocName(''); }}
                    className="px-4 py-2 text-sm text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddDoc}
                    disabled={!newDocName.trim()}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-xl text-sm font-medium transition-colors"
                  >
                    <Plus className="w-4 h-4" /> Add
                  </button>
                </div>
              </div>
            </Card>
          )}

          {/* Empty State */}
          {customDocs.length === 0 && !addingDoc && (
            <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-12 text-center">
              <Paperclip className="w-12 h-12 text-gray-200 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">No documents added yet</p>
              <p className="text-gray-400 text-sm mt-1">
                Click "Add Document" to upload any type of file
              </p>
            </div>
          )}

          {/* Documents List */}
          {customDocs.length > 0 && (
            <div className="space-y-3">
              {customDocs.map(doc => (
                <div
                  key={doc.id}
                  className="bg-white border border-gray-200 rounded-2xl p-4 hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-center gap-3 flex-wrap sm:flex-nowrap">
                    {/* Icon */}
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        doc.uploaded ? 'bg-indigo-100' : 'bg-gray-100'
                      }`}
                    >
                      <Paperclip
                        className={`w-5 h-5 ${doc.uploaded ? 'text-indigo-600' : 'text-gray-400'}`}
                      />
                    </div>

                    {/* Name + meta */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-medium text-gray-900 text-sm truncate">{doc.name}</p>
                        {doc.fileExt && (
                          <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold uppercase ${getExtColor(doc.fileExt)}`}>
                            {doc.fileExt}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-0.5 text-xs text-gray-500">
                        {doc.uploaded ? (
                          <>
                            <Check className="w-3 h-3 text-green-600" />
                            <span className="text-green-600 truncate max-w-[180px]">{doc.fileName}</span>
                            {doc.fileSize && (
                              <span className="text-gray-400">· {doc.fileSize}</span>
                            )}
                          </>
                        ) : (
                          <span>No file uploaded</span>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 flex-shrink-0 ml-auto">
                      <label
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                          doc.uploaded
                            ? 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                            : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                        }`}
                      >
                        <input
                          type="file"
                          className="hidden"
                          onChange={e => handleCustomDocUpload(doc.id, e)}
                        />
                        <Upload className="w-3.5 h-3.5" />
                        {doc.uploaded ? 'Replace' : 'Upload'}
                      </label>
                      <button
                        onClick={() => handleDeleteDoc(doc.id)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                        title="Remove document"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
