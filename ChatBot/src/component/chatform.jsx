import { useState, useCallback } from "react";

const ChatForm = ({ chatHistory, setChatHistory, generateBotResponse }) => {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleFormSubmit = useCallback(
    async (e) => {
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
      try {
        await generateBotResponse(updatedHistory);
      } finally {
        setIsLoading(false);
      }
    },
    [input, isLoading, chatHistory, setChatHistory, generateBotResponse]
  );

  return (
    <form
      onSubmit={handleFormSubmit}
      autoComplete="off"
      className="flex items-center gap-2 mt-4"
    >
      <input
        type="text"
        placeholder="Message..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        required
        disabled={isLoading}
        className="flex-1 px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={isLoading}
        aria-label="Send"
        className="material-symbols-outlined text-blue-600 hover:text-blue-800 transition-colors duration-200 disabled:opacity-50"
      >
        {input ? "keyboard_arrow_up" : "keyboard_arrow_down"}
      </button>
    </form>
  );
};

export default ChatForm;
