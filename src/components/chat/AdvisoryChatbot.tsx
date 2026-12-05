"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  RotateCcw,
  Send,
  Sparkles,
  X
} from "lucide-react";
import { company } from "@/data/company";
import { cn } from "@/lib/utils";
import { BSQLogo } from "@/components/ui/BSQLogo";

type Message = {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: string;
  actions?: { label: string; href: string; external?: boolean; icon?: "whatsapp" | "email" | "phone" | "appointment" }[];
  chips?: string[];
};

const predefinedFaqs = [
  {
    question: "Who is Berkeley Square Capital?",
    answer:
      "Berkeley Square Capital is a London firm, established in 2015 and based at Berkeley Square House, Mayfair. We serve private clients, investors and institutions in the UK and internationally, and every enquiry is handled personally by a senior member of the team.",
    keywords: ["different", "difference", "special", "unique", "why choose", "about", "who are you", "who is", "company", "firm"]
  },
  {
    question: "Where are you based?",
    answer:
      "Our headquarters is at Berkeley Square House, Berkeley Square, London W1J 6BD. We also have international desks covering Dubai, Riyadh, Muscat, Cyprus, Athens, Spain, the United States, Far East Asia and Pakistan.",
    keywords: ["market", "location", "locations", "country", "countries", "dubai", "uk", "international", "global", "area", "where", "office", "address", "based"]
  },
  {
    question: "How do I book an appointment?",
    answer:
      "Use the Book an Appointment page to share your name, contact details and the reason for your enquiry. We will be in touch to confirm a time that suits you.",
    keywords: ["book", "appointment", "meeting", "meet", "consultation", "schedule", "visit"]
  },
  {
    question: "How quickly will you respond?",
    answer:
      "A senior member of the team aims to respond to every enquiry within 24 hours on working days. For anything urgent, call or WhatsApp us on +44 7930 472993.",
    keywords: ["fast", "speed", "how fast", "quick", "respond", "response", "reply", "hours", "days", "urgent"]
  },
  {
    question: "Is my enquiry confidential?",
    answer:
      "Yes. Every enquiry is treated in strict confidence and handled in line with our Privacy Notice and UK data protection law.",
    keywords: ["confidential", "private", "privacy", "data", "discreet", "secure"]
  }
];

export function AdvisoryChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();
  // On phones the panel is fitted to the visible screen, which shrinks when the keyboard opens
  const [visibleArea, setVisibleArea] = useState<{ top: number; height: number; width: number } | null>(null);

  // The form pages leave the floating button out on phones and tablets, so it never sits over a field or button
  const onFormPage = pathname === "/appointment";

  const initialMessage: Message = {
    id: "welcome",
    sender: "bot",
    text: "Welcome to Berkeley Square Capital. How can we help you today?",
    timestamp: "Just now",
    chips: predefinedFaqs.map((f) => f.question)
  };

  const [messages, setMessages] = useState<Message[]>([initialMessage]);

  useEffect(() => {
    if (isOpen) {
      const list = messagesRef.current;
      list?.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
      setHasUnread(false);
    }
  }, [isOpen, messages, isTyping, visibleArea?.height]);

  useLayoutEffect(() => {
    if (!isOpen) {
      setVisibleArea(null);
      return;
    }

    const measure = () => {
      const viewport = window.visualViewport;
      const height = viewport?.height ?? window.innerHeight;
      const width = viewport?.width ?? window.innerWidth;
      // Larger screens with no keyboard keep the normal docked panel
      setVisibleArea(width < 640 || height < 600 ? { top: viewport?.offsetTop ?? 0, height, width } : null);
    };

    measure();
    const viewport = window.visualViewport;
    viewport?.addEventListener("resize", measure);
    viewport?.addEventListener("scroll", measure);
    window.addEventListener("resize", measure);
    return () => {
      viewport?.removeEventListener("resize", measure);
      viewport?.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [isOpen]);

  // The page behind the phone panel stays still
  const fitted = visibleArea !== null;
  useEffect(() => {
    if (!fitted) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [fitted]);

  const PANEL_GAP = 8;
  const panelHeight = visibleArea ? Math.min(520, visibleArea.height - PANEL_GAP * 2) : 0;
  const fittedStyle: CSSProperties | undefined = visibleArea
    ? {
        position: "fixed",
        top: visibleArea.top + visibleArea.height - panelHeight - PANEL_GAP,
        left: PANEL_GAP,
        width: Math.min(410, visibleArea.width - PANEL_GAP * 2),
        height: panelHeight,
        maxHeight: "none"
      }
    : undefined;

  function handleSelectQuestion(questionText: string) {
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: questionText,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    const matchedFaq = predefinedFaqs.find(
      (f) => f.question.toLowerCase() === questionText.toLowerCase()
    );

    setTimeout(() => {
      setIsTyping(false);
      if (matchedFaq) {
        const botReply: Message = {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: matchedFaq.answer,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          actions: [
            { label: "Book Consultation", href: "/appointment", icon: "appointment" },
            { label: "WhatsApp Desk", href: company.whatsapp, external: true, icon: "whatsapp" }
          ]
        };
        setMessages((prev) => [...prev, botReply]);
      } else {
        respondWithFallback();
      }
    }, 450);
  }

  function handleCustomQuery(text: string) {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    const lower = text.toLowerCase();
    const matchedFaq = predefinedFaqs.find((f) =>
      f.keywords.some((k) => lower.includes(k))
    );

    setTimeout(() => {
      setIsTyping(false);
      if (matchedFaq) {
        const botReply: Message = {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: matchedFaq.answer,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          actions: [
            { label: "Book Consultation", href: "/appointment", icon: "appointment" },
            { label: "WhatsApp Desk", href: company.whatsapp, external: true, icon: "whatsapp" }
          ]
        };
        setMessages((prev) => [...prev, botReply]);
      } else {
        respondWithFallback();
      }
    }, 550);
  }

  function respondWithFallback() {
    const fallbackReply: Message = {
      id: `bot-fallback-${Date.now()}`,
      sender: "bot",
      text: `For anything else, please contact our team in Mayfair directly:`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      actions: [
        {
          label: `WhatsApp: ${company.phoneDisplay}`,
          href: company.whatsapp,
          external: true,
          icon: "whatsapp"
        },
        {
          label: `Email: ${company.email}`,
          href: `mailto:${company.email}`,
          external: true,
          icon: "email"
        },
        {
          label: `Call: ${company.phoneDisplay}`,
          href: `tel:${company.phone}`,
          icon: "phone"
        },
        {
          label: "Book Mayfair Appointment",
          href: "/appointment",
          icon: "appointment"
        }
      ]
    };
    setMessages((prev) => [...prev, fallbackReply]);
  }

  function resetChat() {
    setMessages([initialMessage]);
  }

  return (
    // Closed, it sits below the open menu and cookie banner; open, it sits above everything
    <div className={cn("fixed bottom-4 left-3 sm:bottom-6 sm:left-6 font-sans", isOpen ? "z-[95]" : "z-[35]")} suppressHydrationWarning>
      {/* Floating Trigger Button */}
      {!isOpen && (
          <motion.button
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          suppressHydrationWarning
          className={cn(onFormPage && "[@media(max-width:1139px)]:hidden", "select-none focus-ring group relative flex items-center gap-2 sm:gap-2.5 border border-white/20 [html.light_&]:border-[#D8D3C8] bg-black/85 [html.light_&]:bg-white p-1.5 sm:px-3 sm:py-2 text-white [html.light_&]:text-[#181818] shadow-[0_4px_14px_rgba(0,0,0,0.12)] transition-colors duration-200 hover:border-legacy-red/60")}
          aria-label="Open Client Assistant Chatbot"
        >
          <div className="grid h-7 w-7 sm:h-8 sm:w-8 place-items-center bg-button text-white shrink-0">
            <MessageSquare size={14} className="sm:hidden" />
            <MessageSquare size={16} className="hidden sm:block" />
          </div>

          <div className="hidden sm:block text-left pr-1">
            <span className="block text-xs font-bold uppercase tracking-wider text-white [html.light_&]:text-[#181818] whitespace-nowrap">
              Client Assistant
            </span>
            <span className="block text-[10px] text-slate-400 [html.light_&]:text-[#666460] font-mono whitespace-nowrap">
              FAQ & Direct Support
            </span>
          </div>

          {/* Mobile-only compact pill label */}
          <span className="sm:hidden text-[11px] font-bold tracking-wider text-white [html.light_&]:text-[#181818] pr-1.5 font-sans">
            Chat
          </span>

          {hasUnread && (
            <span className="absolute -top-1 -right-1 h-3 w-3 sm:h-3.5 sm:w-3.5 rounded-full bg-legacy-red border-2 border-black" />
          )}
        </motion.button>
      )}

      {/* Chat Window Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.92 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            suppressHydrationWarning
            style={fittedStyle}
            className="fixed inset-x-3 bottom-3 sm:static sm:inset-auto flex flex-col w-auto sm:w-[410px] h-[520px] max-h-[85vh] border border-white/15 [html.light_&]:border-[#D8D3C8] bg-black/95 [html.light_&]:bg-[#FAF8F5]/98 shadow-[0_25px_70px_rgba(0,0,0,0.95),0_0_40px_rgba(225,18,45,0.2)] [html.light_&]:shadow-[0_25px_60px_rgba(0,0,0,0.12),0_0_25px_rgba(225,18,45,0.08)] backdrop-blur-2xl overflow-hidden z-50"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 [html.light_&]:border-[#E4DFD4] bg-white/[0.03] [html.light_&]:bg-white/80 pl-4 pr-2 sm:pl-5 py-1">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="relative shrink-0">
                  <BSQLogo variant="mark" size="sm" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-button border-2 border-black [html.light_&]:border-white" />
                </div>
                <div>
                  <h3 className="font-sans text-xs sm:text-sm font-bold text-white [html.light_&]:text-[#181818] flex items-center gap-1.5">
                    <span>Berkeley Square Capital</span>
                    <Sparkles size={12} className="text-legacy-red" />
                  </h3>
                  <span className="text-[9px] sm:text-[10px] font-mono text-stone-400 [html.light_&]:text-stone-700 block font-semibold">
                    Mayfair Client Desk • Online
                  </span>
                </div>
              </div>

              <div className="flex items-center">
                <button
                  type="button"
                  onClick={resetChat}
                  title="Reset conversation"
                  aria-label="Reset conversation"
                  className="grid h-[44px] w-[44px] place-items-center text-slate-400 [html.light_&]:text-[#666460] hover:bg-white/10 [html.light_&]:hover:bg-black/5 hover:text-white [html.light_&]:hover:text-black transition-colors"
                >
                  <RotateCcw size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close chat"
                  aria-label="Close chat"
                  className="grid h-[44px] w-[44px] place-items-center text-slate-400 [html.light_&]:text-[#666460] hover:bg-white/10 [html.light_&]:hover:bg-black/5 hover:text-white [html.light_&]:hover:text-black transition-colors"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Chat Body (Message Stream) */}
            <div ref={messagesRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3.5 sm:p-4 space-y-3.5 text-xs [html.light_&]:bg-[#FAF8F5]">
              {messages.map((msg) => {
                const isBot = msg.sender === "bot";
                return (
                  <div
                    key={msg.id}
                    className={cn("flex flex-col", isBot ? "items-start" : "items-end")}
                  >
                    <div
                      className={cn(
                        "max-w-[88%] sm:max-w-[85%] p-3 sm:p-3.5 leading-relaxed",
                        isBot
                          ? "border border-white/10 [html.light_&]:border-[#E4DFD4] bg-white/[0.05] [html.light_&]:bg-white text-slate-200 [html.light_&]:text-[#222222] shadow-md"
                          : "bg-button text-white font-medium"
                      )}
                    >
                      <p>{msg.text}</p>
                    </div>

                    <span className="mt-1 text-[9px] font-mono text-slate-500 [html.light_&]:text-[#666460] px-1">
                      {msg.timestamp}
                    </span>

                    {/* Predefined FAQ Chips */}
                    {msg.chips && msg.chips.length > 0 && (
                      <div className="mt-2.5 w-full space-y-1.5">
                        <span className="text-[9.5px] uppercase font-mono font-bold text-slate-400 [html.light_&]:text-[#666460] block px-1">
                          Frequently Asked Questions:
                        </span>
                        <div className="flex flex-col gap-1.5">
                          {msg.chips.map((q) => (
                            <button
                              key={q}
                              type="button"
                              onClick={() => handleSelectQuestion(q)}
                              className="focus-ring flex items-center justify-between border border-white/10 [html.light_&]:border-[#E4DFD4] bg-white/[0.03] [html.light_&]:bg-white p-2.5 text-left text-[11px] font-semibold text-slate-300 [html.light_&]:text-[#222222] transition-all hover:border-legacy-red/50 hover:bg-legacy-red/10 [html.light_&]:hover:bg-legacy-red/5 hover:text-white [html.light_&]:hover:text-legacy-red shadow-sm"
                            >
                              <span>{q}</span>
                              <ArrowRight size={12} className="text-legacy-red shrink-0 ml-2" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Action Link Buttons for Direct Follow-up */}
                    {msg.actions && msg.actions.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5 sm:gap-2 w-full">
                        {msg.actions.map((act) => (
                          <a
                            key={act.label}
                            href={act.href}
                            target={act.external ? "_blank" : undefined}
                            rel={act.external ? "noopener noreferrer" : undefined}
                            className="focus-ring inline-flex items-center gap-1.5 border border-white/15 [html.light_&]:border-[#D8D3C8] bg-black/60 [html.light_&]:bg-white px-3 py-2 text-[10.5px] sm:text-[11px] font-bold text-white [html.light_&]:text-[#181818] shadow-md transition-all hover:border-legacy-red hover:bg-legacy-red/20 [html.light_&]:hover:bg-legacy-red/10 [html.light_&]:hover:text-legacy-red"
                          >
                            {act.icon === "whatsapp" && <MessageCircle size={13} className="text-stone-400 [html.light_&]:text-stone-600" />}
                            {act.icon === "email" && <Mail size={13} className="text-legacy-red" />}
                            {act.icon === "phone" && <Phone size={13} className="text-legacy-red" />}
                            {act.icon === "appointment" && <CalendarCheck size={13} className="text-white [html.light_&]:text-legacy-red" />}
                            <span>{act.label}</span>
                            <ArrowUpRight size={11} className="text-slate-400 [html.light_&]:text-[#666460]" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Typing Animation Indicator */}
              {isTyping && (
                <div className="flex items-center gap-1.5 border border-white/10 [html.light_&]:border-[#E4DFD4] bg-white/5 [html.light_&]:bg-white px-4 py-3 w-max">
                  <span className="h-1.5 w-1.5 rounded-full bg-legacy-red animate-bounce" />
                  <span className="h-1.5 w-1.5 rounded-full bg-legacy-red animate-bounce [animation-delay:0.2s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-legacy-red animate-bounce [animation-delay:0.4s]" />
                </div>
              )}
            </div>

            {/* Input Bar */}
            <div className="border-t border-white/10 [html.light_&]:border-[#E4DFD4] bg-black/50 [html.light_&]:bg-white p-2.5 sm:p-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleCustomQuery(inputValue);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type a question..."
                  aria-label="Type a question"
                  className="focus-ring min-h-[44px] min-w-0 flex-1 border border-white/15 [html.light_&]:border-[#D8D3C8] bg-white/5 [html.light_&]:bg-[#F7F5F2] px-3 py-2 text-xs text-white [html.light_&]:text-[#181818] placeholder:text-slate-500 [html.light_&]:placeholder:text-[#666460] focus:border-legacy-red focus:bg-white/10 [html.light_&]:focus:bg-white"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim()}
                  aria-label="Send message"
                  className="grid h-[44px] w-[44px] place-items-center bg-button text-white transition-colors hover:bg-button-hover disabled:opacity-30 disabled:cursor-not-allowed shrink-0"
                >
                  <Send size={13} />
                </button>
              </form>

              {/* The small print gives way to the messages when the keyboard leaves little room */}
              <div className="mt-1.5 flex items-center justify-between [@media(max-height:480px)]:hidden text-[9.5px] text-slate-500 [html.light_&]:text-[#666460] px-1 font-mono">
                <span>Berkeley Square Capital</span>
                <span className="text-slate-400 [html.light_&]:text-[#666460]">Mayfair W1J 6BD</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
