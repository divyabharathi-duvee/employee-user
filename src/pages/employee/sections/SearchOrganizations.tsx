import { Building2, Search, Eye, Landmark, MapPin, Phone, Globe, BadgeCheck, X } from 'lucide-react';
import { companies } from '../../../constants/companies';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function formatEmployees(count: number): string {
  if (count >= 100000) return `${(count / 1000).toFixed(0)}K+`;
  if (count >= 1000) return `${(count / 1000).toFixed(0)}K`;
  return count.toString();
}

export default function SearchOrganizations() {
  const [data, setData] = useState("");
  const router = useNavigate();

  const filteredCompany =
    data.trim() === ""
      ? []
      : companies.filter((filterCompany) =>
        filterCompany.name.toLowerCase().includes(data.toLowerCase())
      );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50/40 p-6">

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1.5">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center shadow-sm"
            style={{
              backgroundColor: "#155DFC",
              boxShadow: "0 4px 10px rgba(21, 93, 252, 0.25)",
            }}
          >
            <Building2 className="w-4 h-4 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Search Organizations</h1>
        </div>
        <p className="text-gray-400 text-sm ml-12">Discover companies and explore career opportunities.</p>
      </div>

      {/* Search bar */}
      <div className="relative mb-6 max-w-2xl">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        <input
          placeholder="Search by company name..."
          className="w-full pl-11 pr-10 py-3.5 bg-white border border-gray-200 rounded-xl
                     text-sm text-gray-800 placeholder:text-gray-400
                     focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400
                     transition-all shadow-sm"
          value={data}
          onChange={(e) => setData(e.target.value)}
        />
        {data && (
          <button
            onClick={() => setData("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors text-gray-400 hover:text-gray-600"
          >
            <X size={12} />
          </button>
        )}
      </div>

      {/* Results count */}
      {data.trim() !== "" && filteredCompany.length > 0 && (
        <p className="text-xs text-gray-400 mb-5">
          Found <span className="font-semibold text-blue-600">{filteredCompany.length}</span>{" "}
          {filteredCompany.length === 1 ? "company" : "companies"} for &ldquo;{data}&rdquo;
        </p>
      )}

      {/* Empty state — default */}
      {data.trim() === "" && (
        <div className="flex flex-col items-center justify-center bg-white rounded-2xl border border-gray-100 py-24 text-center shadow-sm">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 border"
            style={{
              background: "linear-gradient(135deg, #EEF4FF 0%, #DCE8FF 100%)",
              borderColor: "#C7D9FF",
            }}
          >
            <Building2 className="w-7 h-7 text-[#155DFC]" />
          </div>
          <p className="text-gray-800 font-semibold text-base">Find your next workplace</p>
          <p className="text-gray-400 text-sm mt-1.5 max-w-xs leading-relaxed">
            Type a company name above to discover organizations and explore open opportunities.
          </p>
        </div>
      )}

      {/* Empty state — no results */}
      {data.trim() !== "" && filteredCompany.length === 0 && (
        <div className="flex flex-col items-center justify-center bg-white rounded-2xl border border-gray-100 py-24 text-center shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-4">
            <Search className="w-7 h-7 text-gray-300" />
          </div>
          <p className="text-gray-800 font-semibold text-base">No results found</p>
          <p className="text-gray-400 text-sm mt-1.5">
            No companies matched &ldquo;<span className="font-medium text-gray-600">{data}</span>&rdquo;
          </p>
        </div>
      )}

      {/* Company cards grid */}
      <div className="flex flex-col gap-4">
        {filteredCompany.map((company) => (
          <div
            key={company.id}
            className="group bg-white border border-gray-100 rounded-2xl p-5
                       hover:border-violet-200 hover:shadow-lg hover:shadow-violet-50/60
                       transition-all duration-200"
          >
            {/* Top row: Logo + Name + Hiring badge */}
            <div className="flex items-start justify-between gap-3 mb-3.5">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 shrink-0 rounded-xl border border-gray-100 bg-gray-50 flex items-center justify-center overflow-hidden">
                  {company.logo ? (
                    <img src={company.logo} alt={company.name} className="w-9 h-9 object-contain" />
                  ) : (
                    <Building2 className="w-5 h-5 text-gray-300" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h2 className="text-sm font-bold text-gray-900 truncate">{company.name}</h2>
                    {company.verified && (
                      <BadgeCheck size={15} className="text-blue-500 shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5 truncate">{company.industry}</p>
                </div>
              </div>
              {company.hiring ? (
                <span className="shrink-0 flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-200 rounded-full px-2.5 py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
                  Hiring
                </span>
              ) : (
                <span className="shrink-0 flex items-center gap-1.5 text-xs font-medium text-gray-400 bg-gray-50 border border-gray-200 rounded-full px-2.5 py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-300 inline-block" />
                  Not Hiring
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-xs text-gray-500 leading-relaxed mb-4 line-clamp-2">
              {company.description}
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="bg-gray-50 rounded-xl px-3 py-2 text-center">
                <p className="text-xs font-bold text-gray-800">{formatEmployees(company.employees)}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">Employees</p>
              </div>
              <div className="bg-gray-50 rounded-xl px-3 py-2 text-center">
                <p className="text-xs font-bold text-gray-800">{company.founded}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">Founded</p>
              </div>
              <div className="bg-gray-50 rounded-xl px-3 py-2 text-center">
                <p className="text-xs font-bold text-gray-800">{company.type}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">Type</p>
              </div>
            </div>

            {/* Meta chips */}
            <div className="flex items-center gap-3 flex-wrap mb-4">
              <span className="flex items-center gap-1 text-xs text-gray-400">
                <MapPin size={11} className="text-red-400 fill-current shrink-0" />
                {company.location}
              </span>
              <span className="flex items-center gap-1 text-xs text-gray-400">
                <Globe size={11} className="text-blue-400 shrink-0" />
                {company.website}
              </span>
              <span className="flex items-center gap-1 text-xs text-gray-400">
                <Landmark size={11} className="text-amber-400 shrink-0" />
                {company.gst}
              </span>
            </div>

            {/* Footer: phone + CTA */}
            <div className="flex items-center justify-between pt-3.5 border-t border-gray-50">
              <span className="flex items-center gap-1.5 text-xs text-gray-400">
                <Phone size={11} className="text-blue-500 shrink-0" />
                {company.phone}
              </span>
              <button
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl
                           bg-violet-600 hover:bg-violet-700 active:scale-95
                           text-white text-xs font-semibold transition-all
                           shadow-sm shadow-violet-200 group-hover:shadow-violet-300"
                onClick={() => router(`/view-comp/${company.id}`)}
              >
                <Eye size={13} />
                View Profile
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
