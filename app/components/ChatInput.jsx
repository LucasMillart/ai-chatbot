export default function ChatInput({ input, handleInputChange, handleSubmit }) {
  return (
    <form onSubmit={handleSubmit} className="flex gap-4 mt-4">
      <input
        value={input}
        onChange={handleInputChange}
        placeholder="Type your message..."
        className="flex-1 rounded-lg border border-gray-600 bg-gray-800 px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Send
      </button>
    </form>
  );
}
