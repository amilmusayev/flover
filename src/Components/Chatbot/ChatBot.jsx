import React, { useState, useRef, useEffect } from "react";
import { FaTimes, FaPaperPlane } from "react-icons/fa";
import "./ChatBot.css";

function ChatBot() {
  const [messages, setMessages] = useState([
    { text: "Salam! Mən chatbotam, sənə necə kömək edə bilərəm?", from: "bot" },
  ]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);
  const messagesEndRef = useRef(null);

  // scroll avtomatik aşağı
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { text: input, from: "user" }];
    setMessages(newMessages);

    // sadə cavab
    let reply = "Məni öyrədirsən 😊";
    if (input.toLowerCase().includes("salam")) reply = "Salam! Necəsən?";
    else if (input.toLowerCase().includes("adın")) reply = "Mənim adım React ChatBot 🤖";

    setMessages([...newMessages, { text: reply, from: "bot" }]);
    setInput("");
  };

  return (
    <div className="chatbot-wrapper">
      {!open && (
        <button className="chatbot-float-btn" onClick={() => setOpen(true)}>
          💬
        </button>
      )}

      {open && (
        <div className="chatbot-container">
          <div className="chatbot-header">
            <span>React ChatBot 🤖</span>
            <FaTimes className="close-btn" onClick={() => setOpen(false)} />
          </div>

          <div className="chatbot-body">
            <div className="chatbot-messages">
              {messages.map((msg, index) => (
                <div key={index} className={`chat-message ${msg.from}`}>
                  {msg.text}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="chatbot-input">
              <input
                type="text"
                placeholder="Mesaj yaz..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
              />
              <button onClick={handleSend}>
                <FaPaperPlane />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ChatBot;
