// import { useState, useRef, useEffect } from "react";

// export default function App() {
//   const [input, setInput] = useState("");
//   const [chat, setChat] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const chatEndRef = useRef(null);

//   const scrollToBottom = () => {
//     chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   };

//   useEffect(() => {
//     scrollToBottom();
//   }, [chat]);

//   const send = async () => {
//     if (!input.trim()) return;

//     const newChat = [...chat, { role: "user", content: input }];
//     setChat(newChat);
//     setInput("");
//     setIsLoading(true);

//     try {
//       const res = await fetch("http://localhost:3001/chat", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ messages: newChat })
//       });

//       const data = await res.json();
//       setChat([...newChat, { role: "assistant", content: data.reply }]);
//     } catch (error) {
//       console.error("Error:", error);
//       setChat([...newChat, { role: "assistant", content: "Sorry, something went wrong!" }]);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       send();
//     }
//   };

//   return (
//     <div style={{
//       minHeight: "100vh",
//       background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       padding: "20px",
//       fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
//     }}>
//       <div style={{
//         width: "100%",
//         maxWidth: "700px",
//         height: "80vh",
//         backgroundColor: "white",
//         borderRadius: "20px",
//         boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
//         display: "flex",
//         flexDirection: "column",
//         overflow: "hidden"
//       }}>
        
//         {/* Header */}
//         <div style={{
//           background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
//           padding: "20px",
//           color: "white"
//         }}>
//           <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
//             <div style={{
//               width: "40px",
//               height: "40px",
//               backgroundColor: "rgba(255,255,255,0.2)",
//               borderRadius: "50%",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               fontSize: "20px"
//             }}>
//               🧠
//             </div>
//             <div>
//               <h1 style={{ margin: 0, fontSize: "22px", fontWeight: "700" }}>Offline AI Chat</h1>
//               <p style={{ margin: "2px 0 0 0", fontSize: "13px", opacity: 0.9 }}>Powered by Local AI</p>
//             </div>
//           </div>
//         </div>

//         {/* Chat Messages */}
//         <div style={{
//           flex: 1,
//           overflowY: "auto",
//           padding: "20px",
//           backgroundColor: "#f7fafc"
//         }}>
//           {chat.length === 0 ? (
//             <div style={{
//               height: "100%",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center"
//             }}>
//               <div style={{ textAlign: "center" }}>
//                 <div style={{ fontSize: "56px", marginBottom: "12px" }}>💬</div>
//                 <h2 style={{ fontSize: "20px", fontWeight: "600", color: "#2d3748", margin: "0 0 8px 0" }}>
//                   Start a conversation!
//                 </h2>
//                 <p style={{ color: "#718096", margin: 0, fontSize: "14px" }}>
//                   Send your first message to begin chatting
//                 </p>
//               </div>
//             </div>
//           ) : (
//             <>
//               {chat.map((m, i) => (
//                 <div
//                   key={i}
//                   style={{
//                     display: "flex",
//                     justifyContent: m.role === "user" ? "flex-end" : "flex-start",
//                     marginBottom: "14px",
//                     animation: "fadeIn 0.3s ease-out"
//                   }}
//                 >
//                   <div style={{
//                     maxWidth: "75%",
//                     borderRadius: "16px",
//                     padding: "10px 14px",
//                     boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//                     background: m.role === "user" 
//                       ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
//                       : "white",
//                     color: m.role === "user" ? "white" : "#2d3748",
//                     borderBottomRightRadius: m.role === "user" ? "4px" : "16px",
//                     borderBottomLeftRadius: m.role === "assistant" ? "4px" : "16px",
//                     border: m.role === "assistant" ? "1px solid #e2e8f0" : "none"
//                   }}>
//                     <div style={{ display: "flex", alignItems: "start", gap: "6px" }}>
//                       {m.role === "assistant" && <span style={{ fontSize: "18px" }}>🤖</span>}
//                       <p style={{
//                         margin: 0,
//                         lineHeight: "1.5",
//                         whiteSpace: "pre-wrap",
//                         wordBreak: "break-word",
//                         fontSize: "14px"
//                       }}>
//                         {m.content}
//                       </p>
//                       {m.role === "user" && <span style={{ fontSize: "18px" }}>👤</span>}
//                     </div>
//                   </div>
//                 </div>
//               ))}
//               {isLoading && (
//                 <div style={{
//                   display: "flex",
//                   justifyContent: "flex-start",
//                   animation: "fadeIn 0.3s ease-out"
//                 }}>
//                   <div style={{
//                     backgroundColor: "white",
//                     borderRadius: "16px",
//                     borderBottomLeftRadius: "4px",
//                     padding: "10px 14px",
//                     boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//                     border: "1px solid #e2e8f0"
//                   }}>
//                     <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
//                       <span style={{ fontSize: "18px" }}>🤖</span>
//                       <div style={{ display: "flex", gap: "4px" }}>
//                         <div style={{
//                           width: "6px",
//                           height: "6px",
//                           backgroundColor: "#cbd5e0",
//                           borderRadius: "50%",
//                           animation: "bounce 0.6s infinite"
//                         }}></div>
//                         <div style={{
//                           width: "6px",
//                           height: "6px",
//                           backgroundColor: "#cbd5e0",
//                           borderRadius: "50%",
//                           animation: "bounce 0.6s infinite 0.15s"
//                         }}></div>
//                         <div style={{
//                           width: "6px",
//                           height: "6px",
//                           backgroundColor: "#cbd5e0",
//                           borderRadius: "50%",
//                           animation: "bounce 0.6s infinite 0.3s"
//                         }}></div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               )}
//               <div ref={chatEndRef} />
//             </>
//           )}
//         </div>

//         {/* Input Area */}
//         <div style={{
//           padding: "20px",
//           backgroundColor: "white",
//           borderTop: "1px solid #e2e8f0"
//         }}>
//           <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
//             <input
//               type="text"
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyPress={handleKeyPress}
//               placeholder="Type your message..."
//               disabled={isLoading}
//               style={{
//                 flex: 1,
//                 padding: "12px 16px",
//                 borderRadius: "12px",
//                 border: "2px solid #e2e8f0",
//                 outline: "none",
//                 fontSize: "14px",
//                 fontFamily: "inherit",
//                 backgroundColor: isLoading ? "#f7fafc" : "white",
//                 cursor: isLoading ? "not-allowed" : "text",
//                 transition: "all 0.2s"
//               }}
//               onFocus={(e) => e.target.style.borderColor = "#667eea"}
//               onBlur={(e) => e.target.style.borderColor = "#e2e8f0"}
//             />
//             <button
//               onClick={send}
//               disabled={!input.trim() || isLoading}
//               style={{
//                 padding: "12px 24px",
//                 background: (!input.trim() || isLoading) 
//                   ? "#cbd5e0" 
//                   : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
//                 color: "white",
//                 borderRadius: "12px",
//                 border: "none",
//                 fontWeight: "600",
//                 fontSize: "14px",
//                 cursor: (!input.trim() || isLoading) ? "not-allowed" : "pointer",
//                 display: "flex",
//                 alignItems: "center",
//                 gap: "6px",
//                 transition: "all 0.2s",
//                 boxShadow: (!input.trim() || isLoading) ? "none" : "0 4px 12px rgba(102, 126, 234, 0.4)",
//                 whiteSpace: "nowrap"
//               }}
//               onMouseEnter={(e) => {
//                 if (!isLoading && input.trim()) {
//                   e.target.style.transform = "scale(1.05)";
//                 }
//               }}
//               onMouseLeave={(e) => {
//                 e.target.style.transform = "scale(1)";
//               }}
//             >
//               {isLoading ? (
//                 <>
//                   <div style={{
//                     width: "16px",
//                     height: "16px",
//                     border: "2px solid white",
//                     borderTopColor: "transparent",
//                     borderRadius: "50%",
//                     animation: "spin 0.8s linear infinite"
//                   }}></div>
//                   <span>Sending</span>
//                 </>
//               ) : (
//                 <>
//                   <span>Send</span>
//                   <span>📤</span>
//                 </>
//               )}
//             </button>
//           </div>
//         </div>
//       </div>

//       <style>{`
//         @keyframes fadeIn {
//           from {
//             opacity: 0;
//             transform: translateY(10px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//         @keyframes bounce {
//           0%, 100% {
//             transform: translateY(0);
//           }
//           50% {
//             transform: translateY(-6px);
//           }
//         }
//         @keyframes spin {
//           to {
//             transform: rotate(360deg);
//           }
//         }
//       `}</style>
//     </div>
//   );
// }


import { useEffect, useRef, useState } from "react";
import "./App.css";

const TARGET = 108;

function App() {
  const [count, setCount] = useState(0);
  const [auto, setAuto] = useState(false);
  const [speed, setSpeed] = useState(2000);

  // 🔔 Audio ref (IMPORTANT)
  const audioRef = useRef(null);

  /* ================= LOAD STORAGE ================= */
  useEffect(() => {
    const saved = localStorage.getItem("radhaCount");
    if (saved) setCount(Number(saved));
  }, []);

  /* ================= SAVE STORAGE ================= */
  useEffect(() => {
    localStorage.setItem("radhaCount", count);
  }, [count]);

  /* ================= AUTO JAP (NO DELAY) ================= */
  useEffect(() => {
    if (!auto) return;

    playSound();
    setCount((c) => c + 1);

    const timer = setInterval(() => {
      playSound();
      setCount((c) => c + 1);
    }, speed);

    return () => clearInterval(timer);
  }, [auto, speed]);

  /* ================= SOUND ================= */
  const playSound = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
  };

  /* ================= USER ACTION (AUDIO UNLOCK) ================= */
  const unlockAudio = () => {
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }).catch(() => {});
    }
  };

  /* ================= HANDLERS ================= */
  const handleClick = () => {
    unlockAudio();   // 🔓 unlock browser audio
    playSound();
    setCount((c) => c + 1);
  };

  const handleAutoToggle = () => {
    unlockAudio();   // 🔓 unlock before auto
    setAuto(!auto);
  };

  const handleReset = () => {
    if (window.confirm("🙏 Reset Radha Naam Jap count?")) {
      setAuto(false);
      setCount(0);
    }
  };

  const progress = Math.min((count / TARGET) * 100, 100);

  return (
    <div className="container">
      <h1 className="title">🙏 Radha Naam Jap 🙏</h1>

      {/* 🔔 Hidden Audio */}
      <audio ref={audioRef} src="/bell.mp3" preload="auto" />

      <div className="count-box">
        <p className="count">{count}</p>
        <span className="label">Jap Count</span>
      </div>

      <div className="progress-wrapper">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="progress-text">
          {count}/{TARGET} (Mala)
        </p>
      </div>

      <div className="speed">
        <label>Jap Speed:</label>
        <select
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
        >
          <option value={1000}>Fast (1 sec)</option>
          <option value={2000}>Normal (2 sec)</option>
          <option value={3000}>Slow (3 sec)</option>
        </select>
      </div>

      <div className="buttons">
        <button className="btn jap" onClick={handleClick}>
          🌸 Radha 🌸
        </button>

        <button
          className={`btn auto ${auto ? "pause" : ""}`}
          onClick={handleAutoToggle}
        >
          {auto ? "⏸ Pause Auto Jap" : "▶ Start Auto Jap"}
        </button>

        <button className="btn reset" onClick={handleReset}>
          🔄 Reset
        </button>
      </div>

      {count >= TARGET && (
        <div className="success">
          🎉🙏 108 Jap Completed – Radhe Radhe 🙏🎉
        </div>
      )}
    </div>
  );
}

export default App;
