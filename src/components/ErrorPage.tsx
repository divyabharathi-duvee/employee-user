import bgImg from "../../src/assets/Image/errorpage.png";
import empImg from "../../src/assets/Image/errorimagefinal.png";
import { Link } from "react-router-dom";
export default function ErrorPage() {


    return (
        <div className="flex">
            <div style={{
                backgroundImage: `url(${bgImg})`, width: "100%", backgroundColor: "#F6F7F9", height: "100vh",
                backgroundRepeat: "no-repeat", backgroundPosition: "center", backgroundSize: "100%"
            }}>
                <div className="p-6">
                    <img
                        src={empImg}
                        width={200}
                        alt="error image not found" />
                </div>

                <p className="flex text-black-700  text-[50px] ml-190 ">Page not Found</p>
                <p className="ml-130 text-[25px]">We couldn't find the page you requested.
                    Please check the URL or return to the homepage.</p>
                <button className="flex bg-[#98FFB5] p-3 ml-210 mt-10">
                    <Link to="/employee/login">
                        Go to Login
                    </Link>
                </button>
                <button className="flex bg-[#98FFB5] p-3 ml-210 mt-10">
                    <Link to="/employee/dashboard">
                        Go to Dashboard
                    </Link>
                </button>
            </div>
        </div>
    )
};