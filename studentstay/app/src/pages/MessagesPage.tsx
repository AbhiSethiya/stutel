import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { SEO } from '../components/SEO';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Send, User, MapPin, Loader2, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

interface Message {
  id: number;
  sender_id: number;
  content: string;
  read: boolean;
  created_at: string;
}

interface Conversation {
  id: number;
  property_id: string;
  student_id: number;
  landlord_id: number;
  property_title: string;
  other_party_name: string;
  other_party_avatar: string;
  lastMessage: Message | null;
  updated_at: string;
}

export function MessagesPage() {
  const { user, token } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConv, setActiveConv] = useState<number | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const API_URL = import.meta.env.VITE_API_URL || '';

  const fetchConversations = async () => {
    try {
      const res = await fetch(`${API_URL}/api/messages/conversations`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setConversations(data.conversations);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchMessages = async (convId: number) => {
    try {
      const res = await fetch(`${API_URL}/api/messages/${convId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setMessages(data.messages);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (token) {
      fetchConversations();
    }
  }, [token]);

  // Polling for new messages
  useEffect(() => {
    if (!token) return;
    
    const intervalId = setInterval(() => {
      fetchConversations();
      if (activeConv) {
        fetchMessages(activeConv);
      }
    }, 5000); // 5 seconds polling

    return () => clearInterval(intervalId);
  }, [token, activeConv]);

  useEffect(() => {
    if (activeConv) {
      fetchMessages(activeConv);
    }
  }, [activeConv]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !activeConv) return;
    
    setIsSending(true);
    try {
      const res = await fetch(`${API_URL}/api/messages/${activeConv}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ content: newMessage })
      });
      
      if (res.ok) {
        setNewMessage('');
        fetchMessages(activeConv);
        fetchConversations(); // refresh sidebar times
      } else {
        toast.error('Failed to send message.');
      }
    } catch (err) {
      toast.error('Network error.');
    } finally {
      setIsSending(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center pt-24 bg-[#EFE9E1]">
        <div className="text-center p-8 bg-white/80 rounded-2xl shadow-sm border border-gold-500/10">
          <User className="w-16 h-16 text-gold-500 mx-auto mb-4" />
          <h2 className="text-2xl font-serif text-wine-900 mb-2">Login Required</h2>
          <p className="text-wine-900/60 mb-6">You must be logged in to view your messages.</p>
        </div>
      </div>
    );
  }

  const activeConversationData = conversations.find(c => c.id === activeConv);

  return (
    <div className="min-h-screen pt-24 pb-12 bg-[#EFE9E1]">
      <SEO title="Messages | Stutel" />
      <div className="container-custom h-[calc(100vh-140px)] min-h-[600px] max-h-[800px]">
        
        <div className="bg-white rounded-2xl shadow-xl border border-gold-500/10 h-full flex overflow-hidden">
          {/* Sidebar */}
          <div className={`w-full md:w-80 lg:w-96 border-r border-gold-500/10 flex flex-col bg-white ${activeConv ? 'hidden md:flex' : 'flex'}`}>
            <div className="p-4 border-b border-gold-500/10 bg-wine-900 text-white">
              <h2 className="text-xl font-semibold font-serif">Inbox</h2>
            </div>
            
            <div className="overflow-y-auto flex-1 p-2 space-y-2">
              {isLoading ? (
                <div className="flex justify-center p-8">
                  <Loader2 className="w-6 h-6 text-gold-500 animate-spin" />
                </div>
              ) : conversations.length === 0 ? (
                <div className="text-center p-8 text-wine-900/50">
                  <p>No conversations yet.</p>
                </div>
              ) : (
                conversations.map((conv) => (
                  <div 
                    key={conv.id}
                    onClick={() => setActiveConv(conv.id)}
                    className={`p-3 rounded-xl cursor-pointer transition-all flex gap-3 ${activeConv === conv.id ? 'bg-gold-500/10 border border-gold-500/20' : 'hover:bg-gray-50 border border-transparent'}`}
                  >
                    <div className="w-12 h-12 bg-gold-400 rounded-full flex items-center justify-center text-wine-900 font-bold shrink-0">
                      {conv.other_party_avatar ? (
                        <img src={conv.other_party_avatar} className="w-full h-full rounded-full object-cover" alt="avatar" />
                      ) : (
                        conv.other_party_name?.charAt(0).toUpperCase() || 'U'
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-0.5">
                        <h4 className="font-semibold text-wine-900 truncate pr-2">{conv.other_party_name}</h4>
                      </div>
                      <p className="text-xs text-wine-900/50 truncate flex items-center gap-1 mb-1">
                        <MapPin className="w-3 h-3" /> {conv.property_title}
                      </p>
                      <p className={`text-sm truncate ${conv.lastMessage && !conv.lastMessage.read && conv.lastMessage.sender_id !== user?.id ? 'font-bold text-wine-900' : 'text-wine-900/60'}`}>
                        {conv.lastMessage ? conv.lastMessage.content : 'No messages yet...'}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Main Chat Area */}
          <div className={`flex-1 flex flex-col bg-[#FDFBF9] ${!activeConv ? 'hidden md:flex' : 'flex'}`}>
            {activeConv && activeConversationData ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b border-gold-500/10 bg-white flex items-center justify-between shadow-sm z-10">
                  <div className="flex items-center gap-3">
                    <Button variant="ghost" size="icon" className="md:hidden mr-1 text-wine-900/60" onClick={() => setActiveConv(null)}>
                      <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <div className="w-10 h-10 bg-gold-400 rounded-full flex items-center justify-center text-wine-900 font-bold">
                      {activeConversationData.other_party_name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-semibold text-wine-900 leading-tight">{activeConversationData.other_party_name}</h3>
                      <p className="text-xs text-wine-900/60">Regarding: {activeConversationData.property_title}</p>
                    </div>
                  </div>
                </div>

                {/* Messages List */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((msg) => {
                    const isMine = msg.sender_id.toString() === user?.id.toString() || msg.sender_id === user?.id; // strict type check
                    return (
                      <div key={msg.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[75%] rounded-2xl px-4 py-2 shadow-sm ${isMine ? 'bg-wine-900 text-white rounded-br-none' : 'bg-white border border-gold-500/20 text-wine-900 rounded-bl-none'}`}>
                          <p className="break-words">{msg.content}</p>
                          <p className={`text-[10px] mt-1 text-right ${isMine ? 'text-white/60' : 'text-wine-900/40'}`}>
                            {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>

                {/* Message Input */}
                <div className="p-4 bg-white border-t border-gold-500/10">
                  <div className="flex gap-2">
                    <Textarea 
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                      placeholder="Type your message..."
                      className="min-h-[50px] max-h-[120px] resize-none focus-visible:ring-gold-500 rounded-xl"
                    />
                    <Button 
                      onClick={handleSendMessage}
                      disabled={isSending || !newMessage.trim()}
                      className="h-auto px-4 bg-gold-500 hover:bg-gold-600 rounded-xl"
                    >
                      {isSending ? <Loader2 className="w-5 h-5 animate-spin text-wine-900" /> : <Send className="w-5 h-5 text-wine-900" />}
                    </Button>
                  </div>
                  <p className="text-[10px] text-wine-900/40 text-center mt-2">Press Enter to send, Shift+Enter for new line.</p>
                </div>
              </>
            ) : (
              <div className="fill-full h-full flex flex-col items-center justify-center text-wine-900/40 bg-white">
                <Send className="w-16 h-16 mb-4 text-gold-500/50" />
                <p className="text-lg">Select a conversation to start messaging</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
