import { useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Send, Users } from "lucide-react";

interface ChatMessage {
  id: string;
  username: string;
  message: string;
  timestamp: string;
}

export default function Chat() {
  const [message, setMessage] = useState('');
  const [username, setUsername] = useState('User' + Math.floor(Math.random() * 1000));
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [connectedUsers, setConnectedUsers] = useState(1);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Fetch initial messages
  const { data: initialMessages } = useQuery({
    queryKey: ['/api/chat/messages'],
    queryFn: async () => {
      const response = await fetch('/api/chat/messages');
      return response.json() as Promise<ChatMessage[]>;
    }
  });

  useEffect(() => {
    if (initialMessages) {
      setMessages(initialMessages);
    }
  }, [initialMessages]);

  useEffect(() => {
    // Connect to WebSocket
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${protocol}//${window.location.host}/ws`;
    const ws = new WebSocket(wsUrl);

    ws.onopen = () => {
      console.log('Connected to chat');
      setSocket(ws);
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'chat_message') {
        setMessages(prev => [...prev, data.data]);
      }
    };

    ws.onclose = () => {
      console.log('Disconnected from chat');
      setSocket(null);
    };

    return () => {
      ws.close();
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (message.trim() && socket) {
      const messageData = {
        type: 'chat_message',
        data: {
          username,
          message: message.trim()
        }
      };

      socket.send(JSON.stringify(messageData));
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="chat-app text-white h-full flex flex-col">
      <div className="chat-header bg-cosmic-800 bg-opacity-50 p-3 rounded-lg mb-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold flex items-center">
            <Users className="w-5 h-5 mr-2" />
            Nebula Chat Room
          </h3>
          <div className="flex items-center text-sm opacity-75">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
            {socket ? 'Connected' : 'Connecting...'}
          </div>
        </div>
        <p className="text-sm opacity-75 mt-1">
          Connected as: <span className="text-purple-400">{username}</span>
        </p>
      </div>

      <div className="flex-1 bg-cosmic-800 bg-opacity-30 rounded-lg p-4 overflow-y-auto mb-4" data-testid="chat-messages">
        <div className="chat-message mb-3">
          <span className="font-medium text-purple-400">System:</span>
          <span className="text-cosmic-100 ml-2">Welcome to Nebula Chat!</span>
        </div>
        
        {messages.map((msg) => (
          <div key={msg.id} className="chat-message mb-3 animate-fadeIn">
            <span className="font-medium text-blue-400">{msg.username}:</span>
            <span className="text-cosmic-100 ml-2">{msg.message}</span>
            <span className="text-xs opacity-50 ml-2">
              {new Date(msg.timestamp).toLocaleTimeString()}
            </span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input flex space-x-2">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 p-3 bg-cosmic-800 rounded-lg border border-cosmic-600 text-white"
          placeholder="Type your message..."
          data-testid="input-chat-message"
        />
        <button
          onClick={sendMessage}
          disabled={!message.trim() || !socket}
          className="px-4 py-3 bg-purple-600 hover:bg-purple-500 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg transition-colors"
          data-testid="button-send-message"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
