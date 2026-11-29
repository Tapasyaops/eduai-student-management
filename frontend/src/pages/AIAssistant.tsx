import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  text: string;
};

export default function AIAssistant() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);

  const suggestions = [
    "Explain a difficult concept",
    "Help me prepare for an exam",
    "Create a revision plan",
  ];

  const sendMessage = async (text: string = question) => {
  const cleanedText = text.trim();

  if (!cleanedText) return;

  const userMessage: Message = {
    role: "user",
    text: cleanedText,
  };

  // Immediately show student's message
  setMessages((previous) => [
    ...previous,
    userMessage,
  ]);

  setQuestion("");

  try {
    const response = await fetch(
      "http://localhost:5000/api/ai/chat",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          message: cleanedText,
        }),
      }
    );

    if (!response.ok) {
      throw new Error("EduAI request failed");
    }

    const data = await response.json();

    const assistantMessage: Message = {
      role: "assistant",
      text: data.answer,
    };

    setMessages((previous) => [
      ...previous,
      assistantMessage,
    ]);
  } catch (error) {
    console.error("EduAI error:", error);

    setMessages((previous) => [
      ...previous,
      {
        role: "assistant",
        text:
          "I'm having trouble responding right now. Please try again.",
      },
    ]);
  }
};

  return (
    <div className="attendance-page">
      {/* HEADER */}
      <div className="attendance-header">
        <div>
          <p className="attendance-eyebrow">
            YOUR PERSONAL STUDY COMPANION ✦
          </p>

          <h1>AI Study Assistant</h1>

          <p>
            Learn smarter, one question at a time. 🤎
          </p>
        </div>
      </div>

      {/* ASSISTANT CARD */}
      <div className="attendance-list-card ai-assistant-card">
        <h2>How can I help you today? ✨</h2>

        <p>
          Ask questions, understand difficult concepts or
          plan your studies.
        </p>

        {/* SUGGESTIONS */}
        <div className="ai-suggestions">
          {suggestions.map((item) => (
            <button
              type="button"
              key={item}
              className="ai-suggestion"
              onClick={() => setQuestion(item)}
            >
              ✨ {item}
            </button>
          ))}
        </div>

        {/* CHAT */}
        {messages.length > 0 && (
          <div className="ai-chat">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`ai-message ${message.role}`}
              >
                <strong>
                  {message.role === "user"
                    ? "You"
                    : "EduAI ✦"}
                </strong>

                <p>{message.text}</p>
              </div>
            ))}
          </div>
        )}

        {/* INPUT */}
        <div className="ai-input-area">
          <input
            type="text"
            placeholder="Ask me anything about your studies..."
            value={question}
            onChange={(event) =>
              setQuestion(event.target.value)
            }
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                sendMessage();
              }
            }}
          />

          <button
            type="button"
            onClick={() => sendMessage()}
            disabled={!question.trim()}
          >
            Send ✦
          </button>
        </div>

        <p className="ai-note">
          EduAI Study Assistant · Your learning companion 🤎
        </p>
      </div>
    </div>
  );
}