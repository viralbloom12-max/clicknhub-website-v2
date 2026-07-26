import Image from "next/image";
import { assets } from "@/content/assets";
import { company } from "@/content/company";

/** Always-visible floating WhatsApp button in the bottom-right corner. */
export function WhatsAppButton() {
  return (
    <a
      href={company.whatsapp.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ClicknHub on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg shadow-black/30 transition-transform duration-300 hover:scale-110"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20 group-hover:opacity-30" />
      <Image
        src={assets.whatsapp}
        alt="WhatsApp"
        width={30}
        height={30}
        className="relative size-7"
      />
    </a>
  );
}
