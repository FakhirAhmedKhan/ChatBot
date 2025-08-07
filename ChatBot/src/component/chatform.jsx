import { useState } from "react";

const ChatForm = ({ chatHistory, setChatHistory, generateBotResponse }) => {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const userMessage = input.trim();
    if (!userMessage || isLoading) return;

    const updatedHistory = [
      ...chatHistory,
      { role: "user", text: userMessage },
    ];

    setChatHistory(updatedHistory);
    setInput("");
    setIsLoading(true);

    await generateBotResponse(updatedHistory);
    setIsLoading(false);
  };

  return (
    <form className="chat-form" onSubmit={handleFormSubmit}>
      <input
        type="text"
        placeholder="Message..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="message-input"
        required
        disabled={isLoading}
      />
      <button
        className="material-symbols-outlined"
        disabled={isLoading}
        type="submit"
      >
        keyboard_arrow_up
      </button>
    </form>
  );
};

export default ChatForm;
