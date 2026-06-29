import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Globe,
  Users,
  Landmark,
  BadgeCheck,
  Briefcase,
  Calendar,
  ArrowLeft,
  ExternalLink,
} from 'lucide-react';

// ── types ────────────────────────────────────────────────────────────────────

export interface HRContact {
  name: string;
  role: string;
  email: string;
  phone: string;
}

export interface Company {
  id: string;
  name: string;
  logo?: string;
  sector: string;
  industry: string;
  location: string;
  employees: number;
  founded: number;
  type: string;
  status: string;
  website: string;
  email: string;
  phone: string;
  description: string;
  verified: boolean;
  hiring: boolean;
  gst: string;
  hr?: HRContact;
}

// ── helpers ──────────────────────────────────────────────────────────────────

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

const AVATAR_COLORS = [
  '#C0392B', '#E67E22', '#16A085',
  '#8E44AD', '#2980B9', '#27AE60',
  '#D35400', '#2C3E50',
];

function getAvatarColor(name: string): string {
  const hash = name.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

// ── sub-components ────────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-medium uppercase tracking-widest text-[#9CA3AF] mt-5 mb-2">
      {children}
    </p>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-0 text-sm">
      <Icon size={14} className="text-gray-400 shrink-0" />
      <span className="text-gray-400 w-24 shrink-0">{label}</span>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="text-[#6041DC] hover:underline flex items-center gap-1"
        >
          {value}
          <ExternalLink size={11} />
        </a>
      ) : (
        <span className="text-gray-800">{value}</span>
      )}
    </div>
  );
}

// ── main component ────────────────────────────────────────────────────────────

interface ViewCompanyDetailsProps {
  company: Company;
  onBack?: () => void;
}

export default function ViewCompanyDetails({
  company,
  onBack,
}: ViewCompanyDetailsProps) {
  const defaultHR: HRContact = {
    name: 'HR Department',
    role: 'Talent Acquisition',
    email: `careers@${company.website}`,
    phone: company.phone,
  };
  const hr = company.hr ?? defaultHR;

  return (
    <div className="min-h-screen bg-gray-50 p-6 max-w-2xl mx-auto">

      {/* Back button */}
      {onBack && (
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800
                     mb-5 transition-colors"
        >
          <ArrowLeft size={15} />
          Back to results
        </button>
      )}

      {/* Card */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">

        {/* Header */}
        <div className="p-5 flex items-start gap-4 border-b border-gray-100">

          {/* Logo / initials */}
          {company.logo ? (
            <div className="w-16 h-16 shrink-0 rounded-xl border border-gray-100
                            bg-gray-50 overflow-hidden flex items-center justify-center">
              <img
                src={company.logo}
                alt={company.name}
                className="w-12 h-12 object-contain"
              />
            </div>
          ) : (
            <div
              className="w-16 h-16 shrink-0 rounded-xl flex items-center justify-center
                         text-white text-lg font-bold select-none"
              style={{ backgroundColor: getAvatarColor(company.name) }}
            >
              {getInitials(company.name)}
            </div>
          )}

          {/* Name + badges */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-lg font-bold text-gray-900">{company.name}</h1>

              {company.verified && (
                <BadgeCheck size={18} className="text-[#6041DC]" />
              )}

              <span className="flex items-center gap-1 text-xs font-medium px-2 py-0.5
                               rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                {company.status}
              </span>

              {company.hiring && (
                <span className="flex items-center gap-1 text-xs font-medium px-2 py-0.5
                                 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                  <Briefcase size={10} />
                  Hiring
                </span>
              )}
            </div>

            <p className="text-sm text-gray-400 mt-0.5">
              {company.sector} · {company.industry}
            </p>

            <div className="flex flex-wrap gap-3 mt-2">
              <span className="flex items-center gap-1 text-xs text-gray-400">
                <MapPin size={11} className="text-red-400 fill-current" />
                {company.location}
              </span>
              <span className="flex items-center gap-1 text-xs text-gray-400">
                <Calendar size={11} />
                Est. {company.founded}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
                {company.type}
              </span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-5 pb-5">

          {/* About */}
          <SectionLabel>About</SectionLabel>
          <p className="text-sm text-gray-500 leading-relaxed">{company.description}</p>

          {/* Company details */}
          <SectionLabel>Company details</SectionLabel>
          <div>
            <InfoRow icon={Users} label="Employees" value={company.employees.toLocaleString() + '+'} />
            <InfoRow icon={Landmark} label="GST" value={company.gst} />
            <InfoRow
              icon={Globe}
              label="Website"
              value={company.website}
              href={`https://${company.website}`}
            />
          </div>

          {/* Contact */}
          <SectionLabel>Contact</SectionLabel>
          <div>
            <InfoRow icon={Phone} label="Phone" value={company.phone} />
            <InfoRow
              icon={Mail}
              label="Email"
              value={company.email}
              href={`mailto:${company.email}`}
            />
          </div>

          {/* HR Contact */}
          <SectionLabel>HR contact</SectionLabel>
          <div className="bg-gray-50 rounded-xl border border-gray-100 p-4
                          flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center
                         shrink-0 text-sm font-bold text-white"
              style={{ backgroundColor: '#6041DC' }}
            >
              {getInitials(hr.name)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-800">{hr.name}</p>
              <p className="text-xs text-gray-400">{hr.role}</p>
            </div>
            <div className="text-right shrink-0">
              <a
                href={`mailto:${hr.email}`}
                className="text-xs text-[#6041DC] hover:underline block"
              >
                {hr.email}
              </a>
              <p className="text-xs text-gray-400 mt-0.5">{hr.phone}</p>
            </div>
          </div>

          {/* View website CTA */}
          <a
            href={`https://${company.website}`}
            target="_blank"
            rel="noreferrer"
            className="mt-5 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl
                       bg-[#6041DC] hover:bg-[#4f35b8] active:scale-[0.98]
                       text-white text-sm font-medium transition-all"
          >
            <Globe size={15} />
            Visit website
            <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </div>
  );
}