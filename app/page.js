'use client';

import { useChat } from 'ai/react';
import MessageList from './components/MessageList';
import ChatInput from './components/ChatInput';

export default function Chat() {
  const { messages, input, handleInputChange, handleSubmit } = useChat();

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">
      <div className="w-full max-w-2xl p-4">
        <h1 className="text-3xl font-bold text-center mb-6">AI Chatbot</h1>
        <div className="bg-gray-800 rounded-lg shadow-lg p-6">
          <MessageList messages={messages} />
          <ChatInput
            input={input}
            handleInputChange={handleInputChange}
            handleSubmit={handleSubmit}
          />
        </div>
      </div>
    </div>
  );
}
