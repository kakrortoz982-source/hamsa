"use client";

import { useState, FormEvent } from "react";

type Message = {
  id: string;
  sender: string;
  text: string;
  time: string;
};

export default function HomePage() {
  const [nickname, setNickname] = useState("ضيف");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "همسة",
      text: "أهلاً بك في دردشة همسة الفورية بدون تسجيل دخول.",
      time: "الآن",
    },
  ]);

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const now = new Date().toLocaleTimeString("ar-EG", {
      hour: "2-digit",
      minute: "2-digit",
    });

    setMessages((prev) => [
      ...prev,
      {
        id: `${Date.now()}`,
        sender: nickname.trim() || "ضيف",
        text: trimmed,
        time: now,
      },
    ]);
    setInput("");
  };

  return (
    <main className="min-h-screen bg-[#070b14] text-slate-100 flex items-center justify-center p-4">
      <section className="w-full max-w-2xl rounded-2xl border border-cyan-400/20 bg-white/5 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col h-[82vh]">
        <header className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold tracking-wide text-cyan-300">همسة</h1>
            <p className="text-xs text-slate-400">دردشة مباشرة بدون حساب</p>
          </div>
          <input
            type="text"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="الاسم المستعار"
            aria-label="الاسم المستعار"
            className="w-36 rounded-lg bg-slate-900/80 border border-white/15 px-3 py-1.5 text-sm text-white outline-none focus:border-cyan-400"
          />
        </header>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className="rounded-xl bg-slate-900/75 border border-white/10 px-4 py-2.5"
            >
              <div className="flex items-center justify-between text-xs text-cyan-300/90 mb-1">
                <span className="font-semibold">{msg.sender}</span>
                <span className="text-slate-400">{msg.time}</span>
              </div>
              <p className="text-sm leading-relaxed text-slate-100 break-words">
                {msg.text}
              </p>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSend}
          className="p-3 border-t border-white/10 flex items-center gap-2 bg-slate-950/50"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="اكتب رسالتك..."
            className="flex-1 rounded-xl bg-slate-900 border border-white/15 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
          />
          <button
            type="submit"
            className="rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-5 py-2.5 text-sm transition"
          >
            إرسال
          </button>
        </form>
      </section>
    </main>
  );
}
