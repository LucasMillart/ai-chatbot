export default function MessageList({ messages }) {
  return (
    <div className="space-y-4 mb-4">
      {messages.map(m => (
        <div
          key={m.id}
          className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
        >
          <div
            className={`
              max-w-[80%] rounded-lg px-4 py-2
              ${m.role === 'user'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-white'}
            `}
          >
            <div className="text-xs text-gray-400 mb-1">
              {m.role === 'user' ? 'You' : 'Lucas AI'}
            </div>
            <div className="text-sm whitespace-pre-wrap">
              {m.content}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
