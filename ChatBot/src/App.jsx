import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import ChatBotIcon from "./component/chatBotIcon";
import ChatMessage from "./component/chatMessage";
import ChatForm from "./component/chatform";
import trainingData from "./data";

const App = () => {
  const formattedTrainingText = useMemo(
    () =>
      trainingData
        .map(
          (item, i) => `Q${i + 1}: ${item.question}\nA${i + 1}: ${item.answer}`
        )
        .join("\n\n"),
    [trainingData]
  );

  const [chatHistory, setChatHistory] = useState([
    { role: "user", text: formattedTrainingText, hideInChat: true },
  ]);
  const [showChatbots, setShowChatbots] = useState(false);
  const [error, setError] = useState(null);
  const chatBodyRef = useRef();

  const generateBotResponse = useCallback(async (history) => {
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
      const apiText =
        data?.candidates?.[0]?.content?.parts?.[0]?.text
          ?.replace(/<[^>]+>/g, "")
          .trim() || "";

      if (!response.ok || !apiText) {
        throw new Error(data.error || "Failed to generate bot response");
      }

      setChatHistory((prev) => [...prev, { role: "model", text: apiText }]);
      setError(null);
    } catch (err) {
      setError("Bot failed to respond. Please try again.");
      console.error("Error generating bot response:", err);
    }
  }, []);

  useEffect(() => {
    chatBodyRef.current?.scrollTo(0, chatBodyRef.current.scrollHeight);
  }, [chatHistory]);

  return (
    <div
      className={`relative ${showChatbots ? "h-screen overflow-hidden" : ""}`}
    >
      {/* Toggle Button */}
      <button
        className="fixed bottom-5 right-5 bg-[#007bff] text-white p-[14px] rounded-full cursor-pointer shadow-lg transition-transform duration-300 ease-in-out hover:bg-[#0056b3] hover:scale-110 z-[1100]"
        onClick={() => setShowChatbots((prev) => !prev)}
      >
        <span className="material-symbols-rounded absolute text-[1.6em] transition-opacity duration-300 ease-in-out">
          {/* {showChatbots ? "close" : "mode_comment"} */}
        </span>
      </button>

      {/* Chat Popup */}
      {showChatbots && (
        <div className="fixed bottom-24 right-5 w-full max-w-md bg-white shadow-2xl rounded-lg overflow-hidden z-[1099] flex flex-col">
          {/* Header */}
          <div className="bg-[#007bff] text-white px-4 py-3 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <ChatBotIcon />
              <h2 className="text-lg font-semibold">ChatBot</h2>
            </div>
            <button
              className="material-symbols-outlined text-white"
              onClick={() => setShowChatbots((prev) => !prev)}
            >
              keyboard_arrow_down
            </button>
          </div>

          {/* Chat Body */}
          <div
            ref={chatBodyRef}
            className="flex flex-col gap-2 p-4 h-[400px] overflow-y-auto bg-gray-50"
          >
            {/* Greeting */}
            <ChatMessage
              message={{
                role: "model",
                text: "Hi there! Welcome to my portfolio, how may I assist you today?",
              }}
            />

            {/* Messages */}
            {chatHistory
              .filter((msg) => !msg.hideInChat)
              .map((message, index) => (
                <ChatMessage key={index} message={message} />
              ))}

            {/* Error Message */}
            {error && (
              <div className="text-red-600 bg-red-100 p-2 rounded text-sm">
                {error}
              </div>
            )}

            {/* Input Form */}
            <ChatForm
              setChatHistory={setChatHistory}
              generateBotResponse={generateBotResponse}
              chatHistory={chatHistory}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
