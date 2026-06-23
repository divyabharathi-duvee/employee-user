import { Trophy, Star, Award, Target, TrendingUp, Share2 } from 'lucide-react';
import { Card } from '../../../components/Card';
<<<<<<< HEAD

const MOCK_ACHIEVEMENTS = [
  {
    id: 1,
    title: 'Employee of the Month',
    description: 'Recognized for outstanding performance and dedication during April 2026',
    icon: '🏆',
    color: 'bg-yellow-50 border-yellow-200',
    iconBg: 'bg-yellow-100',
    badge: 'bg-yellow-100 text-yellow-700',
    badgeText: 'Top Performer',
    date: 'April 2026',
    category: 'Performance',
  },
  {
    id: 2,
    title: '3-Year Milestone',
    description: 'Celebrated 3 years of valuable contributions to the organization',
    icon: '⭐',
    color: 'bg-blue-50 border-blue-200',
    iconBg: 'bg-blue-100',
    badge: 'bg-blue-100 text-blue-700',
    badgeText: 'Loyalty Award',
    date: 'March 2026',
    category: 'Milestone',
  },
  {
    id: 3,
    title: 'Project Excellence Award',
    description: 'Successfully led and delivered a critical project ahead of schedule',
    icon: '🎯',
    color: 'bg-green-50 border-green-200',
    iconBg: 'bg-green-100',
    badge: 'bg-green-100 text-green-700',
    badgeText: 'Leadership',
    date: 'January 2026',
    category: 'Leadership',
  },
];
=======
import {MOCK_ACHIEVEMENTS} from '../../../constants/achievementsConstant';

>>>>>>> main

const STATS = [
  { label: 'Total Awards', value: '3', icon: Trophy, color: 'text-yellow-500' },
  { label: 'Performance Stars', value: '4.5', icon: Star, color: 'text-blue-500' },
  { label: 'Milestones', value: '2', icon: Award, color: 'text-purple-500' },
  { label: 'Targets Met', value: '12', icon: Target, color: 'text-green-500' },
];

export const Achievements = () => {
  const handleShare = (title: string) => {
    const text = `I received the "${title}" achievement at EmployMe! 🎉`;
    if (navigator.share) {
      navigator.share({ title: 'My Achievement', text });
    } else {
      navigator.clipboard.writeText(text);
      alert('Achievement copied to clipboard!');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Achievements</h1>
        <p className="text-gray-500 text-sm mt-1">Your awards, recognitions, and milestones</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <div className="text-center">
                <Icon className={`w-8 h-8 mx-auto mb-2 ${stat.color}`} />
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.label}</p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Achievements List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" /> All Achievements
          </h2>
          <span className="text-sm text-gray-500">{MOCK_ACHIEVEMENTS.length} total</span>
        </div>

        {MOCK_ACHIEVEMENTS.map((ach) => (
          <div
            key={ach.id}
            className={`border rounded-xl p-5 ${ach.color} transition-shadow hover:shadow-md`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 ${ach.iconBg} rounded-2xl flex items-center justify-center text-3xl flex-shrink-0`}>
                  {ach.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-gray-900 text-lg">{ach.title}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${ach.badge}`}>
                      {ach.badgeText}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{ach.description}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                    <span>📅 {ach.date}</span>
                    <span>🏷️ {ach.category}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => handleShare(ach.title)}
                className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-600 transition-colors flex-shrink-0 mt-1"
                title="Share achievement"
              >
                <Share2 className="w-4 h-4" />
                <span className="hidden sm:inline">Share</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Public View Note */}
      <Card>
        <div className="flex items-center gap-3 text-sm text-gray-600">
          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <Share2 className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <p className="font-medium text-gray-900">Public Achievements</p>
            <p className="text-xs text-gray-500 mt-0.5">
              Your achievements are visible on your public profile and can be shared with peers and recruiters
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
