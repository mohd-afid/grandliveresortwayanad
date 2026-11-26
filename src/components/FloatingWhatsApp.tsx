import { getWhatsAppUrl } from "@/data/resort";

export function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl(
        "Hello GrandLivet Resort Wayanad! I would like to inquire about booking a stay."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp for reservations"
      className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-[60] w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_14px_34px_rgba(0,0,0,0.55)] transition-all duration-200 hover:-translate-y-1 hover:bg-[#1fb457] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D5E5D1]"
    >
      <svg
        viewBox="0 0 32 32"
        width="26"
        height="26"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          fill="#ffffff"
          d="M19.07 17.87c-.33-.16-1.93-.95-2.23-1.06s-.52-.16-.74.16s-.85 1.06-1.04 1.28-.38.24-.71.08c-.33-.16-1.4-.51-2.66-1.64-1.02-.91-1.7-2.03-1.89-2.36-.2-.33-.02-.51.14-.67.14-.13.33-.38.49-.57.16-.19.21-.33.33-.55.11-.22.06-.41-.03-.57-.09-.16-.74-1.78-1.02-2.43-.27-.65-.55-.55-.74-.56h-.63c-.19 0-.49.07-.74.32s-.98.95-.98 2.32.99 2.69 1.13 2.87c.14.19 2 3.05 4.85 4.28.68.29 1.21.46 1.62.59.68.22 1.3.19 1.79.12.55-.08 1.93-.79 2.2-1.55.27-.77.27-1.43.19-1.55-.08-.11-.26-.18-.59-.34z"
        />
        <path
          fill="#ffffff"
          d="M16 3C9.93 3 5 7.93 5 14c0 2.18.63 4.2 1.7 5.93L5 29l9.3-1.7c1.73 1.07 3.75 1.7 5.7 1.7 6.07 0 11-4.93 11-11S22.07 3 16 3zm0 19c-1.84 0-3.54-.54-4.98-1.47l-.36-.23-5.2.95.95-5.1-.25-.37C5.78 13.37 5.2 11.65 5.2 9.9 5.2 5.99 8.09 3.1 16 3.1c6.06 0 10.8 4.74 10.8 10.8S22.06 22 16 22z"
        />
      </svg>
    </a>
  );
}
