import { Users } from "lucide-react";

interface OverviewCompanyProps {
    comp: any;
}

export default function OverviewCompany({ comp }: OverviewCompanyProps) {
    return (
        <div className="bg-white p-6 w-300 rounded-lg shadow-md mt-6">
            <div className="flex items-center gap-4">
                <h1 className="text-xl font-bold">About {comp.name}</h1>
                <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-green-400 bg-green-50 text-green-600 text-sm font-medium">
                    <Users size={16} />
                    Active
                </span>


            </div>
            <div> <p className="text-gray-600 mt-8">
                {comp.about_company}
            </p></div>

            <div className="mt-8 grid grid-cols-[160px_1fr] gap-4 text-sm">
                <span className="font-bold text-gray-700">Headquarters</span>
                <span className="text-gray-600">{comp.location}</span>

                <span className="font-bold text-gray-700">Industry</span>
                <span className="text-gray-600">{comp.industry}</span>

                <span className="font-bold text-gray-700">Company Size</span>
                <span className="text-gray-600">{comp.employees}</span>

                <span className="font-bold text-gray-700">Founded</span>
                <span className="text-gray-600">{comp.founded}</span>

                <span className="font-bold text-gray-700">Type</span>
                <span className="text-gray-600">{comp.type}</span>
            </div>
            {/* button */}
            <div>
                <button
                    onClick={() => window.open(comp.website, "_blank")}
                    className="bg-blue-500 mt-8 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
                >
                    Visit Website
                </button>
            </div>


        </div>
    )
};