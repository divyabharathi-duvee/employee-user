import { useNavigate } from "react-router-dom";
import { ChevronLeftIcon, MapPin, ReceiptText, Phone, Mail, BadgeCheck } from 'lucide-react';
import { companies } from '../../../../constants/companies'
import { useParams, } from 'react-router-dom';
import ReviewsCompany from "./Reviews_Company";
import OverviewCompany from "./Overview_Company";
import { useState } from "react";



export default function ViewCompanyDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const company = companies.find((company) => company.id === id);
  const [activeTab, setActiveTab] = useState('overview');

  if (!company) {
    return <div>Company not Found</div>
  }

  return (
    <div>
      {/* button  */}
      <div className=" bg-gray-50 p-6 w-full">
        <button
          onClick={() => navigate('/search-company')}
          className="flex gap-2  border border-[#155DFC] bg-[#155DFC] text-white hover:bg-blue-400 px-4 py-2 rounded-2xl">
          <ChevronLeftIcon />Back to Search Company</button>
      </div>
      {/* company title card */}
      <div className="bg-white p-6 w-300 rounded-lg shadow-md flex gap-4 items-center justify-around">
        <div>
          {/* logo */}
          <img
            src={company.logo}
            alt={company.name}
            className="w-20 h-20 rounded-xl object-contain bg-white p-2"
          />
        </div>

        {/* middle content */}

        <div className="space-y-6">

          {/* Row 1 */}
          <div className=""><h1 className="flex  gap-2 items-center text-2xl font-bold">{company.name}  <BadgeCheck className="fill-sky-500 text-white" size={26} /></h1>
          </div>

          {/* Row 2 */}
          <div>{company.industry}</div>

          {/* Rows 3 & 4 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-amber-700" size={26} />
              {company.location}
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-green-500" size={26} />
              {company.phone}
            </div>

            <div className="flex items-center gap-2">
              <ReceiptText className="w-5 h-5 text-green-500" size={26} />
              {company.gst}
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-violet-500" size={26} />
              {company.email}
            </div>

          </div>

        </div>
        {/* last content */}
        <div className=" flex flex-col gap-4">
          <div className="flex gap-2 justify-between font-semibold border bg-gray-100  border-gray-500 text-black px-4 py-2 rounded-xl">
            {company.employees}+<p className="text-gray-500">Employees</p>
          </div>
          <div className="flex gap-2 justify-between font-semibold border bg-gray-100  border-gray-500 text-black px-4 py-2 rounded-xl">{company.founded} <p className="text-gray-500">Founded</p></div>
          <div className="flex gap-2 justify-between font-semibold border bg-gray-100  border-gray-500 text-black px-4 py-2 rounded-xl">{company.type} <p className="text-gray-500">Type</p></div>

        </div>
      </div>

      {/*  Overview and Review tabs*/}
      <div className="bg-white p-4 w-300 mt-6 rounded-lg shadow-md">
        <div className="flex gap-12 mb-4">
          <button
            onClick={() => { setActiveTab('overview') }}
            className={`px-6 py-3 font-medium transition-all ${activeTab === "overview"
              ? "border-b-2 border-gray-500 text-gray-900"
              : "border-b-2 border-transparent text-gray-500 hover:text-gray-700"
              }`}>
            Overview
          </button>
          <button
            onClick={() => { setActiveTab('reviews') }}
            className={`px-6 py-3 font-medium transition-all ${activeTab === "reviews"
              ? "border-b-2 border-gray-500 text-gray-900"
              : "border-b-2 border-transparent text-gray-500 hover:text-gray-700"
              }`}>
            Reviews
          </button>

        </div>
      </div>
      {activeTab === 'overview' && <OverviewCompany comp={company}/>}
      {activeTab === 'reviews' && <ReviewsCompany comp={company} />}
    </div>
  );
}