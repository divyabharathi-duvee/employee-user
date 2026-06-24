import { Building2, Search } from 'lucide-react';
import { companies } from '../../../constants/companies';
import { useState } from 'react';

export default function SearchOrganizations() {

    const [data, setData] = useState("");
    console.log(setData)
   

    // const getLogoColor = (logo:any) => {
    //     const firstLetter = logo.charAt(0).toUpperCase();

    //     if (['A', 'B', 'C', 'D'].includes(firstLetter))
    //         return 'bg-[#C9C3F5]';

    //     if (['E', 'F', 'G', 'H'].includes(firstLetter))
    //         return 'bg-[#F5C3A3]';

    //     if (['I', 'J', 'K', 'L'].includes(firstLetter))
    //         return 'bg-[#A3F5D4]';

    //     if (['M', 'N', 'O', 'P'].includes(firstLetter))
    //         return 'bg-[#A3D4F5]';

    //     if (['Q', 'R', 'S', 'T'].includes(firstLetter))
    //         return 'bg-[#F5A3C3]';

    //     return 'bg-gray-300';
    // };

   


    return (
        <div>
            <div className='flex justify-between px-3'>
               <div className=''>
                <h1 className='text-2xl font-bold'>Search Company</h1>
                <p className='text-[#757D8B] text-sm'>Find your Companies here...</p>
               </div>

                <div className='relative'>
                    <Search
                        className='absolute left-3 top-[40%] -translate-y-1/2
                 w-4 h-4 text-black pointer-events-none'
                    />
                    <input
                        placeholder="Search Company"
                        className='text-black pl-9 pr-4 py-2.5 w-100 
                 rounded-lg shadow focus:outline-none'
                 type='text'
                 value={data}
                 onChange={(e) => console.log(e.target.value)}/>
                </div>
            </div>

             <div className="bg-white rounded-2xl border border-gray-200 p-12 mt-50 text-center ">
              <Building2 className="w-12 h-12 text-gray-200 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">No Companies yet</p>
              <p className="text-gray-400 text-sm mt-1">Go search the Company</p>
            </div>

            

        </div>
    )
};

{/* Card */}
            {/* <div>
                <div className='space-y-4 w-200 mt-10 gap-4 shadow'>
                    {companies.map((company) => (
                        <div
                            key={company.id}
                            className='flex items-center justify-between p-6 gap-4 border  rounded-xl'
                        >

                            <div
                                className={`w-20 h-20 rounded-lg flex items-center justify-center text-white font-bold ${getLogoColor(company.logo)}`}
                            >
                                {company.logo}
                            </div>

                            <div>

                                <div className='flex-1 px-6'><h1 className='text-2xl font-semibold'>{company.name}</h1></div>

                                <p>{company.industry} . {company.location}</p>

                                <div className="flex gap-4 mt-2">
                                    <span>👥 {company.employees} Employees</span>
                                    <span>📅 Est. {company.founded}</span>
                                </div>

                                <div className="flex gap-2 mt-2">
                                    <span>🌐 {company.website}</span>
                                </div>

                            </div>
                            <div>
                                <button className='shadow w-30 h-10 hover:bg-[#155DFC]' onClick={() => console.log("Clicked the view button")}>
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div> */}