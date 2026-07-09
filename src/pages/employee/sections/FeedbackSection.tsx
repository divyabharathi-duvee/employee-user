import { useState, useEffect } from 'react';
import { Star, Send, Plus, Lightbulb, Heart, AlertCircle, Briefcase, Smile, Inbox, Mail } from 'lucide-react';
import {
  getReviews, addReview, getCompanyEmployees,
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

  const [activeTab, setActiveTab] = useState<'received' | 'sent'>('received');

  const [reviews, setReviews] = useState<Review[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [category, setCategory] = useState('work-culture');
  const [content, setContent] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [filterCat, setFilterCat] = useState('all');
  const [targetUser, setTargetUser] = useState<string>('');
  const [companyPeople, setCompanyPeople] = useState<string[]>([]);

  useEffect(() => {
    setReviews(getReviews(companyKey));
    setCompanyPeople(getCompanyEmployees(companyKey));
  }, [companyKey]);

  const handlePostReview = () => {
    if (!content.trim() || !targetUser) return; // recipient is now required - this only works person-to-person
    const r = addReview(companyKey, {
      authorName: currentUser,
      isAnonymous,
      category,
      content: content.trim(),
      targetUser,
    });
    setReviews(prev => [r, ...prev]);
    setContent('');
    setIsAnonymous(false);
    setTargetUser('');
    setShowForm(false);
  };

  // Received: feedback where I am the target - written by anyone else in the org
  const received = reviews.filter(r => r.targetUser === currentUser);
  const receivedFiltered = filterCat === 'all' ? received : received.filter(r => r.category === filterCat);

  // Sent: feedback I authored, about anyone - this is MY posting history, only I see this list
  const sent = reviews.filter(r => r.authorName === currentUser);
  const sentFiltered = filterCat === 'all' ? sent : sent.filter(r => r.category === filterCat);

  const filtered = activeTab === 'received' ? receivedFiltered : sentFiltered;
  const unreadCount = received.length; // swap for a real "read" flag once you track it

  return (
    <div className="space-y-4">
      <div>

        <h1 className="text-2xl font-bold text-gray-900">Feedback</h1>
        <p className="text-gray-500 text-sm mt-1">Give feedback to colleagues and see what others say about you</p>
      </div>

      {/* Tab switcher */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 w-fit">
        <button
          onClick={() => setActiveTab('received')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all relative ${
            activeTab === 'received' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <Inbox className="w-4 h-4 text-green-500" /> Feedback for me
          {unreadCount > 0 && (
            <span className="ml-1 bg-blue-600 text-white text-[10px] font-semibold rounded-full w-4 h-4 flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('sent')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'sent' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <Mail className="w-4 h-4 text-blue-500" /> My feedback
        </button>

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
          {/* Writing only happens from the "My feedback" (sent) tab - "Feedback for me" is read-only */}
          {activeTab === 'sent' && (
            <button onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-colors">
              <Plus className="w-4 h-4" /> Give feedback
            </button>
          )}
        </div>

        {/* New Feedback Form */}
        {showForm && activeTab === 'sent' && (
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-semibold text-gray-900">Give feedback to a colleague</h3>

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

            <div>
              <label className="text-xs font-medium text-gray-500 mb-1.5 block">Send to</label>
              <select
                value={targetUser}
                onChange={e => setTargetUser(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select a colleague...</option>
                {companyPeople.filter(p => p !== currentUser).map(p => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <textarea value={content} onChange={e => setContent(e.target.value)} rows={3}
              placeholder="Write your feedback..."
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <button onClick={() => setIsAnonymous(!isAnonymous)}
                  className={`w-10 h-5 rounded-full transition-colors relative ${isAnonymous ? 'bg-blue-600' : 'bg-gray-300'}`}>
                  <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${isAnonymous ? 'left-5' : 'left-0.5'}`} />
                </button>
                <span className="text-sm text-gray-600">Send anonymously</span>
              </label>
              <div className="flex gap-2">
                <button onClick={() => setShowForm(false)} className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 rounded-xl border border-gray-200">Cancel</button>
                <button onClick={handlePostReview} disabled={!content.trim() || !targetUser}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-xl text-sm font-medium">
                  <Send className="w-3.5 h-3.5" /> Send
                </button>
              </div>
            </div>
          </div>
        )}

        {/* List: received feedback shows the (possibly anonymous) author; sent feedback shows who it went to */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
            <Star className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-500 font-medium">
              {activeTab === 'received' ? 'No one has given you feedback yet' : "You haven't sent any feedback yet"}
            </p>
            <p className="text-gray-400 text-sm mt-1">
              {activeTab === 'received' ? 'Feedback colleagues send you will show up here' : 'Feedback you give to colleagues will show up here'}
            </p>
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
                          {activeTab === 'received'
                            ? (review.isAnonymous ? 'Anonymous' : review.authorName)
                            : `To: ${review.targetUser}`}
                        </span>
                        {activeTab === 'sent' && review.isAnonymous && (
                          <span className="text-xs text-gray-400">(sent anonymously)</span>
                        )}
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
