"use client";

import { useState, FormEvent } from "react";
import { RESORT_INFO, getWhatsAppUrl } from "@/data/resort";

export function RoomReservationForm({ roomName }: { roomName: string }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2 Adults");
  const [notes, setNotes] = useState("");
  const [feedback, setFeedback] = useState("");

  const buildMsg = () =>
    [
      `Hello GrandLivet Resort Wayanad, I would like to reserve: ${roomName}`,
      `• Guest Name: ${name || "Guest"}`,
      `• Phone: ${phone || "Not provided"}`,
      `• Check-In Date: ${checkIn || "Flexible"}`,
      `• Check-Out Date: ${checkOut || "Flexible"}`,
      `• Guests: ${guests}`,
      notes ? `• Notes: ${notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    window.open(getWhatsAppUrl(buildMsg()), "_blank", "noopener,noreferrer");
    setFeedback(
      "WhatsApp opened with your reservation details. Our team will confirm availability shortly."
    );
  };

  const handleEmailRequest = () => {
    const subject = encodeURIComponent(`Reservation Request: ${roomName}`);
    const body = encodeURIComponent(buildMsg());
    window.location.href = `mailto:${RESORT_INFO.email}?subject=${subject}&body=${body}`;
    setFeedback(`Opening email client to send request to ${RESORT_INFO.email}.`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="res-checkin"
            className="block text-xs uppercase tracking-wider text-[#D5E5D1] mb-1.5"
          >
            Check-In Date
          </label>
          <input
            id="res-checkin"
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full h-12 px-4 bg-[#161616] border border-white/15 text-white text-sm focus:border-[#D5E5D1] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="res-checkout"
            className="block text-xs uppercase tracking-wider text-[#D5E5D1] mb-1.5"
          >
            Check-Out Date
          </label>
          <input
            id="res-checkout"
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full h-12 px-4 bg-[#161616] border border-white/15 text-white text-sm focus:border-[#D5E5D1] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="res-name"
            className="block text-xs uppercase tracking-wider text-[#D5E5D1] mb-1.5"
          >
            Full Name *
          </label>
          <input
            id="res-name"
            type="text"
            required
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full h-12 px-4 bg-[#161616] border border-white/15 text-white placeholder:text-white/40 text-sm focus:border-[#D5E5D1] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="res-phone"
            className="block text-xs uppercase tracking-wider text-[#D5E5D1] mb-1.5"
          >
            Phone / WhatsApp *
          </label>
          <input
            id="res-phone"
            type="tel"
            required
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full h-12 px-4 bg-[#161616] border border-white/15 text-white placeholder:text-white/40 text-sm focus:border-[#D5E5D1] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="res-guests"
          className="block text-xs uppercase tracking-wider text-[#D5E5D1] mb-1.5"
        >
          Occupancy / Guests
        </label>
        <select
          id="res-guests"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="w-full h-12 px-4 bg-[#161616] border border-white/15 text-white text-sm focus:border-[#D5E5D1] focus:outline-none"
        >
          <option value="1 Adult">1 Adult</option>
          <option value="2 Adults">2 Adults</option>
          <option value="2 Adults, 1 Child">2 Adults, 1 Child</option>
          <option value="3 Adults">3 Adults</option>
          <option value="4 Guests (Family)">4 Guests (Family)</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="res-notes"
          className="block text-xs uppercase tracking-wider text-[#D5E5D1] mb-1.5"
        >
          Special Requests (Optional)
        </label>
        <textarea
          id="res-notes"
          rows={3}
          placeholder="Early check-in request, sightseeing assistance, extra bed inquiry..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full p-4 bg-[#161616] border border-white/15 text-white placeholder:text-white/40 text-sm focus:border-[#D5E5D1] focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap gap-3 pt-1">
        <button type="submit" className="hh-btn">
          Reserve via WhatsApp
        </button>
        <button
          type="button"
          onClick={handleEmailRequest}
          className="hh-btn-outline"
        >
          Request via Email
        </button>
      </div>

      {feedback && (
        <p
          role="status"
          className="text-sm text-[#D5E5D1] bg-black/40 border border-[#D5E5D1]/30 px-4 py-2.5"
        >
          {feedback}
        </p>
      )}
    </form>
  );
}
