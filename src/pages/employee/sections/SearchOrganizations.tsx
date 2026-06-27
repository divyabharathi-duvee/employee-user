import { Building2, Search, Eye, Landmark, MapPin, Phone, Users, CircleCheck } from 'lucide-react';
import { companies } from '../../../constants/companies';
import { useState } from 'react';
import {  useNavigate } from 'react-router-dom';

export default function SearchOrganizations() {

    const [data, setData] = useState("");
    const router = useNavigate();


    const getLogoColor = (logo: string) => {
        const firstLetter = logo.charAt(0).toUpperCase();

        if (['A', 'B', 'C', 'D'].includes(firstLetter))
            return 'bg-[#C9C3F5]';

        if (['E', 'F', 'G', 'H'].includes(firstLetter))
            return 'bg-[#F5C3A3]';

        if (['I', 'J', 'K', 'L'].includes(firstLetter))
            return 'bg-[#A3F5D4]';

        if (['M', 'N', 'O', 'P'].includes(firstLetter))
            return 'bg-[#A3D4F5]';

        if (['Q', 'R', 'S', 'T'].includes(firstLetter))
            return 'bg-[#F5A3C3]';

        return 'bg-gray-300';
    };

    const filteredCompany =
        data.trim() === ""
            ? []
            : companies.filter((filterCompany) =>
                filterCompany.name.toLowerCase().includes(data.toLowerCase())
            );

    return (
        <div>
            <div className='grid px-3'>
                <div className=''>
                    <h1 className='text-2xl font-bold'>Search Company</h1>
                    <p className='text-[#757D8B] text-sm'>Find your Companies here...</p>
                </div>

                <div className='relative mt-8'>
                    <Search
                        className='absolute left-3 top-[50%] -translate-y-1/2
                 w-4 h-4 text-[#155DFC]  pointer-events-none '
                    />
                    <input
                        placeholder="Search Company"
                        className='text-black pl-9 pr-4 py-2.5 w-150 rounded-lg shadow focus:outline-none'
                        value={data}
                        onChange={(e) => setData(e.target.value)} />
                </div>
            </div>

            {data.trim() === "" ? (
                <div className="bg-white min-h-screen rounded-2xl border border-gray-200 p-12 mt-10 ml-2 text-center">
                    <Building2 className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                    <p className="text-gray-500 font-medium">No Companies Yet</p>
                    <p className="text-gray-400 text-sm mt-1">Go search for a company</p>
                </div>
            ) : filteredCompany.length === 0 ? (
                <div className="bg-white rounded-2xl border border-gray-200 p-12 mt-10 ml-2 text-center">
                    <p className="text-gray-500 font-medium">No Companies Found</p>
                </div>
            ) : null}

            {/* Company card */}

            {/*new  */}
            <div>
                {filteredCompany.map((filtercompany) => (
                    <div
                        key={filtercompany.id}
                        className='bg-white  text-sm flex w-210 justify-between items-center shadow-xl mt-10 ml-2 rounded-2xl p-3'>

                        {/* logo */}
                        <div className='flex gap-3 items-center'>
                            <div className={`h-15 w-15   rounded-lg flex items-center justify-center text-black text-xl font-bold ${getLogoColor(filtercompany?.logo)}`}>
                                <img src="" alt="" />
                                {filtercompany?.logo}
                            </div>
                            <div className='flex flex-col gap-1'>
                                <h1 className='text-lg font-bold'>{filtercompany.name}</h1>
                                <p>{filtercompany.industry}</p>
                                <span className='flex gap-1'><MapPin size={14} className='text-[#DE3E3E] mt-1' /> {filtercompany.location}</span>
                                <span className='flex gap-1'><Landmark size={14} className='text-[#FFAE6E]
                                mt-1' /> {filtercompany.gst}</span>

                            </div>
                        </div>
                        {/* data */}

                        <div className='flex flex-col gap-1'>
                            <p className='flex gap-2'><Phone size={14} className='text-[#155DFC] mt-1' />{filtercompany.phone}</p>
                            <p className='flex gap-2'><Users size={14} className='text-[#6041DC] mt-1' />{filtercompany.employees} Employees</p>
                            <p className='border-2 rounded-2xl p-1 border-green-400 text-green-400 text-center flex gap-2 w-30 mt-2'><CircleCheck />Active</p>
                        </div>

                        <div className=''>
                            <button className='flex px-7 py-1 rounded-[5px] gap-1 bg-[#6041DC] text-white font-bold text-sm' onClick={() => router('/searchOrganizations/company')}>
                                <Eye />
                                View Profile
                            </button>
                        </div>
                    </div>
                ))}

            </div>

            {/* new */}

        </div>
    )
};
