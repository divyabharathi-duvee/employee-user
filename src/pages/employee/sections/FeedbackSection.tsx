import { useState, useEffect } from 'react';
import { Star, Send, Plus, Lightbulb, Heart, AlertCircle, Briefcase, Smile } from 'lucide-react';
import {
  getReviews, addReview,
  type Review,
} from '../../../utils/feedbackStorage';

const CATEGORIES = [
  { value: 'work-culture', label: 'Work Culture', icon: Smile, color: 'text-purple-600', bg: 'bg-purple-50 border-purple-200' },
  { value: 'management', label: 'Management', icon: Briefcase, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-200' },
  { value: 'appreciation', label: 'Appreciation', icon: Heart, color: 'text-green-600', bg: 'bg-green-50 border-green-200' },
  { value: 'suggestion', label: 'Suggestion', icon: Lightbulb, color: 'text-yellow-600', bg: 'bg-yellow-50 border-yellow-200' },
  { value: 'concern', label: 'Concern', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50 border-red-200' },
];

const getCategoryConfig = (value: string) =>
  CATEGORIES.find(c => c.value === value) || CATEGORIES[0];

const formatTime = (iso: string) => {
  const d = new Date(iso);
  const now = new Date();
  const diff = Math.floor((now.getTime() - d.getTime()) / 60000);
  if (diff < 1) return 'Just now';
  if (diff < 60) return `${diff}m ago`;
  if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
};

export const FeedbackSection = () => {
  const employeeUser = JSON.parse(localStorage.getItem('employee_user') || '{}');
  const currentUser: string = employeeUser.name || 'Employee';
  const companyKey: string = employeeUser.companyId || 'default';

  // Reviews state
  const [reviews, setReviews] = useState<Review[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [category, setCategory] = useState('work-culture');
  const [content, setContent] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [filterCat, setFilterCat] = useState('all');

  useEffect(() => {
    setReviews(getReviews(companyKey));
  }, [companyKey]);

  const handlePostReview = () => {
    if (!content.trim()) return;
    const r = addReview(companyKey, { authorName: currentUser, isAnonymous, category, content: content.trim() });
    setReviews(prev => [r, ...prev]);
    setContent('');
    setIsAnonymous(false);
    setShowForm(false);
  };

  const filtered = filterCat === 'all' ? reviews : reviews.filter(r => r.category === filterCat);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Feedback & Reviews</h1>
        <p className="text-gray-500 text-sm mt-1">Share reviews with the organization and read peer feedback</p>
      </div>

      <div className="space-y-4">
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex gap-2 flex-wrap">
            <button onClick={() => setFilterCat('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${filterCat === 'all' ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-200 text-gray-600 hover:border-gray-400'}`}>
              All
            </button>
            {CATEGORIES.map(cat => (
              <button key={cat.value} onClick={() => setFilterCat(cat.value)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${filterCat === cat.value ? `${cat.bg} ${cat.color} border-current` : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
                {cat.label}
              </button>
            ))}
          </div>
          <button onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-colors">
            <Plus className="w-4 h-4" /> Write Review
          </button>
        </div>

        {/* New Review Form */}
        {showForm && (
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-semibold text-gray-900">Share your review with the organization</h3>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {CATEGORIES.map(cat => {
                const Icon = cat.icon;
                return (
                  <button key={cat.value} onClick={() => setCategory(cat.value)}
                    className={`flex flex-col items-center gap-1 py-2.5 rounded-xl border-2 text-xs font-medium transition-all ${category === cat.value ? `${cat.bg} ${cat.color} border-current` : 'border-gray-100 text-gray-500 hover:border-gray-200'}`}>
                    <Icon className="w-4 h-4" />
                    {cat.label}
                  </button>
                );
              })}
            </div>
            <textarea value={content} onChange={e => setContent(e.target.value)} rows={3}
              placeholder="Write your review... (visible to everyone in the organization)"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <button onClick={() => setIsAnonymous(!isAnonymous)}
                  className={`w-10 h-5 rounded-full transition-colors relative ${isAnonymous ? 'bg-blue-600' : 'bg-gray-300'}`}>
                  <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${isAnonymous ? 'left-5' : 'left-0.5'}`} />
                </button>
                <span className="text-sm text-gray-600">Post anonymously</span>
              </label>
              <div className="flex gap-2">
                <button onClick={() => setShowForm(false)} className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 rounded-xl border border-gray-200">Cancel</button>
                <button onClick={handlePostReview} disabled={!content.trim()}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-xl text-sm font-medium">
                  <Send className="w-3.5 h-3.5" /> Post
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Reviews Feed */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
            <Star className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-500 font-medium">No reviews yet</p>
            <p className="text-gray-400 text-sm mt-1">Be the first to share a review</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(review => {
              const cat = getCategoryConfig(review.category);
              const Icon = cat.icon;
              return (
                <div key={review.id} className="bg-white rounded-2xl border border-gray-200 p-5 hover:shadow-sm transition-shadow">
                  <div className="flex items-start gap-3">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${cat.bg}`}>
                      <Icon className={`w-4 h-4 ${cat.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="text-sm font-semibold text-gray-900">
                          {review.isAnonymous ? 'Anonymous' : review.authorName}
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${cat.bg} ${cat.color}`}>{cat.label}</span>
                        <span className="text-xs text-gray-400 ml-auto">{formatTime(review.createdAt)}</span>
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed">{review.content}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

