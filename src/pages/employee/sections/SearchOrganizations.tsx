import { Building2, Search, Eye, Landmark, MapPin, Phone, Users, CircleCheck } from 'lucide-react';
import { companies } from '../../../constants/companies';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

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
    <div className="min-h-screen bg-gray-50 p-6">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Search Company</h1>
        <p className="text-gray-400 text-sm mt-1">Find your companies here...</p>
      </div>


      {/* Search bar */}
      <div className="relative mb-6 max-w-xl">
        <Search
          className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
        />
        <input
          placeholder="Search Company"
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded
                     text-sm text-gray-800 placeholder:text-gray-400
                     focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400
                     transition-all shadow-sm"
          value={data}
          onChange={(e) => setData(e.target.value)}
        />
      </div>


      {/* Empty states */}
      {data.trim() === "" ? (
        <div className="flex flex-col items-center justify-center bg-white rounded
                       border border-gray-100 py-20 text-center">
          <div className="w-14 h-14 rounded bg-gray-50 border border-gray-100
                         flex items-center justify-center mb-4">
            <Building2 className="w-6 h-6 text-gray-300" />
          </div>
          <p className="text-gray-700 font-medium text-sm">No companies yet</p>
          <p className="text-gray-400 text-xs mt-1">Start typing to search for a company</p>
        </div>
      ) : filteredCompany.length === 0 ? (
        <div className="flex flex-col items-center justify-center bg-white rounded
                       border border-gray-100 py-20 text-center">
          <p className="text-gray-600 font-medium text-sm">No companies found</p>
          <p className="text-gray-400 text-xs mt-1">Try a different search term</p>
        </div>
      ) : null}

      {/* Company cards */}
      <div className="flex flex-col gap-3">
        {filteredCompany.map((filtercompany) => (
          <div
            key={filtercompany.id}
            className="bg-white border border-gray-100 rounded p-4
                         flex items-center justify-between gap-4
                         hover:border-gray-200 hover:shadow-sm transition-all"
          >
            {/* Logo + info */}
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-14 h-14 shrink-0 rounded border border-gray-100
                           bg-gray-50 flex items-center justify-center overflow-hidden">
                {filtercompany.logo ? (
                  <img
                    src={filtercompany.logo}
                    alt={filtercompany.name}
                    className="w-10 h-10 object-contain"
                  />
                ) : (
                  <Building2 className="w-6 h-6 text-gray-300" />
                )}
              </div>

              <div className="min-w-0">
                <h2 className="text-sm font-semibold text-gray-900 truncate">
                  {filtercompany.name}
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">{filtercompany.industry}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="flex items-center gap-1 text-xs text-gray-400">
                    <MapPin size={12} className="text-red-400 fill-current shrink-0" />
                    {filtercompany.location}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-gray-400">
                    <Landmark size={12} className="text-amber-400 shrink-0" />
                    {filtercompany.gst}
                  </span>
                </div>
              </div>
            </div>

            {/* Meta */}
            <div className="hidden sm:flex flex-col gap-1.5 shrink-0">
              <span className="flex items-center gap-1.5 text-xs text-gray-500">
                <Phone size={12} className="text-blue-500 shrink-0" />
                {filtercompany.phone}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-gray-500">
                <Users size={12} className="text-violet-500 shrink-0" />
                {filtercompany.employees} employees
              </span>
              <span className="flex items-center gap-1 text-xs font-medium text-emerald-600
                           bg-emerald-50 border border-emerald-100 rounded-full px-2 py-0.5 w-fit mt-0.5">
                <CircleCheck size={11} />
                Active
              </span>
            </div>

            {/* CTA */}
            <button
              className="shrink-0 flex items-center gap-1.5 px-4 py-2 rounded
                         bg-violet-600 hover:bg-violet-700 active:scale-95
                         text-white text-xs font-medium transition-all"
              onClick={() => {
                console.log(filtercompany.name,"clicked");
                // router(`/employee-detials/${filtercompany.id}`)
            }}
            >
              <Eye size={14} />
              View profile
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};