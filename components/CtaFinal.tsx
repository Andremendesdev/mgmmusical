"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { MapPin } from "lucide-react";
import { whatsAppUrl } from "@/lib/whatsapp";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const WHATSAPP_MESSAGE =
  "Olá! Gostaria de falar com um especialista e descobrir o instrumento ideal para mim.";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function CtaFinal() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="contato"
      className="relative w-full overflow-hidden py-24 md:py-32"
      style={{ background: "var(--bg)" }}
    >
      <div
        className="pointer-events-none absolute left-0 right-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(251,146,60,0.2) 30%, rgba(251,146,60,0.35) 50%, rgba(251,146,60,0.2) 70%, transparent)",
        }}
      />

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, rgba(251,146,60,0.12) 0%, transparent 55%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative overflow-hidden rounded-2xl border border-white/[0.08] px-6 py-14 md:px-14 md:py-20"
          style={{
            background: "rgba(255,255,255,0.03)",
            backdropFilter: "blur(12px)",
            boxShadow:
              "0 4px 40px rgba(0,0,0,0.45), 0 0 0 1px rgba(251,146,60,0.08) inset",
          }}
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
            <Image
              src="/hero-guitar.jpg"
              alt=""
              fill
              className="object-cover opacity-[0.12]"
              sizes="100vw"
              aria-hidden
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(135deg, rgba(2,2,3,0.92) 0%, rgba(2,2,3,0.78) 50%, rgba(2,2,3,0.92) 100%)",
              }}
            />
          </div>

          <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, ease: EASE, delay: 0.08 }}
              className="mb-5 text-xs font-bold uppercase tracking-[0.25em]"
              style={{ color: "var(--neon)" }}
            >
              Atendimento especializado
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: EASE, delay: 0.12 }}
              className="uppercase leading-none text-white"
              style={{
                fontFamily: "var(--font-bebas)",
                fontSize: "clamp(3rem, 8vw, 5.5rem)",
                letterSpacing: "0.02em",
                textShadow: "0 0 40px rgba(251,146,60,0.15)",
              }}
            >
              Pronto para{" "}
              <span
                style={{
                  color: "var(--neon)",
                  textShadow: "0 0 28px rgba(251,146,60,0.4)",
                }}
              >
                Tocar?
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 md:text-lg"
            >
              Fale agora com um especialista e descubra o instrumento ideal pra você.
              Atendimento personalizado, sem compromisso.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: EASE, delay: 0.28 }}
              className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-center"
            >
              <motion.a
                href={whatsAppUrl(WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{
                  scale: 1.04,
                  boxShadow: "0 0 30px rgba(251,146,60,0.5)",
                }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2.5 rounded-xl px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] md:text-base"
                style={{
                  background: "var(--neon)",
                  color: "#000",
                  boxShadow: "0 0 20px rgba(251,146,60,0.3)",
                }}
              >
                <WhatsAppIcon className="h-5 w-5" />
                Falar no WhatsApp
              </motion.a>

              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="#local"
                  className="flex items-center justify-center gap-2.5 rounded-xl border px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:border-orange-400/60 hover:text-[var(--neon)] md:text-base"
                  style={{
                    background: "rgba(2,2,3,0.62)",
                    backdropFilter: "blur(10px)",
                    borderColor: "rgba(255,255,255,0.1)",
                  }}
                >
                  <MapPin className="h-5 w-5 shrink-0" strokeWidth={2.25} aria-hidden />
                  Visitar a Loja
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(255,255,255,0.05) 40%, rgba(255,255,255,0.07) 50%, rgba(255,255,255,0.05) 60%, transparent)",
        }}
      />
    </section>
  );
}

/** @deprecated Use CtaFinal */
export const EventSection = CtaFinal;
