// chatMessage.jsx
import ChatBotIcon from "./chatBotIcon";

export default function ChatMessage({ message }) {
  if (!message || typeof message !== "object") return null;

  const { role, text } = message;

  return (
    !message.hideInChat && (
      <div
        className={`message ${
          role === "user" ? "user-message" : "bot-message"
        }`}
      >
        {role === "model" && <ChatBotIcon />}
        <p className="message-text">{text}</p>
      </div>
    )
  );
}
