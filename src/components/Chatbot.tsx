import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, User, Sparkles, RefreshCw, HelpCircle } from "lucide-react";
import { ChatMessage } from "../types";

interface ChatbotProps {
  onSelectCar: (carId: string) => void;
}

export default function Chatbot({ onSelectCar }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "initial-msg",
      sender: "bot",
      text: "Xin chào! Tôi là Trợ lý ảo AI cao cấp của Mercedes-Benz Việt Nam. Rất hân hạnh được hỗ trợ quý khách!\n\nTôi có thể giúp gì cho bạn hôm nay? Tôi có thể tư vấn lựa chọn giữa 100 dòng xe, so sánh thông số kĩ thuật trực tiếp với Audi/BMW/Lexus, hoặc hướng dẫn quý khách cách nộp hồ sơ **Đặt cọc xe Online** nhanh chóng thông qua quy trình tự động hóa n8n.",
      timestamp: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Suggested prompt chips
  const promptChips = [
    "So sánh GLC với đối thủ BMW",
    "Ưu đãi mua dòng xe điện EQS",
    "Hướng dẫn mua xe cọc online",
    "Tư vấn dòng C-Class trẻ trung"
  ];

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: "user-msg-" + Date.now(),
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      // Keep only last 8 messages for context payload size efficiency
      const historyPayload = messages.slice(-8).map(m => ({
        sender: m.sender,
        text: m.text
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: historyPayload
        })
      });

      const data = await res.json();
      
      const botMsg: ChatMessage = {
        id: "bot-msg-" + Date.now(),
        sender: "bot",
        text: data.text || "Xin lỗi quý khách, tôi gặp chút sự cố đường truyền. Quý khách có thể thử lại sau giây lát.",
        timestamp: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })
      };
      setMessages(prev => [...prev, botMsg]);

    } catch (err) {
      console.error(err);
      const botMsg: ChatMessage = {
        id: "bot-err-" + Date.now(),
        sender: "bot",
        text: "Xin lỗi, hiện tại kênh kết nối AI bận rộn. Bạn vui lòng xem trực tiếp 100 sản phẩm tại danh mục Showroom nhé!",
        timestamp: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })
      };
      setMessages(prev => [...prev, botMsg]);
    } finally {
      setLoading(false);
    }
  };

  // Safe html markdown preview generator with custom links interceptor
  const renderMessageText = (text: string) => {
    // Escape standard tags but support bold format e.g. **bold-content** -> <strong>bold-content</strong>
    let formattedText = text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br />");

    // Match [Text](/cars/mercedes-X) links
    const linkReg = /\[([^\]]+)\]\(\/cars\/([a-zA-Z0-9-]+)\)/g;
    
    // We replace the links with a button that triggers a custom react handler via data attribute
    formattedText = formattedText.replace(linkReg, (match, title, carId) => {
      return `<button data-car-id="${carId}" class="inline-flex items-center gap-1 text-indigo-400 hover:text-indigo-300 font-bold underline bg-indigo-500/10 px-2 py-0.5 rounded cursor-pointer transition text-xs">${title}</button>`;
    });

    return formattedText;
  };

  // Listen to clicks inside response to capture product ID and open modal
  const handleMessageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.tagName === "BUTTON" && target.getAttribute("data-car-id")) {
      const carId = target.getAttribute("data-car-id");
      if (carId) {
        onSelectCar(carId);
      }
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans" id="chatbot-widget-container">
      {/* Closed floating bubble button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center justify-center h-14 w-14 bg-white hover:bg-neutral-200 text-neutral-950 rounded-full shadow-[0_10px_30px_rgba(255,255,255,0.2)] transition-transform duration-300 hover:scale-110 relative"
          id="btn-open-chat"
          aria-label="Mở Trợ lý AI"
        >
          <MessageSquare className="h-6 w-6 stroke-[2.25]" />
          <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4.5 w-4.5 bg-indigo-500 text-[9px] font-bold text-white items-center justify-center">AI</span>
          </span>
        </button>
      )}

      {/* Expanded chat window */}
      {isOpen && (
        <div 
          className="w-[90vw] sm:w-[420px] h-[520px] bg-neutral-950 border border-neutral-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-slide-in"
          id="chatbot-window"
        >
          {/* Top title bar */}
          <div className="bg-neutral-900 border-b border-neutral-800 p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-white/10 rounded-lg">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-1.5">
                  Mercedes-Benz AI Assistant
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                </h3>
                <span className="text-[10px] text-neutral-400">Trực tuyến hỗ trợ 24/7 (Tiếng Việt)</span>
              </div>
            </div>

            <button 
              onClick={() => setIsOpen(false)}
              className="p-1 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-full transition"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages scroll pane */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-neutral-950/40" id="chat-messages-container">
            {messages.map((msg) => {
              const isBot = msg.sender === "bot";
              return (
                <div 
                  key={msg.id} 
                  className={`flex items-start gap-2.5 ${isBot ? "" : "flex-row-reverse"}`}
                >
                  <div className={`p-1.5 rounded-lg ${isBot ? "bg-neutral-900" : "bg-white/15"}`}>
                    {isBot ? <Sparkles className="h-4 w-4 text-indigo-400" /> : <User className="h-4 w-4 text-white" />}
                  </div>
                  
                  <div className="flex flex-col max-w-[80%] space-y-1">
                    <div 
                      onClick={handleMessageClick}
                      className={`p-3 rounded-xl text-xs leading-relaxed text-justify ${
                        isBot 
                          ? "bg-neutral-900/60 border border-neutral-800 text-neutral-300" 
                          : "bg-white text-neutral-950 font-medium"
                      }`}
                      dangerouslySetInnerHTML={{ __html: renderMessageText(msg.text) }}
                    />
                    <span className={`text-[9px] text-neutral-500 ${isBot ? "self-start" : "self-end"}`}>
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-neutral-900 rounded-lg">
                  <RefreshCw className="h-4 w-4 text-indigo-400 animate-spin" />
                </div>
                <div className="bg-neutral-900/40 p-3 rounded-xl border border-neutral-800 text-xs text-neutral-400 italic">
                  Đang phân tích dữ liệu 100 dòng xe...
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick replies block */}
          {messages.length === 1 && (
            <div className="p-3 border-t border-neutral-900 flex flex-wrap gap-1.5 bg-neutral-900/10">
              {promptChips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(chip)}
                  className="text-[10px] text-neutral-400 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 px-2 py-1 rounded-full transition"
                >
                  {chip}
                </button>
              ))}
            </div>
          )}

          {/* Chat input box */}
          <div className="p-3 border-t border-neutral-800 bg-neutral-900/40">
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(input);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Hỏi về dòng xe, giá cả, cọc online n8n..."
                className="flex-1 bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 placeholder-neutral-500"
                id="input-chat"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="bg-white text-neutral-950 hover:bg-neutral-200 transition p-2 rounded-xl disabled:opacity-40"
                aria-label="Gửi tin nhắn"
              >
                <Send className="h-4 w-4 fill-current" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
