import { Progress } from "antd";
import { StarFilled } from "@ant-design/icons";
import { Rate, Avatar } from 'antd';
import { useState } from "react";
interface ReviewsCompanyProps {
    comp: any;
}

const ratingProgress = [
    { star: 5, percent: 90, color: "#6CC04A" },
    { star: 4, percent: 70, color: "#6CC04A" },
    { star: 3, percent: 50, color: "#FDBA12" },
    { star: 2, percent: 35, color: "#D64541" },
    { star: 1, percent: 15, color: "#D64541" },
];

const getAvatarColor = (name: string) => {
  const firstLetter = name.charAt(0).toUpperCase();

  if ("ABCDE".includes(firstLetter)) return "#DCFCE7";
  if ("FGHIJ".includes(firstLetter)) return "#FEE2E2";
  if ("KLMNO".includes(firstLetter)) return "#DBEAFE";
  if ("PQRST".includes(firstLetter)) return "#FFEDD5";
  if ("UVWXYZ".includes(firstLetter)) return "#F3E8FF";

  return "gray";
};
export default function ReviewsCompany({ comp }: ReviewsCompanyProps) {

    const [showAllReviews, setShowAllReviews] = useState(false);

    return (
        <div className="bg-white p-6 w-300 rounded-lg shadow-md mt-6">
            <div className="flex justify-between items-center ">
                <h1 className="font-bold text-lg">Employee Reviews</h1>
                <span className="text-white p-4 bg-[#155DFC] border border-gray-300  py-1 rounded-2xl">
                    100+ reviews
                </span>
            </div>

            <div className="grid grid-cols-[150px_1fr] mt-15 gap-10">
                <div className="flex flex-col items-center justify-center gap-2 text-[60px] text-gray-800">
                    {comp.overall_rating}
                    <Rate allowHalf disabled defaultValue={4.5} />
                </div>
                <div>
                    {/* progress bars */}
                    <div className="space-y-3 w-70">
                        {ratingProgress.map((item) => (
                            <div key={item.star} className="flex items-center gap-3">
                                <span className="w-2 font-semibold">{item.star}</span>

                                <StarFilled style={{ color: "#FDBA12" }} />

                                <Progress
                                    percent={item.percent}
                                    showInfo={false}
                                    strokeColor={item.color}
                                    trailColor="#E5E7EB"
                                    size="small"
                                    className="flex-1"
                                />
                            </div>
                        ))}
                    </div>



                </div>
            </div>

            {/* reviewers */}
            <div className="mt-10">
                {(showAllReviews ? comp.reviews : comp.reviews.slice(0, 2)).map(
                    (review: any) => (
                        <div
                            key={review.review_id}
                            className="grid grid-cols-[60px_1fr_100px] gap-4 py-3 border-b border-gray-200 items-start"
                        >
                            {/* Avatar */}
                            <div className="flex justify-center">
                                <Avatar
                                    size={50}
                                    style={{
                                        backgroundColor: getAvatarColor(review.reviewer_name),
                                        color: "black",
                                        fontWeight: "bold",
                                    }}
                                >
                                    {review.reviewer_name
                                        .split(" ")
                                        .map((word: string) => word[0])
                                        .join("")
                                        .slice(0, 2)}
                                </Avatar>
                            </div>

                            {/* Name, Role, Rating */}
                            <div className="space-y-1">
                                <div className="flex items-center">
                                    <h2 className="text-sm font-semibold">
                                        {review.reviewer_name}
                                    </h2>
                                    <span className="text-xs text-gray-500 justify-end ml-10">
                                        {review.days}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-500">
                                    {review.reviewer_role}
                                </p>

                                <Rate
                                    disabled
                                    value={review.rating}
                                    style={{ fontSize: "16px" }}
                                />

                                <div className="text-xs text-gray-500">
                                    {review.description}
                                </div>

                            </div>

                            {/* Review Time */}
                            {/* <div className="flex justify-end">
                                <span className="text-xs text-gray-500">
                                    {review.reviewed_at}
                                </span>
                            </div> */}
                        </div>
                    )
                )}

                {comp.reviews.length > 2 && (
                    <div className="flex justify-start mt-4">
                        <button
                            onClick={() => setShowAllReviews(!showAllReviews)}
                            className="text-amber-600 font-medium hover:scale-105 transition-transform duration-200 border border-amber-500 px-4 py-2 rounded-lg hover:bg-amber-50"
                        >
                            {showAllReviews ? "View Less" : "View More Reviews"}
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
};
//  <div className="flex justify-end text-xs text-gray-500">
//                                     {review.days}
//                                 </div>