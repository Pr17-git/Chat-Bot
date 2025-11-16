import React, { useState } from "react";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi! How can I help you today? 😊" }
  ]);
  const [input, setInput] = useState("");

  const intents = {
    greetings: ["hi", "hello", "hey", "good morning", "good evening"],
    help: ["help", "support", "assist"],
    about: ["who are you", "what can you do", "about"],
    thanks: ["thanks", "thank you"]
  };

  const botReplies = {
    greetings: "Hello! 👋 How can I assist you?",
    help: "Sure! I’m here to help you. Tell me what you need.",
    about: "I am a simple AI chatbot built using React! 🤖",
    thanks: "You’re welcome! 😊",
    default: "I didn't understand that. Try asking me something else!"
  };

  const detectIntent = (msg) => {
    const text = msg.toLowerCase();

    if (intents.greetings.some((w) => text.includes(w))) return "greetings";
    if (intents.help.some((w) => text.includes(w))) return "help";
    if (intents.about.some((w) => text.includes(w))) return "about";
    if (intents.thanks.some((w) => text.includes(w))) return "thanks";

    return "default";
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages([...messages, userMsg]);

    const intent = detectIntent(input);
    const reply = botReplies[intent];

    setTimeout(() => {
      const botMsg = { sender: "bot", text: reply };
      setMessages((prev) => [...prev, botMsg]);
    }, 800);

    setInput("");
  };

  return (
    <div className="chat-container">
      <h2 className="header">AI Chatbot 🤖</h2>

      <div className="chat-box">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.sender === "user" ? "user" : "bot"}`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div className="input-area">
        <input
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default App;
