// feedback section
export interface Review {
  id: string;
  authorName: string;
  isAnonymous: boolean;
  category: string;
  content: string;
  createdAt: string;
  targetUser?: string; // who this feedback is about - undefined = general org feedback, visible to everyone
}

export interface ChatMessage {
  id: string;
  channelId: string;
  senderName: string;
  content: string;
  createdAt: string;
  edited?: boolean;
}

export interface Channel {
  id: string;
  name: string;
  type: 'public' | 'dm';
  participants?: string[];
}

const DEFAULT_CHANNELS: Channel[] = [
  { id: 'general', name: 'General', type: 'public' },
];

const rKey = (k: string) => `reviews_${k}`;
const cKey = (k: string) => `channels_${k}`;
const mKey = (channelId: string, k: string) => `msgs_${channelId}_${k}`;
const eKey = (k: string) => `employees_${k}`;

// feedback section
export const getCompanyEmployees = (companyKey: string): string[] => {
  try { return JSON.parse(localStorage.getItem(eKey(companyKey)) || '[]'); }
  catch { return []; }
};

export const registerEmployee = (companyKey: string, name: string): void => {
  const employees = getCompanyEmployees(companyKey);
  if (!employees.includes(name)) {
    localStorage.setItem(eKey(companyKey), JSON.stringify([...employees, name]));
  }
};
// feedback section
export const getReviews = (companyKey: string): Review[] => {
  try { return JSON.parse(localStorage.getItem(rKey(companyKey)) || '[]'); }
  catch { return []; }
}; 
// feedback section
export const addReview = (companyKey: string, review: Omit<Review, 'id' | 'createdAt'>): Review => {
  const all = getReviews(companyKey);
  const newItem: Review = { ...review, id: Date.now().toString(), createdAt: new Date().toISOString() };
  localStorage.setItem(rKey(companyKey), JSON.stringify([newItem, ...all]));
  return newItem;
};

export const getChannels = (companyKey: string): Channel[] => {
  try {
    const stored = localStorage.getItem(cKey(companyKey));
    const channels: Channel[] = stored ? JSON.parse(stored) : DEFAULT_CHANNELS;
    if (!stored) localStorage.setItem(cKey(companyKey), JSON.stringify(DEFAULT_CHANNELS));
    return channels.filter(c => c.id !== 'hr-announcements');
  } catch { return DEFAULT_CHANNELS; }
};

export const addDMChannel = (companyKey: string, myName: string, otherName: string): Channel => {
  const channels = getChannels(companyKey);
  const participants = [myName, otherName].sort();
  const dmId = `dm_${participants.join('__')}`;
  const existing = channels.find(c => c.id === dmId);
  if (existing) return existing;
  const newCh: Channel = { id: dmId, name: otherName, type: 'dm', participants };
  localStorage.setItem(cKey(companyKey), JSON.stringify([...channels, newCh]));
  return newCh;
};

export const getMessages = (channelId: string, companyKey: string): ChatMessage[] => {
  try { return JSON.parse(localStorage.getItem(mKey(channelId, companyKey)) || '[]'); }
  catch { return []; }
};

export const addMessage = (channelId: string, companyKey: string, msg: Omit<ChatMessage, 'id' | 'createdAt' | 'channelId'>): ChatMessage => {
  const all = getMessages(channelId, companyKey);
  const newMsg: ChatMessage = { ...msg, id: Date.now().toString(), channelId, createdAt: new Date().toISOString() };
  localStorage.setItem(mKey(channelId, companyKey), JSON.stringify([...all, newMsg]));
  return newMsg;
};

export const deleteMessage = (channelId: string, companyKey: string, msgId: string): void => {
  const updated = getMessages(channelId, companyKey).filter(m => m.id !== msgId);
  localStorage.setItem(mKey(channelId, companyKey), JSON.stringify(updated));
};

export const clearMessages = (channelId: string, companyKey: string): void => {
  localStorage.removeItem(mKey(channelId, companyKey));
};

export const seedGeneralMessages = (companyKey: string): void => {
  const existing = getMessages('general', companyKey);
  if (existing.length > 0) return;
  const now = Date.now();
  const day = 86400000;
  const hr = 3600000;
  const seed: ChatMessage[] = [
    { id: 's1', channelId: 'general', senderName: 'HR Manager', content: '📢 Welcome to the General channel! This is your team communication hub.', createdAt: new Date(now - 2 * day).toISOString() },
    { id: 's2', channelId: 'general', senderName: 'Priya S', content: 'Thanks! Happy to be here 😊', createdAt: new Date(now - 2 * day + hr).toISOString() },
    { id: 's3', channelId: 'general', senderName: 'Rajan K', content: 'Morning everyone! Ready for the week ahead 💪', createdAt: new Date(now - day).toISOString() },
    { id: 's4', channelId: 'general', senderName: 'HR Manager', content: 'Reminder: Performance review cycle starts next Monday. Please complete your self-assessment form.', createdAt: new Date(now - day + hr).toISOString() },
    { id: 's5', channelId: 'general', senderName: 'Priya S', content: 'Will get it done by Thursday! 👍', createdAt: new Date(now - day + 2 * hr).toISOString() },
    { id: 's6', channelId: 'general', senderName: 'HR Manager', content: '🎉 Team outing is scheduled for June 28th. Please fill the RSVP form by Friday.', createdAt: new Date(now - 3 * hr).toISOString() },
    { id: 's7', channelId: 'general', senderName: 'Rajan K', content: 'Looking forward to it! Will there be a vegetarian menu? 😄', createdAt: new Date(now - 2 * hr).toISOString() },
    { id: 's8', channelId: 'general', senderName: 'HR Manager', content: 'Yes, all dietary preferences will be accommodated. Enjoy the day! 🌟', createdAt: new Date(now - hr).toISOString() },
  ];
  localStorage.setItem(mKey('general', companyKey), JSON.stringify(seed));
};

export const editMessage = (channelId: string, companyKey: string, msgId: string, newContent: string): void => {
  const updated = getMessages(channelId, companyKey).map(m =>
    m.id === msgId ? { ...m, content: newContent, edited: true } : m
  );
  localStorage.setItem(mKey(channelId, companyKey), JSON.stringify(updated));
};