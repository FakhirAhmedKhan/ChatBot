import ChatBotIcon from "./chatBotIcon";

export default function ChatMessage({ message }) {
  if (!message?.text || message.hideInChat) return null;
  const isUser = message.role === "user";
  return (
    <div
      className={`flex items-end gap-2 mb-2 animate-fade-in ${
        isUser ? "justify-end" : "justify-start"
      }`}
      aria-live="polite"
    >
      {/* Bot icon for bot messages */}
      {!isUser && <ChatBotIcon />}
      <div
        className={`max-w-[70%] px-4 py-2 rounded-2xl shadow-sm text-sm whitespace-pre-line break-words transition-all duration-200 ${
          isUser
            ? "bg-blue-600 text-white self-end border border-blue-500"
            : "bg-gray-100 text-gray-900 border border-gray-300"
        }`}
        tabIndex={0}
      >
        {message.text}
      </div>
    </div>
  );
}
