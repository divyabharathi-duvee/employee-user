import { useState } from 'react';
import { Star, Send, CheckCircle, User, Briefcase } from 'lucide-react';
import { Card } from '../../../components/Card';

interface Review {
  id: number;
  reviewer: string;
  role: 'Manager' | 'Peer';
  rating: number;
  comment: string;
  date: string;
  category: string;
}

const RECEIVED_REVIEWS: Review[] = [
  {
    id: 1,
    reviewer: 'Ramesh Kumar (Manager)',
    role: 'Manager',
    rating: 5,
    comment: 'Exceptional dedication and leadership. Delivered the project ahead of schedule with excellent quality.',
    date: '2026-05-01',
    category: 'Q1 2026 Review',
  },
  {
    id: 2,
    reviewer: 'Priya Sharma',
    role: 'Peer',
    rating: 4,
    comment: 'Great team player, always helpful and collaborative. Communication skills are top-notch.',
    date: '2026-04-20',
    category: 'Peer Feedback',
  },
  {
    id: 3,
    reviewer: 'Anil Verma (Manager)',
    role: 'Manager',
    rating: 4,
    comment: 'Consistently meets targets. Could improve on proactive communication during blockers.',
    date: '2026-03-15',
    category: 'Q4 2025 Review',
  },
];

const StarRating = ({ rating, onChange }: { rating: number; onChange?: (r: number) => void }) => (
  <div className="flex items-center gap-1">
    {[1, 2, 3, 4, 5].map((i) => (
      <button
        key={i}
        onClick={() => onChange?.(i)}
        className={onChange ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'}
        disabled={!onChange}
      >
        <Star
          className={`w-5 h-5 ${i <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
        />
      </button>
    ))}
  </div>
);

export const PeerReview = () => {
  const [newRating, setNewRating] = useState(0);
  const [newComment, setNewComment] = useState('');
  const [reviewType, setReviewType] = useState<'Peer' | 'Manager'>('Peer');
  const [submitted, setSubmitted] = useState(false);
  const [givenReviews, setGivenReviews] = useState<Review[]>([]);

  const avgRating = RECEIVED_REVIEWS.reduce((acc, r) => acc + r.rating, 0) / RECEIVED_REVIEWS.length;

  const handleSubmit = () => {
    if (!newComment.trim() || newRating === 0) return;
    const review: Review = {
      id: Date.now(),
      reviewer: 'You',
      role: reviewType,
      rating: newRating,
      comment: newComment.trim(),
      date: new Date().toISOString().split('T')[0],
      category: 'Peer Feedback',
    };
    setGivenReviews(prev => [review, ...prev]);
    setNewRating(0);
    setNewComment('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Peer / Manager Review</h1>
        <p className="text-gray-500 text-sm mt-1">Performance reviews and feedback from your team</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <div className="text-center">
            <p className="text-4xl font-bold text-gray-900">{avgRating.toFixed(1)}</p>
            <StarRating rating={Math.round(avgRating)} />
            <p className="text-xs text-gray-500 mt-1">Average Rating</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-4xl font-bold text-blue-600">{RECEIVED_REVIEWS.length}</p>
            <p className="text-sm font-medium text-gray-700 mt-1">Total Reviews</p>
            <p className="text-xs text-gray-500">Received</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-4xl font-bold text-green-600">{givenReviews.length}</p>
            <p className="text-sm font-medium text-gray-700 mt-1">Reviews Given</p>
            <p className="text-xs text-gray-500">By you</p>
          </div>
        </Card>
      </div>

      {/* Received Reviews */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Reviews Received</h2>
        <div className="space-y-4">
          {RECEIVED_REVIEWS.map((review) => (
            <Card key={review.id}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    review.role === 'Manager' ? 'bg-purple-100' : 'bg-blue-100'
                  }`}>
                    {review.role === 'Manager'
                      ? <Briefcase className="w-5 h-5 text-purple-600" />
                      : <User className="w-5 h-5 text-blue-600" />
                    }
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-gray-900 text-sm">{review.reviewer}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        review.role === 'Manager'
                          ? 'bg-purple-100 text-purple-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {review.role}
                      </span>
                      <span className="text-xs text-gray-400">{review.category}</span>
                    </div>
                    <StarRating rating={review.rating} />
                    <p className="text-sm text-gray-700 mt-2 leading-relaxed">"{review.comment}"</p>
                    <p className="text-xs text-gray-400 mt-2">📅 {formatDate(review.date)}</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Give a Review */}
      <Card>
        <h3 className="font-semibold text-gray-900 mb-5 flex items-center gap-2">
          <Send className="w-5 h-5 text-blue-600" /> Give a Peer Review
        </h3>

        {submitted && (
          <div className="mb-4 flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-4 py-3">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <p className="text-sm text-green-800 font-medium">Review submitted successfully!</p>
          </div>
        )}

        {/* Review type */}
        <div className="flex gap-3 mb-4">
          {(['Peer', 'Manager'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setReviewType(type)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium border-2 transition-all ${
                reviewType === type
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-gray-200 text-gray-500 hover:border-gray-300'
              }`}
            >
              {type} Review
            </button>
          ))}
        </div>

        {/* Rating */}
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700 mb-2">Your Rating</p>
          <StarRating rating={newRating} onChange={setNewRating} />
          {newRating > 0 && (
            <p className="text-xs text-gray-500 mt-1">
              {['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][newRating]}
            </p>
          )}
        </div>

        {/* Comment */}
        <div className="mb-5">
          <p className="text-sm font-medium text-gray-700 mb-2">Your Comment</p>
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Share your honest feedback about your peer's work..."
            rows={4}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={!newComment.trim() || newRating === 0}
          className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-200 disabled:text-gray-400 text-white rounded-xl font-medium transition-colors"
        >
          <Send className="w-4 h-4" />
          Submit Review
        </button>
      </Card>

      {/* Given Reviews */}
      {givenReviews.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Reviews Given by You</h2>
          <div className="space-y-3">
            {givenReviews.map((review) => (
              <Card key={review.id}>
                <div className="flex items-center justify-between">
                  <div>
                    <StarRating rating={review.rating} />
                    <p className="text-sm text-gray-700 mt-2">"{review.comment}"</p>
                    <p className="text-xs text-gray-400 mt-1">📅 {formatDate(review.date)} • {review.role} Review</p>
                  </div>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full ml-3 flex-shrink-0">Submitted</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
