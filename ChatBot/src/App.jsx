import { useEffect, useState, useRef } from "react";
import ChatBotIcon from "./component/chatBotIcon";
import ChatMessage from "./component/chatMessage";
import ChatForm from "./component/chatform";
import trainingData from "./data";
const App = () => {
  const formattedTrainingText = trainingData
    .map(
      (item, index) =>
        `Q${index + 1}: ${item.question}\nA${index + 1}: ${item.answer}`
    )
    .join("\n\n");

  const [chatHistory, setChatHistory] = useState([
    { role: "user", text: formattedTrainingText, hideInChat: true },
  ]);

  const [showChatbots, setShowChatbots] = useState(false);
  const [error, setError] = useState(null);
  const chatBodyRef = useRef();

  const generateBotResponse = async (history) => {
    // Format history for API
    const formattedHistory = history.map(({ role, text }) => ({
      role,
      parts: [{ text }],
    }));

    try {
      const response = await fetch(import.meta.env.VITE_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: formattedHistory }),
      });

      const data = await response.json();
      if (!response.ok || !data?.candidates?.[0]?.content?.parts?.[0]?.text) {
        throw new Error(data.error || "Failed to generate bot response");
      }

      const apiText = data.candidates[0].content.parts[0].text
        .replace(/<[^>]+>/g, "")
        .trim();

      setChatHistory((prev) => [...prev, { role: "model", text: apiText }]);
      setError(null);
    } catch (err) {
      setError("Bot failed to respond. Please try again.");
      console.error("Error generating bot response:", err);
    }
  };

  // Scroll to bottom on new message
  useEffect(() => {
    chatBodyRef.current?.scrollTo(0, chatBodyRef.current.scrollHeight);
  }, [chatHistory]);

  return (
    <div className={`container ${showChatbots ? "show-chatbot" : ""}`}>
      <button
        id="chatbot-toggler"
        onClick={() => setShowChatbots((prev) => !prev)}
      >
        <span className="material-symbols-rounded">
          {showChatbots ? "close" : "mode_comment"}
        </span>
      </button>

      <div className="chatbot-popup">
        <div className="chatbot-header">
          <div className="header-info">
            <ChatBotIcon />
            <h2 className="logoText">ChatBot</h2>
            <button
              className="material-symbols-outlined"
              onClick={() => setShowChatbots((prev) => !prev)}
            >
              keyboard_arrow_down
            </button>
          </div>
        </div>

        {/* Chat body */}
        <div ref={chatBodyRef} className="chat-body">
          <div className="message bot-message">
            <ChatBotIcon />
            <p className="message-text">{trainingData[0].text}</p>
          </div>

          {chatHistory.map((chat, idx) => (
            <ChatMessage message={chat} key={idx} />
          ))}

          {error && (
            <div className="error-message">
              <p>{error}</p>
            </div>
          )}

          <ChatForm
            setChatHistory={setChatHistory}
            generateBotResponse={generateBotResponse}
            chatHistory={chatHistory}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
