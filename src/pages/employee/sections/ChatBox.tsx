
import { useState, useEffect, useRef } from 'react';
import { Hash, Lock, Plus, X as XIcon, Trash2, MessageSquare, Pencil, Check, Send } from 'lucide-react';
import {
  getChannels, addDMChannel, getMessages, addMessage, deleteMessage, editMessage, clearMessages, seedGeneralMessages,
  registerEmployee, getCompanyEmployees,
  type Channel, type ChatMessage,
} from '../../../utils/feedbackStorage';

const formatTime = (iso: string) => {
  const d = new Date(iso);
  const now = new Date();
  const diff = Math.floor((now.getTime() - d.getTime()) / 60000);
  if (diff < 1) return 'Just now';
  if (diff < 60) return `${diff}m ago`;
  if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
};

const renderMentions = (text: string, isOwn = false) =>
  text.split(/(@\w+)/g).map((part, i) =>
    part.startsWith('@')
      ? <span key={i} className={`font-bold underline decoration-dotted ${isOwn ? 'text-yellow-200' : 'text-blue-600'}`}>{part}</span>
      : <span key={i}>{part}</span>
  );

export default function ChatBox() {
  const employeeUser = JSON.parse(localStorage.getItem('employee_user') || '{}');
  const currentUser: string = employeeUser.name || 'Employee';
  const companyKey: string = employeeUser.companyId || 'default';

  const [channels, setChannels] = useState<Channel[]>([]);
  const [activeChannel, setActiveChannel] = useState<Channel | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [msgText, setMsgText] = useState('');
  const [showDMInput, setShowDMInput] = useState(false);
  const [dmInputText, setDmInputText] = useState('');
  const [hoveredMsgId, setHoveredMsgId] = useState<string | null>(null);
  const [editingMsgId, setEditingMsgId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  const [companyEmployees, setCompanyEmployees] = useState<string[]>([]);

  useEffect(() => {
    registerEmployee(companyKey, currentUser);
    seedGeneralMessages(companyKey);
    const chs = getChannels(companyKey);
    setChannels(chs);
    setActiveChannel(chs[0] || null);
    setCompanyEmployees(getCompanyEmployees(companyKey).filter(n => n !== currentUser));
  }, [companyKey, currentUser]);

  useEffect(() => {
    if (activeChannel) {
      setMessages(getMessages(activeChannel.id, companyKey));
    }
  }, [activeChannel, companyKey]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (!msgText.trim() || !activeChannel) return;
    const msg = addMessage(activeChannel.id, companyKey, { senderName: currentUser, content: msgText.trim() });
    setMessages(prev => [...prev, msg]);
    setMsgText('');
  };

  const handleDeleteMessage = (msgId: string) => {
    if (!activeChannel) return;
    deleteMessage(activeChannel.id, companyKey, msgId);
    setMessages(prev => prev.filter(m => m.id !== msgId));
  };

  const handleSaveEdit = (msgId: string) => {
    if (!activeChannel || !editText.trim()) return;
    editMessage(activeChannel.id, companyKey, msgId, editText.trim());
    setMessages(prev => prev.map(m => m.id === msgId ? { ...m, content: editText.trim(), edited: true } : m));
    setEditingMsgId(null);
    setEditText('');
  };

  const handleClearChat = () => {
    if (!activeChannel) return;
    clearMessages(activeChannel.id, companyKey);
    setMessages([]);
  };

  const handleStartDMWithName = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const ch = addDMChannel(companyKey, currentUser, trimmed);
    setChannels(getChannels(companyKey));
    setActiveChannel(ch);
    setShowDMInput(false);
    setDmInputText('');
  };

  const publicChannels = channels.filter(c => c.type === 'public');
  const dmChannels = channels.filter(c => c.type === 'dm');

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Team Chat</h1>
        <p className="text-gray-500 text-sm mt-1">Communicate with your organization members and direct message coworkers</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden flex h-[520px]">
        {/* Sidebar */}
        <div className="w-52 bg-gray-50 border-r border-gray-200 flex flex-col flex-shrink-0">
          <div className="p-3 border-b border-gray-200">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Channels</p>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
            {publicChannels.map(ch => (
              <button key={ch.id} onClick={() => setActiveChannel(ch)}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors text-left ${activeChannel?.id === ch.id ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-200'}`}>
                <Hash className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="truncate">{ch.name}</span>
              </button>
            ))}

            {dmChannels.length > 0 && (
              <>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider px-3 pt-3 pb-1">Direct Messages</p>
                {dmChannels.map(ch => (
                  <button key={ch.id} onClick={() => setActiveChannel(ch)}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors text-left ${activeChannel?.id === ch.id ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-200'}`}>
                    <Lock className="w-3 h-3 flex-shrink-0" />
                    <span className="truncate">{ch.name}</span>
                  </button>
                ))}
              </>
            )}
          </div>

          {/* New DM */}
          <div className="p-2 border-t border-gray-200">
            {showDMInput ? (
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between px-1">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">New Direct Message</span>
                  <button onClick={() => { setShowDMInput(false); setDmInputText(''); }} className="text-gray-400 hover:text-gray-600">
                    <XIcon className="w-3 h-3" />
                  </button>
                </div>
                <div className="flex gap-1">
                  <input
                    autoFocus
                    value={dmInputText}
                    onChange={e => setDmInputText(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleStartDMWithName(dmInputText)}
                    placeholder="Enter name..."
                    className="flex-1 px-2 py-1.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  <button onClick={() => handleStartDMWithName(dmInputText)}
                    disabled={!dmInputText.trim()}
                    className="px-2 py-1.5 bg-blue-600 disabled:opacity-40 text-white rounded-lg text-xs font-medium">
                    Go
                  </button>
                </div>
                {companyEmployees.length > 0 && (
                  <>
                    <p className="text-[10px] text-gray-400 px-1 pt-1">Or pick a member:</p>
                    {companyEmployees.map(name => (
                      <button key={name} onClick={() => handleStartDMWithName(name)}
                        className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors text-left">
                        <div className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                          {name.charAt(0).toUpperCase()}
                        </div>
                        <span className="truncate">{name}</span>
                      </button>
                    ))}
                  </>
                )}
              </div>
            ) : (
              <button onClick={() => setShowDMInput(true)}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-500 hover:bg-gray-200 transition-colors">
                <Plus className="w-3.5 h-3.5" /> New DM
              </button>
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Chat Header */}
          <div className="px-4 py-3 border-b border-gray-200 flex items-center gap-2">
            {activeChannel?.type === 'dm' ? <Lock className="w-4 h-4 text-gray-500" /> : <Hash className="w-4 h-4 text-gray-500" />}
            <span className="font-semibold text-gray-900 text-sm">{activeChannel?.name || 'Select a channel'}</span>
            {activeChannel?.type === 'dm' && <span className="text-xs text-gray-400 ml-1">Private conversation</span>}
            {messages.length > 0 && (
              <button onClick={handleClearChat} title="Clear chat" className="ml-auto p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 && (
              <div className="h-full flex items-center justify-center text-center">
                <div>
                  <MessageSquare className="w-10 h-10 text-gray-200 mx-auto mb-2" />
                  <p className="text-sm text-gray-400">No messages yet. Say something!</p>
                  <p className="text-xs text-gray-400 mt-1">Tip: use @Name to mention someone</p>
                </div>
              </div>
            )}
            {messages.map(msg => {
              const isOwn = msg.senderName === currentUser;
              const isEditing = editingMsgId === msg.id;
              return (
                <div key={msg.id}
                  className={`flex gap-3 ${isOwn ? 'flex-row-reverse' : ''}`}
                  onMouseEnter={() => setHoveredMsgId(msg.id)}
                  onMouseLeave={() => setHoveredMsgId(null)}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 shadow-sm ${isOwn ? 'bg-blue-600' : 'bg-indigo-500'}`}>
                    {msg.senderName.charAt(0).toUpperCase()}
                  </div>
                  <div className={`max-w-[65%] flex flex-col gap-1 ${isOwn ? 'items-end' : 'items-start'}`}>
                    <div className={`flex items-center gap-2 ${isOwn ? 'flex-row-reverse' : ''}`}>
                      <span className="text-xs font-semibold text-gray-800">{msg.senderName}</span>
                      <span className="text-[11px] text-gray-400">{formatTime(msg.createdAt)}</span>
                      {msg.edited && <span className="text-[10px] text-gray-400 italic">(edited)</span>}
                    </div>
                    {isEditing ? (
                      <div className="flex flex-col gap-1.5 w-full min-w-[200px]">
                        <textarea value={editText} onChange={e => setEditText(e.target.value)}
                          autoFocus rows={2} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSaveEdit(msg.id); } }}
                          className="w-full px-3 py-2 border-2 border-blue-400 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-white text-gray-900 font-normal" />
                        <div className="flex gap-1.5 justify-end">
                          <button onClick={() => { setEditingMsgId(null); setEditText(''); }}
                            className="flex items-center gap-1 px-2.5 py-1 text-xs text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-100">
                            <XIcon className="w-3 h-3" /> Cancel
                          </button>
                          <button onClick={() => handleSaveEdit(msg.id)}
                            className="flex items-center gap-1 px-2.5 py-1 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                            <Check className="w-3 h-3" /> Save
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="relative">
                        <div className={`px-4 py-2.5 rounded-2xl text-[13.5px] leading-relaxed font-normal tracking-normal ${isOwn ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-gray-100 text-gray-900 rounded-tl-none'}`}>
                          {renderMentions(msg.content, isOwn)}
                        </div>
                        {isOwn && hoveredMsgId === msg.id && (
                          <div className="absolute -top-1 -left-16 flex gap-0.5 bg-white border border-gray-200 shadow-lg rounded-lg px-1 py-1 z-10">
                            <button onClick={() => { setEditingMsgId(msg.id); setEditText(msg.content); }}
                              title="Edit" className="p-1.5 rounded-md hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors">
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button onClick={() => handleDeleteMessage(msg.id)}
                              title="Delete" className="p-1.5 rounded-md hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </div>

          {/* Message Input */}
          <div className="p-3 border-t border-gray-200">
            <div className="flex gap-2 items-end">
              <textarea value={msgText}
                onChange={e => setMsgText(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendMessage(); } }}
                placeholder={`Message #${activeChannel?.name || '...'}  •  @mention to tag someone`}
                rows={1}
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
              <button onClick={handleSendMessage} disabled={!msgText.trim()}
                className="p-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-xl transition-colors flex-shrink-0">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}