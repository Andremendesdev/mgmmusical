"use client";

import { motion } from "framer-motion";
import { whatsAppUrl } from "@/lib/whatsapp";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const DEFAULT_MESSAGE =
  "Olá! Gostaria de mais informações sobre os produtos da MGM Musical.";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function FloatingWhatsAppButton() {
  return (
    <motion.div
      className="fixed z-40 bottom-6 right-6 md:bottom-8 md:right-8"
      initial={{ opacity: 0, scale: 0.85, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85, y: 24 }}
      transition={{ duration: 0.55, ease: EASE }}
    >
      <motion.span
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{ background: "rgba(251,146,60,0.3)" }}
        animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />

      <motion.a
        href={whatsAppUrl(DEFAULT_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp com a MGM Musical"
        whileHover={{
          scale: 1.07,
          boxShadow:
            "0 0 36px rgba(251,146,60,0.65), 0 0 64px rgba(251,146,60,0.2), 0 12px 40px rgba(0,0,0,0.45)",
        }}
        whileTap={{ scale: 0.94 }}
        className="relative flex items-center justify-center w-14 h-14 md:w-[4.25rem] md:h-[4.25rem] rounded-full transition-shadow duration-300"
        style={{
          background: "linear-gradient(145deg, var(--neon) 0%, var(--neon) 45%, var(--neon) 100%)",
          color: "var(--bg)",
          border: "1px solid rgba(255,255,255,0.25)",
          boxShadow:
            "0 0 28px rgba(251,146,60,0.5), 0 0 56px rgba(251,146,60,0.12), 0 10px 36px rgba(0,0,0,0.5)",
        }}
      >
        <WhatsAppIcon className="w-6 h-6 md:w-7 md:h-7" />
      </motion.a>
    </motion.div>
  );
}
