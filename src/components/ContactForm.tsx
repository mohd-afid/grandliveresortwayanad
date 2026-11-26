"use client";

import { useState, FormEvent } from "react";
import { RESORT_INFO, ROOM_CATEGORIES, getWhatsAppUrl } from "@/data/resort";

interface ContactFormProps {
  variant?: "dark" | "sage";
}

export function ContactForm({ variant = "dark" }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [roomType, setRoomType] = useState(ROOM_CATEGORIES[0].name);
  const [message, setMessage] = useState("");
  const [submittedNote, setSubmittedNote] = useState("");

  const buildMessage = () =>
    [
      "Hello GrandLivet Resort Wayanad,",
      `Name: ${name || "Guest"}`,
      email ? `Email: ${email}` : null,
      phone ? `Phone: ${phone}` : null,
      `Room Interest: ${roomType}`,
      `Message: ${message || "Please share availability and best tariff."}`,
    ]
      .filter(Boolean)
      .join("\n");

  const handleWhatsAppSubmit = (e: FormEvent) => {
    e.preventDefault();
    const url = getWhatsAppUrl(buildMessage());
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmittedNote(
      "Opening WhatsApp with your pre-filled inquiry. You can also send by email below."
    );
  };

  const handleEmailFallback = () => {
    const subject = encodeURIComponent(
      `Resort Inquiry from ${name || "Guest"} - ${roomType}`
    );
    const body = encodeURIComponent(buildMessage());
    window.location.href = `mailto:${RESORT_INFO.email}?subject=${subject}&body=${body}`;
    setSubmittedNote(
      `Opening your email client to send directly to ${RESORT_INFO.email}.`
    );
  };

  const inputClass =
    variant === "sage"
      ? "w-full h-13 px-5 bg-white text-[#161616] placeholder:text-[#686868] rounded-[4px] border border-transparent focus:border-[#D5E5D1] focus:outline-none text-sm"
      : "w-full h-13 px-5 bg-[#232323] text-white placeholder:text-white/50 rounded-[4px] border border-white/15 focus:border-[#D5E5D1] focus:outline-none text-sm";

  const textareaClass =
    variant === "sage"
      ? "w-full p-5 bg-white text-[#161616] placeholder:text-[#686868] rounded-[4px] border border-transparent focus:border-[#D5E5D1] focus:outline-none text-sm"
      : "w-full p-5 bg-[#232323] text-white placeholder:text-white/50 rounded-[4px] border border-white/15 focus:border-[#D5E5D1] focus:outline-none text-sm";

  return (
    <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`name-${variant}`} className="sr-only">
            Your Name
          </label>
          <input
            id={`name-${variant}`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name *"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={`phone-${variant}`} className="sr-only">
            Phone Number
          </label>
          <input
            id={`phone-${variant}`}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone / WhatsApp Number *"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`email-${variant}`} className="sr-only">
            Email Address
          </label>
          <input
            id={`email-${variant}`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={`room-${variant}`} className="sr-only">
            Room Preference
          </label>
          <select
            id={`room-${variant}`}
            value={roomType}
            onChange={(e) => setRoomType(e.target.value)}
            className={inputClass}
          >
            {ROOM_CATEGORIES.map((room) => (
              <option key={room.slug} value={room.name}>
                {room.name}
              </option>
            ))}
            <option value="Full Resort / Group Inquiry">
              Full Resort / Group Inquiry
            </option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`message-${variant}`} className="sr-only">
          Message
        </label>
        <textarea
          id={`message-${variant}`}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us your preferred check-in dates, number of guests, or special requests..."
          className={textareaClass}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button type="submit" className="hh-btn">
          Send via WhatsApp
        </button>
        <button
          type="button"
          onClick={handleEmailFallback}
          className="hh-btn-outline"
        >
          Send via Email
        </button>
      </div>

      {submittedNote && (
        <p
          role="status"
          className="text-sm text-[#D5E5D1] bg-black/30 border border-[#D5E5D1]/30 px-4 py-2.5"
        >
          {submittedNote}
        </p>
      )}
    </form>
  );
}
