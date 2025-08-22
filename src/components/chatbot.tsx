"use client";

import { useState, useRef, useEffect } from "react";

// Knowledge base with emojis for fun UX
const knowledgeBase: Record<string, string> = {
  courses:
    "We offer courses in 📚 Mathematics, 🧪 Science (Physics, Chemistry, Biology), and 📝 English. More subjects coming soon! 😃",
  fees:
    "Our fees vary depending on the course and level. For example, general courses start at Rs. 5000 per month 💵.",
  online:
    "Yes! We provide both online 💻 and in-person 🏫 classes to suit different student needs.",
  teachers:
    "Our teachers include: Sir Tariq (Maths) 📐, Miss Fatima (Science) 🔬, and Sir Umer (English) 📝.",
  location:
    "Our location: Defence View Phase 3, Karachi, Pakistan 🏠.",
  mission:
    "Our mission is to empower every student with knowledge, skills, and confidence to excel 💪.",
  vision:
    "Our vision is to become the most trusted coaching centre, inspiring students for the future 🌟.",
  timing: "Classes are from 9 AM to 5 PM, Monday to Saturday ⏰.",
  contact:
    "You can contact us at 📞 +123456789 or email ✉️ info@emc.com. Also check our Contact page.",
  admission:
    "Admissions are open year-round 🎓. You can apply online or visit our office in Defence View Phase 3.",
  trial:
    "Yes, we provide free trial classes for new students 🆓. Contact us to book a slot.",
  support:
    "Our teachers and staff are always available for extra help after class hours 🤝.",
  exams:
    "We prepare students for school exams 🏫, board exams 📄, and entry tests for colleges/universities 🎯.",
  study:
    "We focus on interactive study methods, regular tests 📝, and personalized attention for each student.",
  newsletter:
    "You can subscribe to our newsletter on the website to stay updated about new courses and offers 📬.",
};

// Roman mapping for input
const romanMap: Record<string, string> = {
  course: "courses",
  courses: "courses",
  fee: "fees",
  fees: "fees",
  teacher: "teachers",
  teachers: "teachers",
  location: "location",
  timing: "timing",
  time: "timing",
  contact: "contact",
  admission: "admission",
  trial: "trial",
  support: "support",
  exam: "exams",
  exams: "exams",
  study: "study",
  newsletter: "newsletter",
  mission: "mission",
  vision: "vision",
  online: "online",
};

// Simple transliteration for output to Roman Urdu style
const transliterateToRoman = (text: string) => {
  const map: Record<string, string> = {
    Mathematics: "Maths",
    Science: "Science",
    English: "English",
    "We offer": "Hum offer karte hain",
    "Yes!": "Haan!",
    Classes: "Classes",
    Teachers: "Teachers",
    location: "location",
    mission: "Mission",
    vision: "Vision",
    Admissions: "Admissions",
    "free trial classes": "free trial classes",
    Exams: "Exams",
    "school exams": "school exams",
    "board exams": "board exams",
    "entry tests": "entry tests",
    // Add more words if needed
  };
  let newText = text;
  for (let key in map) {
    const regex = new RegExp(key, "g");
    newText = newText.replace(regex, map[key]);
  }
  return newText;
};

export default function Chatbot() {
  const [messages, setMessages] = useState<{ sender: string; text: string }[]>([]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [touchStartY, setTouchStartY] = useState<number | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [romanMode, setRomanMode] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDarkMode(prefersDark);
  }, []);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { sender: "You", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTyping(true);

    setTimeout(() => {
      const inputLower = input.toLowerCase();

      // Match input with romanMap
      let foundKey = Object.keys(romanMap).find((key) => inputLower.includes(key));

      let reply = "Sorry, I don’t have an answer for that. Please contact us 😅";
      if (foundKey) {
        const kbKey = romanMap[foundKey];
        reply = knowledgeBase[kbKey];
      }

      // Roman mode output
      const botReply = romanMode ? transliterateToRoman(reply) : reply;
      const botMsg = { sender: "EMC Bot", text: botReply };
      setMessages((prev) => [...prev, botMsg]);
      setTyping(false);
    }, 1200);
  };

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages, typing]);

  const handleTouchStart = (e: React.TouchEvent) => setTouchStartY(e.touches[0].clientY);
  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStartY) return;
    const diff = e.touches[0].clientY - touchStartY;
    if (diff > 100) setOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end sm:bottom-4 sm:right-4">
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="bg-gradient-to-br from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-2xl animate-bounce transition-all sm:w-12 sm:h-12"
        >
          💬
        </button>
      )}

      {open && (
        <div
          className={`w-80 md:w-96 max-h-[80vh] sm:w-[90vw] flex flex-col overflow-hidden animate-slide-up border rounded-2xl shadow-2xl ${
            darkMode ? "bg-gray-900 border-gray-700" : "bg-white border-gray-300"
          }`}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
        >
          {/* Header */}
          <div
            className={`flex justify-between items-center px-4 py-3 font-bold rounded-t-2xl ${
              darkMode ? "bg-gray-800 text-white" : "bg-blue-600 text-white"
            }`}
          >
            EMC Chatbot
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="text-sm px-2 py-1 rounded bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors"
              >
                {darkMode ? "Light" : "Dark"}
              </button>
              <button
                onClick={() => setRomanMode(!romanMode)}
                className="text-sm px-2 py-1 rounded bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors"
              >
                {romanMode ? "Urdu" : "Roman"}
              </button>
              <button
                onClick={() => setOpen(false)}
                className="text-xl leading-none hover:text-gray-400 transition-colors"
              >
                ×
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={chatRef}
            className="flex-1 p-4 overflow-y-auto space-y-3 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200"
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.sender === "You" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[75%] px-4 py-2 rounded-xl break-words shadow-sm ${
                    msg.sender === "You"
                      ? darkMode
                        ? "bg-gradient-to-r from-blue-700 to-blue-500 text-white"
                        : "bg-gradient-to-r from-blue-100 to-blue-200 text-blue-900"
                      : darkMode
                      ? "bg-gradient-to-r from-gray-800 to-gray-700 text-gray-100"
                      : "bg-gradient-to-r from-gray-100 to-gray-200 text-gray-900"
                  }`}
                >
                  <span className="font-semibold">{msg.sender}:</span> {msg.text}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {typing && (
              <div className="flex justify-start">
                <div
                  className={`max-w-[60%] px-4 py-2 rounded-xl shadow-sm flex items-center space-x-1 ${
                    darkMode ? "bg-gray-800 text-gray-100" : "bg-gray-100 text-gray-900"
                  }`}
                >
                  <span className="font-semibold">EMC Bot:</span>
                  <div className="flex space-x-1">
                    <span className="typing-dot animate-bounceDot">.</span>
                    <span className="typing-dot animate-bounceDot delay-150">.</span>
                    <span className="typing-dot animate-bounceDot delay-300">.</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className={`flex border-t ${darkMode ? "border-gray-700" : "border-gray-300"}`}>
            <input
              type="text"
              className={`flex-1 px-4 py-2 outline-none rounded-bl-2xl ${
                darkMode
                  ? "bg-gray-900 text-white placeholder-gray-400"
                  : "bg-white text-gray-900 placeholder-gray-500"
              }`}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button
              onClick={sendMessage}
              className={`px-4 font-semibold rounded-br-2xl transition-colors ${
                darkMode ? "bg-blue-700 hover:bg-blue-800 text-white" : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              Send
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        .animate-slide-up {
          animation: slideUp 0.3s ease-out forwards;
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: #f0f0f0;
          border-radius: 6px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background-color: #9ca3af;
          border-radius: 6px;
        }

        .typing-dot {
          display: inline-block;
          font-weight: bold;
          font-size: 1.2rem;
        }
        .animate-bounceDot {
          animation: bounceDot 0.6s infinite;
        }
        .delay-150 {
          animation-delay: 0.15s;
        }
        .delay-300 {
          animation-delay: 0.3s;
        }
        @keyframes bounceDot {
          0%, 80%, 100% {
            transform: scale(0);
            opacity: 0.3;
          }
          40% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
